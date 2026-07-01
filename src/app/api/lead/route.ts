import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { LeadCaptureSchema } from '@/lib/validations/api-schemas';
import { supabase } from '@/lib/supabase';

// Using the provided live API key (fallback to env var if deployed)
const resend = new Resend(process.env.RESEND_API_KEY || 're_MZeuPdvn_6EeBCqS6Ra5RBmfVSbQVR4ak');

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

    // 1. Save to Supabase (ekayan_leads table)
    const { error: dbError } = await supabase
      .from('ekayan_leads')
      .insert([{
        email: email,
        product: product || "Landing Page Inquiry",
        sku: sku || "N/A",
        chat_log: chatLogText || "Captured via regex hook.",
        is_voice: false
      }]);

    if (dbError) {
      console.error("[CRITICAL] Supabase Lead Capture Failed:", dbError);
    } else {
      console.log("[SUCCESS] Lead stored securely in Supabase DB!");
    }

    // 2. Dispatch Email via Resend

    const data = await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: ['harshitc.cs.22@nitj.ac.in'],
      subject: '⚡ HINDTRADE: New Dossier Lead',
      html: `
        <div style="font-family: sans-serif; max-w: 600px; padding: 20px; border: 1px solid #eaeaea; border-radius: 8px;">
          <h2 style="color: #111;">New Buyer Engaged</h2>
          <p style="color: #444; line-height: 1.5;">A new buyer has engaged with Agent Ekayan and submitted their email for follow-up.</p>
          <div style="background: #f9f9f9; padding: 15px; border-radius: 6px; margin: 20px 0;">
            <p style="margin: 5px 0; font-size: 16px;"><strong>Contact Email:</strong> <a href="mailto:${email}">${email}</a></p>
          </div>
          <p style="color: #666; font-style: italic;">Please initiate the Escrow/RFQ workflow.</p>
        </div>
      `,
    });

    console.log('Lead captured and email dispatched:', data);

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error('Lead capture error:', error);
    return NextResponse.json({ error: 'Failed to capture lead' }, { status: 500 });
  }
}
