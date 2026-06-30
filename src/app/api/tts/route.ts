import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { text } = await req.json();
    const voiceId = "EXAVITQu4vr4xnSDxMaL"; // Default professional voice ID

    if (!process.env.ELEVENLABS_API_KEY) {
      console.error("CRITICAL: ELEVENLABS_API_KEY is missing!");
      return NextResponse.json({ error: "Configuration error" }, { status: 500 });
    }

    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'xi-api-key': process.env.ELEVENLABS_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, model_id: "eleven_turbo_v2_5" }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("ElevenLabs API Error:", errText);
      return NextResponse.json({ error: 'ElevenLabs API failed' }, { status: 500 });
    }

    const audioBuffer = await response.arrayBuffer();
    return new NextResponse(audioBuffer, {
      headers: { 'Content-Type': 'audio/mpeg' },
    });
  } catch (error: any) {
    console.error("TTS Route Error:", error);
    return NextResponse.json({ error: 'TTS failed' }, { status: 500 });
  }
}
