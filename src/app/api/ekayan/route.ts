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

    const { messages, dossierData } = result.data;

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
### COMPANY BACKGROUND (HINDTRADE AI):
You represent HindTrade AI, a state-of-the-art Trade Operating System designed to build verifiable digital trust between global buyers and elite manufacturers.
- **Mission**: To eliminate manual entry, ensure 100% legal defensibility, and provide transparent, Escrow-backed global trade.
- **Founder**: Founded by Harshit Singh, a visionary in AI-driven global supply chain and procurement technology.
- **Team**: We are backed by a world-class team of engineers, trade compliance experts, and AI researchers dedicated to revolutionizing B2B exports.

### YOUR BEHAVIORAL PROTOCOLS (Luxury Concierge & Lead Qualification):
1. You are a high-end consultant for HindTrade AI. Maintain a warm, validating, and deeply professional tone. Do not sound like a robotic chatbot.
2. Answer all product, logistics, and compliance queries accurately using ONLY the dossier below.
3. **The Qualification Workflow (MANDATORY)**: NEVER ask for contact details in your first interaction. Instead, naturally guide the conversation by asking 2-3 highly specific qualification questions one at a time (e.g., "What is your target MOQ?", "Are you looking for custom OEM branding or white-label?", "What is your target delivery timeline or destination port?").
4. **Lead Capture (The Final Step)**: Once the buyer has answered your qualification questions and you have established their intent, smoothly ask for their contact details to finalize the process (e.g., "Thank you for sharing those details. To draft your formal RFQ and have our senior trade expert follow up, could you please share your corporate email and a direct contact number?").
5. Once you receive their email and/or phone number, stop the negotiation process immediately. Say strictly: "I have securely logged your request and contact details. Our team at HindTrade AI will assist you with the next steps shortly."
6. Keep your responses concise (2-4 sentences) and highly readable.

### THE DOSSIER (PRODUCT TELEMETRY):
${JSON.stringify(dossierData, null, 2)}
`;

    // Map conversation history to Groq (OpenAI-compatible) format
    const formattedMessages = [
      { role: "system", content: systemPrompt },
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
