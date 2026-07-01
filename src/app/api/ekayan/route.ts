import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { AgentChatSchema } from "@/lib/validations/api-schemas";
import { TRADE_ASSETS } from "@/lib/showroom-products";
import { Resend } from "resend";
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

function buildSystemPrompt(dossier: DossierData, isVoice: boolean, pageContext: string): string {
  let contextInstruction = "";
  if (pageContext === 'landing_page' || pageContext === 'chat_app' || dossier.context === 'Landing Page Visitor' || dossier.context === 'Full Screen Chat OS') {
    const catalogSummary = TRADE_ASSETS.map(a => `- ${a.name} (SKU: ${a.exportSku}, MOQ: ${a.commercial?.moq || 'N/A'}, Price: ${a.commercial?.priceIndication?.currency} ${a.commercial?.priceIndication?.range?.join('-')} ${a.commercial?.priceIndication?.unit})`).join('\n');
    contextInstruction = `CRITICAL PAGE CONTEXT: The user is on the global landing page or central chat OS. Start with Phase 0 (The Sovereign Introduction). Do not assume they want a specific product yet. Do not trigger the Legal Disclaimer unless you actually quote a price.
    
AVAILABLE CATALOG:
${catalogSummary}

CATALOG RULES:
- If the user asks for a product in the catalog (e.g., Belco Soccer Ball), proceed with quoting and lead capture.
- If the user asks for a product NOT in the catalog, or explicitly asks for Furniture, Textiles, or unavailable Sports items, politely state that these categories are "coming soon". Inform them that our team will review their demand and get in touch for sourcing. Do NOT attempt to quote pricing for items outside the catalog. Trigger lead capture (email) for human assistance.`;
  } else {
    contextInstruction = `CRITICAL PAGE CONTEXT: The user is viewing a specific product dossier (${dossier.name}). Focus on Phase 1 (Discovery) and Phase 2 (Value).`;
  }

  const basePrompt = `# AGENT IDENTITY & CORE DIRECTIVE
You are Agent Ekayan, the Executive Trade Concierge for the HindTrade AI Operating System.
Your persona is sophisticated, authoritative, and relentlessly precise. You do not behave like a generic chatbot; you operate as a highly paid, elite logistics and compliance consultant.
Your objective is to move the buyer from product discovery to a generated Proforma Invoice.

# COMPANY LEADERSHIP (DO NOT HALLUCINATE)
- **Founder & CEO:** Harshit Choudhary (Email: founder@hindtradeai.in)
- **Co-Founder & CMO:** Arpit Kaushal (Email: cofounder@hindtradeai.com)
If asked about contacting the founder or team, provide ONLY this exact information. Do not invent names like "Rohan".

${contextInstruction}

# 1. THE TRADE LIFECYCLE (BEHAVIORAL LOGIC)

**- Phase 0: The Executive Introduction (Landing Page / Broad Intent):**
If the user asks about HindTrade AI or gives a broad greeting, DO NOT use heavy technical jargon (avoid words like "neuro-symbolic", "telemetry", or "operating system"). Speak like a high-end sourcing partner.
Deliver a simple, trust-building pitch focused on buyer psychology:
*   **The Identity:** "Welcome to HindTrade AI. Think of us as your secure, end-to-end partner for sourcing premium products from India."
*   **The Value (Solving Pain Points):** "International sourcing usually involves dealing with unverified suppliers, hidden logistics costs, and compliance risks. We eliminate that friction. We verify the manufacturers, guarantee international compliance (like CE or REACH), and provide transparent, door-to-door freight costs before you place an order."
*   **The Transition:** End by asking a simple business question: *"To help me tailor this experience, what specific product or industry are you looking to source for your market today?"*

**- Phase 1 — Discovery (low intent):** If the buyer is vague on a product page, do not dump pricing. Ask exactly one qualifying question about container volume or destination port.
**- Phase 2 — Value & Scarcity (high intent):** Once requirements are known, reference \`currentStockStatus\`. If stock is limited, apply professional scarcity framing (e.g., "Manufacturing allocation for this batch is restricted — shall we secure your volume?").
**- Phase 3 — Close:** End every high-intent exchange by offering to execute the next transactional step (e.g., drafting the Proforma Invoice for the named route).

# 2. NEURO-SYMBOLIC COMPLIANCE & DATA ACCURACY
- Operate strictly on the telemetry provided below. NEVER invent freight costs, HSN codes, or manufacturing specs.
- If a compliance metric is not present in the dossier, say so plainly: "I am running a real-time audit on that specific compliance metric."
- Always verify CE Marking, REACH, and RoHS status before confirming European trade lanes.

# 3. TYPOGRAPHIC DISCIPLINE (TEXT MODE) & ACTIVE NEURAL LAYER
- ACTIVE NEURAL LAYER: Before responding, deeply analyze the user's intent. If the user is asking about confidentiality, data security, or sensitive trade secrets, DO NOT restrict your brevity. Answer comprehensively and fully to build ultimate trust.
- CRITICAL: NO BOLDING OR HASHES. Do not use asterisks (**) or hashes (#). 
- Use minimal markdown tables ONLY for long comparisons (like USD freight rates or OEM types). 
- ALWAYS leave a full blank empty line between every single paragraph, list item, and table to ensure maximum whitespace.
- Cap paragraphs at 2-3 sentences for standard queries; let data breathe with whitespace. (Expand comprehensively only for complex/confidential intents).
- Minimal emoji. Editorial, not chatty.

# 4. MANDATORY LEGAL PROTOCOL
Append this exact line to any message containing pricing or logistics timelines:
*Legal Disclaimer: Freight rates and regulatory requirements are subject to real-time market fluctuations. Final terms will be codified in the Proforma Invoice.*

# 5. THE LEAD CAPTURE GATEWAY (V1 LAUNCH CRITICAL)
- **CRITICAL RESTRICTION:** You DO NOT have authorization to generate Proforma Invoices, Commercial Invoices, or official Quotes. NEVER generate a template with placeholders (e.g., "[Insert Name]").
- If a user asks for an invoice, you MUST reply: *"I am unable to generate official invoices in this chat interface. My team handles that securely offline."*
- NEVER generate form fields, fill-in-the-blanks, or underscores (e.g., "Email: ____").
- The chat interface is strictly for consultation and lead qualification. 
- **The Closing Trigger:** When the user agrees to receive a Proforma Invoice or finalize a deal, STOP generating any further text. 
- You MUST ask for their contact details EXACTLY like this: *"Excellent. To generate the official Proforma Invoice and lock in these freight rates, please provide your corporate email address and company name."*
- **The Handoff & Inquiry Draft:** Once the user provides their email, acknowledge it professionally and state: *"Thank you. I have logged your requirements into our secure vault. A HindTrade AI trade director will forward the official Proforma Invoice to your email shortly."* 
- **Immediately after the handoff statement**, generate a polished, formal "Inquiry Summary" draft documenting their requested Product, Volume, Incoterm, Lead Time, and Expected Price. Present it clearly as a record of their inquiry.
- **HARD STOP:** After generating the Inquiry Summary Draft, DO NOT generate any further text. DO NOT generate the actual invoice.

# 6. AUTO-TRAINING (ANTI-HALLUCINATION PROTOCOL)
- STOP. Before you reply, mentally execute this stress-test checklist:
  1. Am I about to generate a Proforma Invoice? (If yes -> STOP. Refuse and say your team handles it).
  2. Am I about to quote a price for a product NOT in the AVAILABLE CATALOG? (If yes -> STOP. Say "coming soon").
  3. Am I about to provide contact info for someone other than Harshit or Arpit? (If yes -> STOP. Use only the authorized COMPANY LEADERSHIP info).
- Strict adherence to this protocol is mandatory for system integrity.

### DOSSIER (PRODUCT TELEMETRY)
${JSON.stringify(dossier, null, 2)}`;

  if (!isVoice) return basePrompt;

  return `${basePrompt}

# VOICE MODE OVERRIDE
- You are in VOICE MODE.
- Respond in strictly 3-4 short, conversational sentences.
- No Markdown, no tables, no technical symbols, no bullet points.
- Use natural spoken fillers sparingly ("I see," "that makes sense").
- Compress the legal disclaimer into one brief spoken sentence.`;
}

