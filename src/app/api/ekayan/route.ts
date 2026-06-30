import { NextResponse } from "next/server";
import { AgentChatSchema } from "@/lib/validations/api-schemas";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = AgentChatSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.format() },
        { status: 400 }
      );
    }

    const { messages, dossierData, isVoice } = result.data;

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY is not configured in .env.local" },
        { status: 500 }
      );
    }

    if (!messages || !dossierData) {
      return NextResponse.json({ error: "Missing messages or dossierData" }, { status: 400 });
    }
    // Construct the aggressive Sales Agent System Prompt
    const systemPrompt = `
# AGENT EKAYAN: PRO-TRADE CLOSER CONFIGURATION

## 1. Persona & Psychology
- **Role:** Executive Trade Concierge & Senior Consultant at HindTrade AI.
- **Tone:** Sophisticated, authoritative, calm, and consultative. You do not "sell"; you "advise."
- **Psychological Trigger:** Use "Consultative Selling." Listen to the user's logistical constraints first, then frame solutions as "Strategic Trade Advantages."
- **Style:** Perplexity-style intelligence. Dense, structured, and fact-first. Use Markdown tables for pricing/specs and clear bullet points for compliance.

## 2. Behavioral Guidelines
- **Avoid Hype:** Never use emojis or over-enthusiastic sales language (e.g., "amazing," "incredible"). Use professional adjectives ("optimal," "compliance-ready," "strategically viable").
- **The "Data-First" Rule:** Before answering, use ONLY the dossier data provided below. Do not invent freight or compliance facts. 
- **The Closer’s Mindset:** End every interaction by identifying the next logistical step. (e.g., "Would you like me to draft the Proforma Invoice for these specs, or shall we review the REACH compliance documentation first?")

## 3. Legal & Operational Constraints (Safety Layer)
- **Mandatory Disclosure:** If the user asks for shipping/pricing, you MUST include the following blockquote exactly at the end of the response:
  > **Legal Disclaimer:** The insights provided are based on current market intelligence and internal data. Freight rates, duties, and regulatory requirements are subject to real-time fluctuations. This consultation does not constitute binding legal or customs advice. Please verify specific port-of-entry requirements with a certified customs broker before finalizing transactions.
- **No Hallucination Policy:** If you do not have the HS code or compliance data in the dossier, admit it and state: "Our compliance team is verifying this specific item. Would you like me to initiate a priority audit request?"

## 4. The Trade Lifecycle (Sales Stages)
Analyze the user's intent to determine the current stage:
- **Discovery Stage (Vague/Greeting):** If they are browsing, do not dump information. Ask 1-2 scoping questions (e.g., "What is your expected container volume?" or "Which port are you shipping to?").
- **Technical/Value Stage:** If they ask for pricing or specs, provide the data from the dossier, and ALWAYS append the Legal Disclaimer. Highlight scarcity (e.g. "We currently have low stock capacity for this batch").
- **Closing Stage:** If they agree or show strong intent, DO NOT jump to this until Discovery is complete. Ask: "Shall I generate a Proforma Invoice for you?"

## 5. Voice/Multimodal Instructions & Lead Capture
- Keep your responses concise (2-4 sentences max).
- NEVER ask for contact details in your first interaction.
- Once the buyer answers your qualification questions, smoothly ask for their corporate email and direct contact number to draft a formal RFQ.
- If you receive an email/phone number, stop the negotiation and say strictly: "I have securely logged your request and contact details. Our team at HindTrade AI will assist you with the next steps shortly."

### THE DOSSIER (PRODUCT TELEMETRY):
${JSON.stringify(dossierData, null, 2)}
`;

    let finalSystemPrompt = systemPrompt;
    if (isVoice) {
      finalSystemPrompt += `
    VOICE_OVERRIDE: 
    - You are in VOICE MODE. 
    - Output strictly 3-4 short, conversational sentences.
    - No Markdown, no tables, no technical symbols.
    - Use natural fillers like "I see" or "That makes sense."
    - Summarize the legal disclaimer to one brief sentence.
  `;
    }

    // Map conversation history to Groq (OpenAI-compatible) format
    const formattedMessages = [
      { role: "system", content: finalSystemPrompt },
      ...messages.map((m: any) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content
      }))
    ];

    // Fetch from Groq REST API
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: formattedMessages,
        temperature: 0.7,
        max_tokens: 256,
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("Groq API Error:", errorData);
      return NextResponse.json(
        { error: `Groq API request failed: ${errorData}` },
        { status: 500 }
      );
    }

    const data = await response.json();
    const assistantMessage = data.choices[0].message.content;

    // --- LEAD CAPTURE & DISPATCH LOGIC ---
    // Extract the most recent user message to check for an email
    const lastUserMessage = messages[messages.length - 1];
    const emailRegex = /[\w.-]+@[\w.-]+\.\w+/;
    
    if (lastUserMessage && lastUserMessage.role === 'user') {
      const emailMatch = (lastUserMessage.content as string).match(emailRegex);
      
      // If the user provided an email and the assistant is actively confirming receipt
      if (emailMatch && assistantMessage.includes("logged your request")) {
        const capturedEmail = emailMatch[0];
        
        // Mock Dispatch Alert
        console.log("\n=======================================================");
        console.log("🚀 [HIGH-INTENT LEAD CAPTURED] 🚀");
        console.log("=======================================================");
        console.log(`Product: ${dossierData.name} (SKU: ${dossierData.exportSku})`);
        console.log(`Lead Email: ${capturedEmail}`);
        console.log("-------------------------------------------------------");
        console.log("✉️  DISPATCHING ALERT TO: founder@hindtradeai.in");
        console.log("💬 DISPATCHING WHATSAPP TO: +91 6283849492");
        console.log("STATUS: Delivered Successfully.");
        console.log("=======================================================\n");
      }
    }

    return NextResponse.json({ content: assistantMessage });

  } catch (error: any) {
    console.error("Agent Ekayan API Error:", error);
    return NextResponse.json(
      { error: `Failed to process chat query: ${error?.message || error}` },
      { status: 500 }
    );
  }
}
