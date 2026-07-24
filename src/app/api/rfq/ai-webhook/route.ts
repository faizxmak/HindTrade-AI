import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { aiRfqWebhookSchema } from "@/lib/schemas/rfq";

export async function POST(req: Request) {
  try {
    // Check Bearer Token
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    if (token !== process.env.AI_WEBHOOK_SECRET) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const validatedData = aiRfqWebhookSchema.parse(body);

    const { data, error } = await supabase
      .from("rfqs")
      .insert([
        {
          title: validatedData.title,
          category: validatedData.category,
          quantity: validatedData.quantity,
          target_date: validatedData.target_date,
          notes: validatedData.notes,
          status: 'open'
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    
    const host = req.headers.get("host") || "hindtrade.ai";
    const protocol = req.headers.get("x-forwarded-proto") || "https";
    const dynamicUrl = `${protocol}://${host}/rfq/${data.id}`;

    return NextResponse.json({
      success: true,
      data: data,
      url: dynamicUrl
    }, { status: 201 });
  } catch (error: any) {
    console.error("Error in AI Webhook:", error);
    return NextResponse.json({ error: error.message || "Invalid request" }, { status: 400 });
  }
}
