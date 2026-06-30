import { NextRequest, NextResponse } from 'next/server';
import { renderToStream } from '@react-pdf/renderer';
import { TradePassportPDF } from '@/components/pdf/TradePassportPDF';

// We must force Node.js runtime because @react-pdf/renderer uses Node.js streams and canvas under the hood
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const { product } = await req.json();
    if (!product) {
      return NextResponse.json({ error: 'Product is required' }, { status: 400 });
    }

    const hash = Math.random().toString(36).substring(2, 8).toUpperCase();
    
    // We must await the renderToStream
    const stream = await renderToStream(<TradePassportPDF product={product} hash={hash} />);
    
    // Convert Node stream to Web stream for Next.js Edge / Server response
    const webStream = new ReadableStream({
      start(controller) {
        stream.on('data', (chunk) => controller.enqueue(chunk));
        stream.on('end', () => controller.close());
        stream.on('error', (err) => controller.error(err));
      }
    });

    const safeName = product.name ? product.name.replace(/[^a-z0-9]/gi, '_').toLowerCase() : 'product';

    return new NextResponse(webStream, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="HindTrade_Passport_${safeName}.pdf"`
      }
    });
  } catch (error: any) {
    console.error('PDF Generation Error:', error);
    return NextResponse.json({ error: 'Failed to generate PDF' }, { status: 500 });
  }
}
