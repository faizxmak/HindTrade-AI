import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AgentChatSchema } from "@/lib/validations/api-schemas";
import { dispatchUnifiedLead } from "@/lib/agent/dispatchers";
import { buildSystemPrompt, captureLeadTool } from "@/lib/agent/prompts";
import { supabase } from "@/lib/supabase";
import { ChatGroq } from "@langchain/groq";
import { AIMessageChunk, SystemMessage, HumanMessage, AIMessage, BaseMessage } from "@langchain/core/messages";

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

  // --- 3. Build the god-prompt ------------------------------------------------
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const emailAlreadyCaptured = messages.some(m => m.role === 'user' && emailRegex.test(m.content));

  const systemPrompt = buildSystemPrompt({
    dossier: dossier as any,
    isVoice,
    pageContext,
    leadState: { emailAlreadyCaptured }
  });

  // --- 4. Call Groq (Langchain Streaming + Tools) ---------------------------
  const model = new ChatGroq({
    apiKey: apiKey,
    model: GROQ_MODEL,
    temperature: 0.7,
  }).bindTools([captureLeadTool]);

  const langchainMessages: BaseMessage[] = [
    new SystemMessage(systemPrompt),
    ...messages.map((m: any) => 
      m.role === "user" ? new HumanMessage(m.content) : new AIMessage(m.content)
    )
  ];

  let responseStream;
  try {
    responseStream = await model.stream(langchainMessages);
  } catch (err: any) {
    console.error("Groq network failure:", err);
    return jsonError("Failed to reach Groq inference endpoint", 502);
  }

  // --- 5. Stream tokens to the client, aggregate for tool capture -----------
  const encoder = new TextEncoder();

  const outStream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let fullChunk: AIMessageChunk | null = null;
      let hasEmittedText = false;

      try {
        for await (const chunk of responseStream) {
          if (chunk.content) {
            hasEmittedText = true;
            const clean = isVoice ? stripMarkdown(chunk.content.toString()) : chunk.content.toString();
            controller.enqueue(encoder.encode(clean));
          }
          if (!fullChunk) {
            fullChunk = chunk;
          } else {
            fullChunk = fullChunk.concat(chunk);
          }
        }

        // Extract email if present
        const chatLogText = messages.filter((m: any) => m.role !== 'system').map((m: any) => {
          const cleanContent = m.content
            .replace(/<(?:function|tool_call)[\s\S]*?(?:<\/(?:function|tool_call)>|$)/gi, '')
            .replace(/```(?:json)?\s*\{[\s\S]*?"name"\s*:\s*"capture_lead"[\s\S]*?\}\s*```/gi, '')
            .replace(/\{[\s\S]*?"name"\s*:\s*"capture_lead"[\s\S]*?\}/gi, '');
          return (m.role === 'user' ? '🧑 Buyer' : '🤖 Ekayan') + ": " + cleanContent;
        }).join('\n\n') + '\n\n🤖 Ekayan: ' + (fullChunk?.content || "");

        // emailRegex is already declared above
        const emailMatch = chatLogText.match(emailRegex);
        const extractedEmail = emailMatch ? emailMatch[0] : "anonymous-typed@chat.com";

        // Unconditionally save every chat to Supabase as requested by user
        const { error: dbError } = await supabase.from('ekayan_leads').insert([{
           email: extractedEmail,
           product: dossier.name || "Typed Inquiry",
           sku: dossier.exportSku || "N/A",
           chat_log: chatLogText,
           is_voice: false
        }]);
        if (dbError) {
           console.error("[CRITICAL] Unconditional Supabase Lead Capture Failed:", dbError);
        } else {
           console.log("[SUCCESS] Chat saved to Supabase ekayan_leads.");
        }

        // Detect if the LLM successfully executed the tool at the end of its turn
        if (fullChunk?.tool_calls && fullChunk.tool_calls.length > 0) {
          if (!hasEmittedText) {
             controller.enqueue(encoder.encode("I have noted that down. Is there anything else you need to specify?"));
          }
          for (const tc of fullChunk.tool_calls) {
            if (tc.name === "capture_lead") {
               const args = tc.args;
               if (args.email) {
                  console.log("[AGENT EKAYAN] Lead Captured via TOOL: " + args.email);
            
                  await dispatchUnifiedLead({
                    email: args.email,
                    product: args.productInterest || dossier.name || "Landing Page Inquiry",
                    sku: dossier.exportSku || "N/A",
                    chatLogText,
                    isVoice: false,
                    capturedAt: new Date().toISOString()
                  });
               }
            }
          }
        }
        
        controller.close();
      } catch (err) {
        console.error("Stream processing error:", err);
        controller.enqueue(encoder.encode("\n\n" + DEGRADED_LINK_MESSAGE));
        controller.close();
      }
    },
    cancel() {
      // Client disconnected mid-stream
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
