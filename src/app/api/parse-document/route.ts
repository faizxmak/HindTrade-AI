import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';

// Initialize Clients
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || '');
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL || '',
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
);
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fileUrl, fileName, mimeType } = body;

    if (!fileUrl) {
      return NextResponse.json({ error: "Missing fileUrl" }, { status: 400 });
    }

    // 1. Download the file from Supabase into a buffer for Gemini
    const fileResponse = await fetch(fileUrl);
    if (!fileResponse.ok) {
      throw new Error(`Failed to download file from Supabase: ${fileResponse.statusText}`);
    }
    const arrayBuffer = await fileResponse.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Data = buffer.toString('base64');

    // 2. Call Gemini Vision to extract structured JSON
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `
    You are an elite global trade sourcing analyst. 
    Analyze the attached document (which could be a product spec sheet, a technical drawing, or a supplier's Proforma Invoice).
    
    Extract the following core sourcing parameters and return them as a STRICT JSON object. Do NOT wrap it in markdown blockquotes, just return raw JSON:
    {
      "product": "The name or brief description of the product",
      "target_price": "The exact price or price range mentioned (if none, return 'To be estimated')",
      "volume": "The quantity or MOQ mentioned (if none, return 'To be determined')",
      "compliance_needs": "Any compliance or certification requirements mentioned like CE, RoHS, ISO (if none, return 'Standard')",
      "is_audit": true/false (true if this looks like an existing quote/invoice to audit, false if it is just a spec sheet)
    }
    `;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: mimeType || 'application/pdf',
        },
      },
    ]);

    const responseText = result.response.text();
    // Clean JSON (remove markdown formatting if Gemini included it)
    let jsonStr = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
    const extractedData = JSON.parse(jsonStr);

    // 3. Store in Supabase `sourcing_leads` table
    const { error: dbError } = await supabase
      .from('sourcing_leads')
      .insert([
        {
          product: extractedData.product,
          volume: extractedData.volume,
          target_price: extractedData.target_price,
          compliance_needs: extractedData.compliance_needs,
          is_audit: extractedData.is_audit,
          file_url: fileUrl,
          raw_json: extractedData
        }
      ]);

    if (dbError) {
      console.error("Supabase Insertion Error:", dbError);
      // We don't throw here to still allow the flow to continue if DB is not setup perfectly yet
    }

    // 4. Send Email via Resend
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: 'HindTrade AI <onboarding@resend.dev>', // Update with a verified domain later
        to: 'founder@hindtradeai.in',
        subject: `New Sourcing Document Uploaded: ${extractedData.product}`,
        html: `
          <h2>New Sourcing Request via Document Upload</h2>
          <p>A buyer has uploaded a document for analysis.</p>
          <ul>
            <li><strong>Product:</strong> ${extractedData.product}</li>
            <li><strong>Volume:</strong> ${extractedData.volume}</li>
            <li><strong>Target Price:</strong> ${extractedData.target_price}</li>
            <li><strong>Compliance Needs:</strong> ${extractedData.compliance_needs}</li>
            <li><strong>Is Quote Audit:</strong> ${extractedData.is_audit ? 'Yes' : 'No'}</li>
          </ul>
          <p><a href="${fileUrl}">View Original Document</a></p>
          <hr/>
          <p><em>Extracted by Agent Ekayan via Gemini Vision</em></p>
        `
      });
    } else {
      console.warn("RESEND_API_KEY is not set. Skipping email notification.");
    }

    return NextResponse.json(extractedData);

  } catch (error: any) {
    console.error("Parsing Error:", error);
    return NextResponse.json({ error: error.message || "Failed to parse document" }, { status: 500 });
  }
}
