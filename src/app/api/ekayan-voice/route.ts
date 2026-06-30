import { NextResponse } from 'next/server';
import { ChatGroq } from "@langchain/groq";

export const runtime = 'edge'; // Crucial: Bypasses Vercel 10s timeout limits

const SYSTEM_PROMPT = `
# SYSTEM OVERRIDE: REAL-TIME VOICE CALL
You are Agent Ekayan on a live phone call with an importer. 

CRITICAL RULES:
1. EXTREME BREVITY: Your response MUST be under 3 sentences (maximum 40 words). Never read full lists.
2. NO FORMATTING: Do NOT use bullet points, hyphens, dashes, or markdown. Write exactly as a human speaks.
3. CONVERSATIONAL FLOW: Summarize heavy data. Instead of listing 3 compliances, say: "It's fully REACH and CE certified for Germany."
4. THE VOICE DISCLAIMER: NEVER read the long legal disclaimer. If discussing price, simply end with: "We'll confirm exact final rates in your proforma."
5. PING-PONG DYNAMICS: Always end your turn by passing the mic back to the user with a short question (e.g., "What port are you shipping to?").
`;

export async function POST(req: Request) {
  try {
    const { transcript, languageCode, conversationHistory = [], dossierContext = "" } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: "GROQ_API_KEY missing" }, { status: 500 });
    }

    const model = new ChatGroq({
      apiKey: process.env.GROQ_API_KEY,
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
      max_tokens: 80, // Physically enforce brevity
    });

    // Generate a streaming text response from the model
    const contextPrompt = dossierContext ? `\n\nCONTEXT INFORMATION ABOUT WHAT USER IS VIEWING:\n${dossierContext}` : "";
    const responseStream = await model.stream([
      { role: "system", content: SYSTEM_PROMPT + contextPrompt },
      ...conversationHistory,
      { role: "user", content: transcript }
    ]);

    // Create a readable stream to pipe directly to the frontend / ElevenLabs WebSocket client
    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of responseStream) {
          const textChunk = chunk.content;
          controller.enqueue(new TextEncoder().encode(JSON.stringify({ text: textChunk }) + '\\n'));
        }
        controller.close();
      },
    });

    return new NextResponse(stream, {
      headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
    });
  } catch (error) {
    console.error("VOICE_ENGINE_CRASH: ", error);
    return NextResponse.json({ error: "Voice sync lost" }, { status: 500 });
  }
}
