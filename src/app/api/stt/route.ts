import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const audioBlob = await req.blob();
    
    if (!process.env.DEEPGRAM_API_KEY) {
      console.error("CRITICAL: DEEPGRAM_API_KEY is missing!");
      return NextResponse.json({ error: "Configuration error" }, { status: 500 });
    }

    const response = await fetch('https://api.deepgram.com/v1/listen?model=nova-2&smart_format=true', {
      method: 'POST',
      headers: {
        'Authorization': `Token ${process.env.DEEPGRAM_API_KEY}`,
        'Content-Type': 'audio/wav',
      },
      body: audioBlob,
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Deepgram API Error:", errText);
      return NextResponse.json({ error: 'Deepgram API failed' }, { status: 500 });
    }

    const data = await response.json();
    const transcript = data.results?.channels[0]?.alternatives[0]?.transcript || "";
    return NextResponse.json({ text: transcript });
  } catch (error: any) {
    console.error("STT Route Error:", error);
    return NextResponse.json({ error: 'STT failed' }, { status: 500 });
  }
}