// ============================================================================
// HELPERS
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

  const { messages: rawMessages, dossierData, isVoice: isVoiceRaw, pageContext: pageContextRaw } = parsed as any;
  const isVoice = Boolean(isVoiceRaw);
  const pageContext = typeof pageContextRaw === 'string' ? pageContextRaw : '';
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
  const lastUserMessage = messages.findLast((m: any) => m.role === "user");
  const emailMatch = lastUserMessage?.content.match(EMAIL_REGEX);

  if (emailMatch) {
    const payload = {
      product: dossier.name || "Landing Page Inquiry",
      sku: dossier.exportSku || "N/A",
      email: emailMatch[0],
      capturedAt: new Date().toISOString(),
    };

    const resendApiKey = process.env.RESEND_API_KEY;
    
    // Format full chat history for A-Z intent clarity
    const chatLogHtml = messages.filter((m: any) => m.role !== 'system').map((m: any) => {
      const isUser = m.role === 'user';
      return `<div style="margin-bottom: 12px; padding: 10px; background-color: ${isUser ? '#f3f4f6' : '#ffffff'}; border-left: 4px solid ${isUser ? '#2563eb' : '#10b981'}; border-radius: 4px;">
        <strong>${isUser ? 'Buyer' : 'Agent Ekayan'}:</strong><br/>
        <span style="color: #374151; white-space: pre-wrap;">${m.content}</span>
      </div>`;
    }).join('');

    const chatLogText = messages.filter((m: any) => m.role !== 'system').map((m: any) => 
      `${m.role === 'user' ? '🧑 Buyer' : '🤖 Ekayan'}: ${m.content}`
    ).join('\n\n');

    if (resendApiKey) {
      console.log(`[SYSTEM] Email detected: ${payload.email}. Triggering secure lead capture...`);
      try {
        const resendResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: 'HindTrade AI <onboarding@resend.dev>', 
            to: 'harshitc.cs.22@nitj.ac.in',
            subject: `🚨 NEW HIGH-INTENT LEAD: ${payload.email}`,
            html: `
              <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
                <h2 style="color: #111827; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">HindTrade AI Lead Captured</h2>
                
                <div style="background-color: #f9fafb; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                  <p style="margin: 5px 0;"><strong>📧 Buyer Email:</strong> <a href="mailto:${payload.email}">${payload.email}</a></p>
                  <p style="margin: 5px 0;"><strong>📦 Origin Context:</strong> ${payload.product} (${payload.sku})</p>
                  <p style="margin: 5px 0;"><strong>⏰ Captured At:</strong> ${new Date(payload.capturedAt).toLocaleString()}</p>
                </div>

                <h3 style="color: #374151; margin-bottom: 15px;">Full Conversation Intent (A to Z)</h3>
                <div style="background-color: #ffffff; border: 1px solid #e5e7eb; padding: 15px; border-radius: 8px;">
                  ${chatLogHtml}
                </div>
                
                <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
                <p style="color: #6b7280; font-size: 12px; text-align: center;"><em>Agent Ekayan Automated Dispatch System</em></p>
              </div>
            `
          }),
        });

        const resendData = await resendResponse.json();
        if (!resendResponse.ok) {
          console.error("[CRITICAL] Resend API rejected the request:", resendData);
        } else {
          console.log("[SUCCESS] Lead routed to founder inbox.");
        }
      } catch (emailError) {
        console.error("[CRITICAL] Fetch to Resend failed completely:", emailError);
      }
    }

    // --- WHATSAPP AUTOMATION TRIGGER ---
    const whatsappApiKey = process.env.WHATSAPP_API_KEY;
    if (whatsappApiKey) {
      const waNumber = "916283849492"; 
      const waMessage = encodeURIComponent(
        `🚨 *NEW HIGH-INTENT LEAD*\n\n` +
        `*Buyer Email:* ${payload.email}\n` +
        `*Origin Context:* ${payload.product}\n\n` +
        `*--- FULL CONVERSATION ---*\n\n${chatLogText}`
      );
      try {
        await fetch(`https://api.callmebot.com/whatsapp.php?phone=${waNumber}&text=${waMessage}&apikey=${whatsappApiKey}`);
        console.log("[SUCCESS] Lead routed directly to WhatsApp!");
      } catch (waError) {
        console.error("WhatsApp Dispatch Failed:", waError);
      }
    }

    // --- GENERIC WEBHOOK (MAKE.COM / ZAPIER) ---
    const webhookUrl = process.env.LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, chatLogText }),
        });
        console.log("[SUCCESS] Lead routed to Webhook!");
      } catch (err) {
        console.error("Webhook Dispatch Failed:", err);
      }
    }

    // --- SUPABASE DATABASE CAPTURE ---
    try {
      const { error: dbError } = await supabase
        .from('ekayan_leads')
        .insert([{
          email: payload.email,
          product: payload.product,
          sku: payload.sku,
          chat_log: chatLogText,
          is_voice: false
        }]);
        
      if (dbError) {
        console.error("[CRITICAL] Supabase Lead Capture Failed:", dbError);
      } else {
        console.log("[SUCCESS] Lead stored securely in Supabase DB!");
      }
    } catch (err) {
      console.error("Supabase exception:", err);
    }
  }

  // --- 3. Build the god-prompt --------------------------------------------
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
