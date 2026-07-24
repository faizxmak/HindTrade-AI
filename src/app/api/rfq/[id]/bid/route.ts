import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { submitBidSchema } from "@/lib/schemas/rfq";
import { revalidatePath } from "next/cache";

// Basic rate limiting implementation using in-memory store
const rateLimit = new Map<string, { count: number; timestamp: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 5; // 5 bids per minute per IP

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> } // In Next.js 15+, params is a Promise
) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const now = Date.now();
    
    // Check rate limit
    const userLimit = rateLimit.get(ip);
    if (userLimit) {
      if (now - userLimit.timestamp < RATE_LIMIT_WINDOW) {
        if (userLimit.count >= MAX_REQUESTS) {
          return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
        }
        userLimit.count++;
      } else {
        rateLimit.set(ip, { count: 1, timestamp: now });
      }
    } else {
      rateLimit.set(ip, { count: 1, timestamp: now });
    }

    const { id } = await params;
    const body = await req.json();
    
    // Validate request
    const validatedData = submitBidSchema.parse(body);

    // Honeypot check
    if (validatedData.honeypot && validatedData.honeypot.length > 0) {
      return NextResponse.json({ error: "Invalid submission" }, { status: 400 }); // Silent fail for bots
    }

    const { error } = await supabase
      .from("bids")
      .insert([
        {
          rfq_id: id,
          per_unit_price: validatedData.per_unit_price,
          lead_time_days: validatedData.lead_time_days,
          factory_name: validatedData.factory_name,
          whatsapp_number: validatedData.whatsapp_number,
          status: 'pending'
        },
      ]);

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Force revalidation of the Admin RFQ page so the new bid appears instantly
    revalidatePath(`/admin/rfq/${id}`);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error: any) {
    console.error("Error submitting bid:", error);
    return NextResponse.json({ error: error.message || "Invalid request" }, { status: 400 });
  }
}
