import { NextResponse } from 'next/server';
import { ChatGroq } from "@langchain/groq";
import { dispatchUnifiedLead } from "@/lib/agent/dispatchers";
import { buildSystemPrompt, captureLeadTool } from "@/lib/agent/prompts";
import { AIMessageChunk, SystemMessage, HumanMessage, AIMessage, BaseMessage } from "@langchain/core/messages";
import { supabase } from "@/lib/supabase";

export const runtime = 'edge'; // Crucial: Bypasses Vercel 10s timeout limits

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

        // 3. Build Centralized Prompt
        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
        const emailAlreadyCaptured = conversationHistory.some((m: any) => m.role === 'user' && emailRegex.test(m.content));

        const systemPromptStr = buildSystemPrompt({
          dossier: { name: productName } as any, // Extend with real dossier lookup if needed
          isVoice: true,
          pageContext: 'Voice Call',
          leadState: { emailAlreadyCaptured }
        });

        // 4. MAIN LLM GENERATION (LangChain Native)
        const model = new ChatGroq({
          apiKey: process.env.GROQ_API_KEY,
          model: "llama-3.1-8b-instant",
          temperature: 0.5,
        }).bindTools([captureLeadTool]);

        const langchainMessages: BaseMessage[] = [
          new SystemMessage(systemPromptStr + systemNote),
          ...conversationHistory.map((m: any) => 
            m.role === "user" ? new HumanMessage(m.content) : new AIMessage(m.content)
          ),
          new HumanMessage(transcript)
        ];

        let responseStream;
        try {
           responseStream = await model.stream(langchainMessages);
        } catch (err) {
           console.error("Groq network failure:", err);
           controller.close();
           return;
        }

        let fullChunk: AIMessageChunk | null = null;
        let hasEmittedText = false;

        for await (const chunk of responseStream) {
          if (chunk.content) {
            hasEmittedText = true;
            controller.enqueue(new TextEncoder().encode(JSON.stringify({ text: chunk.content.toString() }) + '\n'));
          }
          if (!fullChunk) {
            fullChunk = chunk;
          } else {
            fullChunk = fullChunk.concat(chunk);
          }
        }

        // Extract email if present from the entire log
        const fullLogText = conversationHistory.map((m: any) => {
          const cleanContent = m.content
            .replace(/<(?:function|tool_call)[\s\S]*?(?:<\/(?:function|tool_call)>|$)/gi, '')
            .replace(/```(?:json)?\s*\{[\s\S]*?"name"\s*:\s*"capture_lead"[\s\S]*?\}\s*```/gi, '')
            .replace(/\{[\s\S]*?"name"\s*:\s*"capture_lead"[\s\S]*?\}/gi, '');
          return (m.role === 'user' ? '🧑 Buyer' : '🤖 Ekayan') + ": " + cleanContent;
        }).join('\n\n') + '\n\n🧑 Buyer: ' + transcript + '\n\n🤖 Ekayan: ' + (fullChunk?.content || "");

        // emailRegex is already declared above
        const emailMatch = fullLogText.match(emailRegex);
        const extractedEmail = emailMatch ? emailMatch[0] : "anonymous-voice@chat.com";

        // Unconditionally save every voice chat to Supabase
        const { error: dbError } = await supabase.from('ekayan_leads').insert([{
           email: extractedEmail,
           product: productName || "Voice Inquiry",
           sku: "N/A",
           chat_log: fullLogText,
           is_voice: true
        }]);
        
        if (dbError) {
           console.error("[CRITICAL] Unconditional Supabase Voice Lead Capture Failed:", dbError);
        } else {
           console.log("[SUCCESS] Voice chat saved to Supabase ekayan_leads.");
        }

        if (fullChunk?.tool_calls && fullChunk.tool_calls.length > 0) {
          if (!hasEmittedText) {
             controller.enqueue(new TextEncoder().encode(JSON.stringify({ text: "Got it. I've noted that down for you. What else would you like to discuss?" }) + '\n'));
          }
          for (const tc of fullChunk.tool_calls) {
            if (tc.name === "capture_lead") {
               const args = tc.args;
               if (args.email) {
                  console.log("[AGENT EKAYAN VOICE] Lead Captured via TOOL: " + args.email);
                  
                  await dispatchUnifiedLead({
                    email: args.email,
                    product: args.productInterest || productName || "Voice Inquiry",
                    sku: "N/A",
                    chatLogText: fullLogText,
                    isVoice: true,
                    capturedAt: new Date().toISOString()
                  });
               }
            }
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
