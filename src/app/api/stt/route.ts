import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const buffer = await req.arrayBuffer();
    
    if (!process.env.GROQ_API_KEY) {
      console.error("CRITICAL: GROQ_API_KEY is missing!");
      return NextResponse.json({ error: "Configuration error" }, { status: 500 });
    }

    const contentType = req.headers.get('content-type') || 'audio/webm';
    const blob = new Blob([buffer], { type: contentType });
    
    // Dynamically derive the correct extension for Groq Whisper parser
    let ext = 'webm';
    if (contentType.includes('mp4') || contentType.includes('m4a')) ext = 'm4a';
    else if (contentType.includes('mpeg') || contentType.includes('mp3')) ext = 'mp3';
    else if (contentType.includes('ogg')) ext = 'ogg';
    else if (contentType.includes('wav')) ext = 'wav';

    const formData = new FormData();
    formData.append('file', blob, `audio.${ext}`);
    formData.append('model', 'whisper-large-v3-turbo');

    const response = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Groq Whisper API Error:", errText);
      return NextResponse.json({ error: 'Groq STT failed' }, { status: 500 });
    }

    const data = await response.json();
    return NextResponse.json({ text: data.text });
  } catch (error: any) {
    console.error("STT Route Error:", error);
    return NextResponse.json({ error: 'STT failed' }, { status: 500 });
  }
}
