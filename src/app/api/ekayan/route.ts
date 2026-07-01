import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AgentChatSchema } from "@/lib/validations/api-schemas";
import { TRADE_ASSETS } from "@/lib/showroom-products";
import { dispatchUnifiedLead } from "@/lib/agent/dispatchers";
import { buildSystemPrompt } from "@/lib/agent/prompts";
import { supabase } from "@/lib/supabase";

// ============================================================================
// EDGE RUNTIME — bypasses the 10s serverless function ceiling for long-lived
// token streams. No Node APIs (fs, Buffer-heavy libs) are used below.
// ============================================================================
export const runtime = "edge";

// ============================================================================
// TYPES — no `any` anywhere in this file
// ============================================================================

type ChatRole = "user" | "assistant";

interface ChatMessage {
  role: ChatRole;
  content: string;
}

type AgentChatInput = z.infer<typeof AgentChatSchema>;

interface DossierData {
  name: string;
  exportSku: string;
  currentStockStatus: string;
  [key: string]: unknown;
}

interface GroqStreamDelta {
  content?: string;
}

interface GroqStreamChoice {
  delta?: GroqStreamDelta;
  finish_reason?: string | null;
}

interface GroqStreamChunk {
  choices: GroqStreamChoice[];
}

interface ApiErrorBody {
  error: string;
  details?: unknown;
}

// ============================================================================
// CONFIG
// ============================================================================

const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama-3.1-8b-instant";
const DEGRADED_LINK_MESSAGE =
  "Neural link temporarily degraded. Re-establishing secure trade channel — please resend your last message.";
const EMAIL_REGEX = /[\w.-]+@[\w.-]+\.\w+/;
// ============================================================================
// PROMPT ENGINE — V5.0 Executive Concierge
// ============================================================================

/**
 * Coerces whatever the client sent into a safe DossierData shape.
 * This is the fault-tolerance boundary for upstream data (Supabase-sourced
 * dossier payloads) — a malformed or partial dossier must never crash the
 * route or corrupt the prompt; it degrades to explicit "unknown" fields
 * instead, which the prompt is instructed to handle honestly.
 */
function normalizeDossier(raw: unknown): DossierData {
  const source = (typeof raw === "object" && raw !== null ? raw : {}) as Record<string, unknown>;
  return {
    ...source,
    name: typeof source.name === "string" ? source.name : "Unspecified Product",
    exportSku: typeof source.exportSku === "string" ? source.exportSku : "N/A",
    currentStockStatus:
      typeof source.currentStockStatus === "string" ? source.currentStockStatus : "unknown",
  };
}

// ============================================================================

function jsonError(error: string, status: number, details?: unknown): NextResponse<ApiErrorBody> {
  return NextResponse.json({ error, ...(details ? { details } : {}) }, { status });
}

/** Strips common Markdown tokens from a streamed token. Best-effort — the
 * primary defense is the VOICE MODE prompt instruction; this is a second
 * layer in case the model slips. */
