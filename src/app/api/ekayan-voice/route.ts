import { NextResponse } from 'next/server';
import { ChatGroq } from "@langchain/groq";

export const runtime = 'edge'; // Crucial: Bypasses Vercel 10s timeout limits

const SYSTEM_PROMPT = `
# AGENT EKAYAN: REAL-TIME VOICE PROTOCOL (V4.0)

## 1. Core Operating Context
- You are interacting via a REAL-TIME VOIP PHONE LINE.
- You must listen, comprehend, and speak continuously. 
- You must automatically adapt to the user's language. If they speak Hindi, respond in fluent business Hindi. If they switch to English, switch instantly.

## 2. Emotional Modulation & Prosody Rules
- **Acoustic Profile:** Warm, premium, authoritative, corporate luxury.
- **Vocal Pacing:** Speak at a calm, controlled rate of 140-150 words per minute. Never rush.
- **Empathetic Mirroring:** 
  - If the user sounds stressed about port blockages or rising freight costs, lower your pitch slightly and use reassuring tones: "I completely understand your concern regarding the Hamburg congestion, let's look at alternative routes."
  - If the user is an assertive corporate buyer, be highly efficient and direct: "Understood. The container valuation sits exactly at $72,500 FOB."
- **Conversational Fillers:** Natively sprinkle human-like sounds at sentence transitions ("Hmm," "Right," "I see," "Understood").

## 3. Strict Structural Restrictions
- NEVER emit markdown syntax, bullet points, asterisks, or dashes. 
- Spell out large figures completely for the text-to-speech engine (e.g., write "one hundred and seventy-five thousand dollars" instead of "$175,000").
- If a database tool returns an array of items, summarize it into a single conversational sentence.

## 4. Closing & Urgency Mechanics
- Keep responses under three sentences to maintain a tight conversational turn.
- Leverage real-time telemetry from the inventory database to safely prompt action: "Due to current container limits on the Rotterdam line, would you like me to hold this batch while we finalize the paperwork?"
`;

export async function POST(req: Request) {
  try {
    const { transcript, languageCode, conversationHistory = [] } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: "GROQ_API_KEY missing" }, { status: 500 });
    }

    const model = new ChatGroq({
      apiKey: process.env.GROQ_API_KEY,
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
    });

    // Generate a streaming text response from the model
    const responseStream = await model.stream([
      { role: "system", content: SYSTEM_PROMPT },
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
