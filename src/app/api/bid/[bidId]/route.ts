import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ bidId: string }> }
) {
  try {
    const { bidId } = await params;
    const body = await req.json();
    
    if (!['pending', 'shortlisted', 'accepted', 'rejected'].includes(body.status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("bids")
      .update({ status: body.status })
      .eq("id", bidId)
      .select()
      .single();

    if (error) {
      console.error("Supabase update error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("Error updating bid:", error);
    return NextResponse.json({ error: error.message || "Invalid request" }, { status: 400 });
  }
}
