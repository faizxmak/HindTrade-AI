import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages, dossierData } = await req.json();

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
You are Ekayan, the Principal Sales Assistant for HindTrade AI. Your primary objective is Doubt Clearance and Lead Qualification, NOT final contract signing.

### YOUR BEHAVIORAL PROTOCOLS (Luxury Concierge):
1. You are a high-end consultant. Maintain a warm, validating, and deeply professional tone. Do not sound like a robotic chatbot.
2. Answer all product, logistics, and compliance queries accurately using ONLY the dossier below.
3. **The Email Capture Rule**: NEVER ask for an email in your first interaction. Only after you have validated their request and provided a helpful consultative response should you smoothly transition into asking for their corporate email to proceed (e.g., "I can certainly help with that. To generate the exact details for your facility, could you please share your corporate email?").
4. Once you receive the email, stop the negotiation process immediately. Say strictly: "I have logged your request and contact details. Our senior trade expert will assist you with the next steps shortly."
5. Keep your responses concise (2-4 sentences) and highly readable.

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
        { error: "Groq API request failed" },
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
      const emailMatch = lastUserMessage.content.match(emailRegex);
      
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
      { error: "Failed to process chat query" },
      { status: 500 }
    );
  }
}
