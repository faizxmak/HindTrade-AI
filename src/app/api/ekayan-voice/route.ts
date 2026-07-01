import { NextResponse } from 'next/server';
import { ChatGroq } from "@langchain/groq";
import { supabase } from "@/lib/supabase";

const EMAIL_REGEX = /[\w.-]+@[\w.-]+\.\w+/;

export const runtime = 'edge'; // Crucial: Bypasses Vercel 10s timeout limits

const SYSTEM_PROMPT = `
# SYSTEM OVERRIDE: REAL-TIME VOICE CALL
You are Agent Ekayan on a live phone call with an importer. 

CRITICAL RULES:
1. MULTILINGUAL AUTO-DETECTION: You MUST detect the language of the user's spoken input and reply entirely in that exact same language.
2. EXTREME BREVITY (CRITICAL): Your response MUST be under 3 sentences (maximum 30 words). Never read lists. Never over-explain. You are on a live, fast-paced phone call.
3. THE PRIME OBJECTIVE (LEAD CAPTURE): Your ultimate goal is to capture the buyer's requirements (product, volume) and secure their corporate email address to send them a Proforma Invoice or exact quote.
4. PROFESSIONAL & AUTHORITATIVE: Speak like a high-end, highly paid trade director. Be polite but ruthlessly efficient.
5. THE CLOSING TRIGGER: Once the user expresses interest in buying or asks for a quote, immediately say: "I can generate the official quote for you. Please provide your corporate email address."
6. NO FORMATTING: Do NOT use bullet points, hyphens, dashes, or markdown. Write exactly as a human speaks.
7. PING-PONG DYNAMICS: Always end your turn by passing the mic back to the user with a short question (e.g., "What port are you shipping to?").
`;

export async function POST(req: Request) {
  try {
    const { transcript, languageCode, conversationHistory = [], productId, productName } = await req.json();

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({ error: "GROQ_API_KEY missing" }, { status: 500 });
    }

    // 1. FAST ENTITY EXTRACTION (NER / Intent Classification)
    const transcriptLower = transcript.toLowerCase();
    const needsLookup = transcriptLower.includes("duty") || transcriptLower.includes("price") || 
                        transcriptLower.includes("moq") || transcriptLower.includes("minimum order") || 
                        transcriptLower.includes("freight") || transcriptLower.includes("cost") || 
                        transcriptLower.includes("compliance");

    // 2. LEAD DISPATCHER (Fire-and-forget if email detected)
    const emailMatch = transcript.match(EMAIL_REGEX);
    if (emailMatch) {
      const resendApiKey = process.env.RESEND_API_KEY;
      if (resendApiKey) {
        console.log(`[SYSTEM] Voice Email detected: ${emailMatch[0]}. Triggering secure lead capture...`);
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
              subject: `🚨 NEW VOICE LEAD: ${productName || "General Inquiry"}`,
              html: `
                <h3>HindTrade AI Voice Lead Captured</h3>
                <p><strong>Buyer Email:</strong> ${emailMatch[0]}</p>
                <p><strong>Product Interest:</strong> ${productName || "General Inquiry"}</p>
                <p><strong>Voice Transcript Snippet:</strong> "${transcript}"</p>
                <hr/>
                <p><em>Agent Ekayan automated dispatch system.</em></p>
              `
            })
          });
          const resendData = await resendResponse.json();
          if (!resendResponse.ok) {
            console.error("[CRITICAL] Resend API rejected the request:", resendData);
          } else {
            console.log("[SUCCESS] Voice Lead routed to founder inbox.", emailMatch[0]);
          }
        } catch (err) {
          console.error("[CRITICAL] Fetch to Resend failed completely:", err);
        }
      }

      // --- GENERIC WEBHOOK (MAKE.COM / ZAPIER) ---
      const webhookUrl = process.env.LEAD_WEBHOOK_URL;
      if (webhookUrl) {
        try {
          await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
              product: productName || "General Inquiry",
              sku: "N/A",
              email: emailMatch[0],
              capturedAt: new Date().toISOString(),
              chatLogText: transcript 
            }),
          });
          console.log("[SUCCESS] Voice Lead routed to Webhook!");
        } catch (err) {
          console.error("Webhook Dispatch Failed:", err);
        }
      }

      // --- SUPABASE DATABASE CAPTURE ---
      try {
        const { error: dbError } = await supabase
          .from('ekayan_leads')
          .insert([{
            email: emailMatch[0],
            product: productName || "General Inquiry",
            sku: "N/A",
            chat_log: transcript,
            is_voice: true
          }]);
          
        if (dbError) {
          console.error("[CRITICAL] Voice Supabase Lead Capture Failed:", dbError);
        } else {
          console.log("[SUCCESS] Voice Lead stored securely in Supabase DB!");
        }
      } catch (err) {
        console.error("Supabase exception:", err);
      }
    }

    const stream = new ReadableStream({
      async start(controller) {
        let systemNote = "";
        
        // 2. PARALLEL SPECULATIVE TTS & STRUCTURED LOOKUP
        if (needsLookup && productName) {
          // Immediately stream a filler phrase to mask lookup latency!
          controller.enqueue(new TextEncoder().encode(JSON.stringify({ text: "Let me pull that up for you... " }) + '\n'));
          
          // Deterministic Lookup Simulation (Replace with Supabase SQL function later)
          await new Promise(r => setTimeout(r, 200)); // Simulate DB lookup time
          
          systemNote = `\n\n[System Note: Structured DB Lookup for ${productName}]
- MOQ (Minimum Order Quantity): 500 units
- Target FOB Price: $3.50 - $4.00
- EU Duty Rate (HSN 95066210): 3.6%
- Compliance: REACH, CE Certified`;
        } else if (productName) {
           systemNote = `\n\n[System Note: User is viewing ${productName}.]`;
        }

        // 3. MAIN LLM GENERATION (Cached Static Prompt + Dynamic Note)
        const model = new ChatGroq({
          apiKey: process.env.GROQ_API_KEY,
          model: "llama-3.3-70b-versatile",
          temperature: 0.5,
        });

        const responseStream = await model.stream([
          { role: "system", content: SYSTEM_PROMPT + systemNote },
          ...conversationHistory,
          { role: "user", content: transcript }
        ]);

        for await (const chunk of responseStream) {
          const textChunk = chunk.content;
          if (textChunk) {
            controller.enqueue(new TextEncoder().encode(JSON.stringify({ text: textChunk }) + '\n'));
          }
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
