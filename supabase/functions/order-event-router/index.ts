import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "@supabase/supabase-js";
import { lockFacilitationFee } from "./services/finance.ts";
import { generateProformaInvoice } from "./services/document.ts";

console.log("Edge Function 'order-event-router' is booting up...");

serve(async (req: Request) => {
  try {
    // Basic CORS
    if (req.method === 'OPTIONS') {
      return new Response('ok', { headers: { 'Access-Control-Allow-Origin': '*' } });
    }

    // Initialize Supabase Service Role client to bypass RLS for internal tasks
    const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
    const supabase = createClient(supabaseUrl, supabaseKey);

    const payload = await req.json();
    
    // Validate pg_net payload structure
    const orderId = payload?.body?.orderId || payload?.orderId;
    const event = payload?.body?.event || payload?.event;
    
    if (!orderId || !event) {
      console.warn("Invalid payload received, missing orderId or event");
      return new Response(JSON.stringify({ error: "Missing required fields" }), { status: 400 });
    }

    console.log(`[Router] Routing event '${event}' for Order ID: ${orderId}`);

    // --- Master Event Switch ---
    switch (event) {
      case 'proforma_sent':
        await generateProformaInvoice(supabase, orderId);
        break;

      case 'po_received':
        await lockFacilitationFee(supabase, orderId);
        break;
        
      case 'dispute_raised':
        console.log(`[ComplianceAlert] Emergency Dispute logged for ${orderId}`);
        // Integration with Slack/Email logic would go here
        break;

      default:
        console.log(`[Router] No automated agent assigned to event: ${event}`);
        break;
    }

    return new Response(
      JSON.stringify({ success: true, message: `Successfully routed event: ${event}` }),
      { headers: { "Content-Type": "application/json" }, status: 200 }
    );

  } catch (error: any) {
    console.error(`[Fatal Router Error] ${error.message}`);
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { "Content-Type": "application/json" }, status: 500 }
    );
  }
});