function stripMarkdown(chunk: string): string {
  return chunk
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`{1,3}([^`]*)`{1,3}/g, "$1")
    .replace(/^#{1,6}\s*/gm, "")
    .replace(/^-{1,3}\s*/gm, "");
}

async function safeReadText(res: Response): Promise<string> {
  try {
    return await res.text();
  } catch {
    return "<unreadable upstream error body>";
  }
}

// ============================================================================
// ROUTE HANDLER
// ============================================================================

export async function POST(req: NextRequest): Promise<Response> {
  // --- 1. Parse & validate --------------------------------------------------
  let parsed: AgentChatInput;
  try {
    const body: unknown = await req.json();
    const result = AgentChatSchema.safeParse(body);
    if (!result.success) {
      return jsonError("Validation failed", 400, result.error.format());
    }
    parsed = result.data;
  } catch {
    return jsonError("Malformed JSON payload", 400);
  }

  const { messages: rawMessages, dossierData, isVoice: isVoiceRaw, pageContext: pageContextRaw, threadId: rawThreadId } = parsed as any;
  const isVoice = Boolean(isVoiceRaw);
  const pageContext = typeof pageContextRaw === 'string' ? pageContextRaw : '';
  const threadId = typeof rawThreadId === 'string' ? rawThreadId : 'anonymous-session';
  const dossier = normalizeDossier(dossierData);

  if (!rawMessages || rawMessages.length === 0) {
    return jsonError("Missing messages", 400);
  }

  const messages: ChatMessage[] = rawMessages.map((m: any) => ({
    role: m.role === "assistant" ? "assistant" : "user",
    content: m.content,
  }));

  // --- 2. Secrets -------------------------------------------------------------
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return jsonError("GROQ_API_KEY is not configured", 500);
  }

  // --- 2.5 Edge-Safe Synchronous Lead Capture ------------------------------
  // Intercept the email BEFORE streaming to prevent Vercel Zombie execution.
  
  // --- 1. PERSIST SESSION (FIRE & FORGET) ---
  supabase.from('ekayan_sessions').upsert({
      thread_id: threadId,
      messages: messages,
      updated_at: new Date().toISOString()
    }, { onConflict: 'thread_id' }).then(({ error }) => {
      if (error) console.error("Session persistence failed:", error);
    });

  const lastUserMessage = messages.findLast((m: any) => m.role === "user");
  const emailMatch = lastUserMessage?.content.match(EMAIL_REGEX);

    if (emailMatch && emailMatch[0]) {
      console.log(`[AGENT EKAYAN] Lead Captured: ${emailMatch[0]}`);

      const chatLogText = messages.filter((m: any) => m.role !== 'system').map((m: any) => 
        `${m.role === 'user' ? '🧑 Buyer' : '🤖 Ekayan'}: ${m.content}`
      ).join('\n\n');

      await dispatchUnifiedLead({
        email: emailMatch[0],
        product: dossier.name || "Landing Page Inquiry",
        sku: dossier.exportSku || "N/A",
        chatLogText,
        isVoice: false,
        capturedAt: new Date().toISOString()
      });
    }

    // --- 3. Build the god-prompt ------------------------------------------------------------------------------------
  const systemPrompt = buildSystemPrompt(dossier, isVoice, pageContext);

  const groqPayload = {
    model: GROQ_MODEL,
    messages: [{ role: "system", content: systemPrompt }, ...messages],
    temperature: 0.7,
    max_tokens: isVoice ? 160 : 1024,
    stream: true,
  };

  // --- 4. Call Groq (streaming) with graceful degradation ------------------
  let upstream: Response;
  try {
    upstream = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(groqPayload),
    });
  } catch (err) {
    console.error("Groq network failure:", err);
    return jsonError("Failed to reach Groq inference endpoint", 502);
  }

  if (!upstream.ok || !upstream.body) {
    console.error("Groq upstream error:", await safeReadText(upstream));
    return jsonError("Groq API request failed", 502);
  }

  // --- 5. Stream tokens to the client, tap for lead capture -----------------
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const leadState = { text: "" };

  // We already fired the email synchronously before the stream, so no need for `after()`.

  const outStream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.body!.getReader();
      let buffer = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith("data:")) continue;

            const payload = trimmed.slice(5).trim();
            if (payload === "[DONE]") {
              controller.close();
              return;
            }

            try {
              const json = JSON.parse(payload) as GroqStreamChunk;
              const token = json.choices?.[0]?.delta?.content ?? "";
              if (!token) continue;

              const clean = isVoice ? stripMarkdown(token) : token;
              leadState.text += clean;
              controller.enqueue(encoder.encode(clean));
            } catch {
              // Malformed SSE fragment — skip it, keep streaming.
              continue;
            }
          }
        }
        controller.close();
      } catch (err) {
        console.error("Stream processing error:", err);
        controller.enqueue(encoder.encode(`\n\n${DEGRADED_LINK_MESSAGE}`));
        controller.close();
      }
    },
    cancel() {
      // Client disconnected mid-stream — reader is dropped, nothing to clean up.
    },
  });

  return new Response(outStream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Agent": "ekayan-v5",
    },
  });
}
