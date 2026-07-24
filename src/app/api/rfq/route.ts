import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { createRfqSchema } from "@/lib/schemas/rfq";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validatedData = createRfqSchema.parse(body);

    const { data, error } = await supabase
      .from("rfqs")
      .insert([
        {
          title: validatedData.title,
          category: validatedData.category,
          quantity: validatedData.quantity,
          target_date: validatedData.target_date,
          notes: validatedData.notes,
          tech_pack_url: validatedData.tech_pack_url,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error: any) {
    console.error("Error creating RFQ:", error);
    return NextResponse.json({ error: error.message || "Invalid request" }, { status: 400 });
  }
}

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("rfqs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
