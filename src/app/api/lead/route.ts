import { NextResponse } from 'next/server';
import { LeadCaptureSchema } from '@/lib/validations/api-schemas';
import { dispatchUnifiedLead } from '@/lib/agent/dispatchers';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = LeadCaptureSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: result.error.format() },
        { status: 400 }
      );
    }

    const { email, product, sku, chatLogText } = result.data as any;

    await dispatchUnifiedLead({
      email,
      product: product || "Landing Page Inquiry",
      sku: sku || "N/A",
      chatLogText: chatLogText || "Captured via regex hook.",
      isVoice: false,
      capturedAt: new Date().toISOString()
    });

    console.log('Lead captured and routed via Unified Dispatcher.');

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Lead capture error:', error);
    return NextResponse.json({ error: 'Failed to capture lead' }, { status: 500 });
  }
}
