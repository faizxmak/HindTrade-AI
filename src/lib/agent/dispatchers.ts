import { supabase } from "@/lib/supabase";

export interface LeadPayload {
  email: string;
  product: string;
  sku: string;
  chatLogText: string;
  isVoice: boolean;
  capturedAt: string;
}

export async function dispatchUnifiedLead(payload: LeadPayload) {
  const promises = [];

  // 1. SUPABASE (Memory Persistence & Analytics)
  promises.push(
    supabase
      .from('ekayan_leads')
      .select('email')
      .eq('email', payload.email)
      .then(({ data, error }) => {
        if (error) {
          console.error("[CRITICAL] Supabase Lead Check Failed:", error);
          return null;
        }
        
        // If lead already exists, just update the chat log, don't duplicate
        if (data && data.length > 0) {
          return supabase
            .from('ekayan_leads')
            .update({ 
              chat_log: payload.chatLogText,
              product: payload.product,
              sku: payload.sku 
            })
            .eq('email', payload.email);
        } else {
          // Only insert if it doesn't exist
          return supabase
            .from('ekayan_leads')
            .insert([{
              email: payload.email,
              product: payload.product,
              sku: payload.sku,
              chat_log: payload.chatLogText,
              is_voice: payload.isVoice
            }]);
        }
      })
      .then((res: any) => {
        if (res?.error) console.error("[CRITICAL] Supabase Lead Capture/Update Failed:", res.error);
        else if (res) console.log("[SUCCESS] Lead stored/updated securely in Supabase DB!");
      }) as Promise<void>
  );

  // 2. MAKE.COM / ZAPIER WEBHOOK
  const webhookUrl = process.env.LEAD_WEBHOOK_URL;
  if (webhookUrl) {
    promises.push(
      fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      .then(() => console.log("[SUCCESS] Lead routed to Webhook!"))
      .catch(err => console.error("Webhook Dispatch Failed:", err))
    );
  }

  // 3. WHATSAPP BOT (CALLMEBOT)
  const whatsappApiKey = process.env.WHATSAPP_API_KEY;
  if (whatsappApiKey) {
    const waNumber = "916283849492"; 
    const waMessage = encodeURIComponent(
      `🚨 *NEW HIGH-INTENT LEAD*\n\n` +
      `*Buyer Email:* ${payload.email}\n` +
      `*Origin Context:* ${payload.product}\n\n` +
      `*--- FULL CONVERSATION ---*\n\n${payload.chatLogText}`
    );
    promises.push(
      fetch(`https://api.callmebot.com/whatsapp.php?phone=${waNumber}&text=${waMessage}&apikey=${whatsappApiKey}`)
      .then(() => console.log("[SUCCESS] Lead routed directly to WhatsApp!"))
      .catch(err => console.error("WhatsApp Dispatch Failed:", err))
    );
  }

  // 4. RESEND EMAIL
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const formattedChatHtml = payload.chatLogText.replace(/\n/g, '<br/>');
    promises.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'HindTrade AI <onboarding@resend.dev>', 
          to: 'harshitc.cs.22@nitj.ac.in',
          subject: `🚨 NEW HIGH-INTENT LEAD: ${payload.email}`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #111827; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">HindTrade AI Lead Captured</h2>
              <div style="background-color: #f9fafb; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
                <p style="margin: 5px 0;"><strong>📧 Buyer Email:</strong> <a href="mailto:${payload.email}">${payload.email}</a></p>
                <p style="margin: 5px 0;"><strong>📦 Origin Context:</strong> ${payload.product} (${payload.sku})</p>
                <p style="margin: 5px 0;"><strong>⏰ Captured At:</strong> ${new Date(payload.capturedAt).toLocaleString()}</p>
              </div>
              <h3 style="color: #374151; margin-bottom: 15px;">Full Conversation Intent (A to Z)</h3>
              <div style="background-color: #ffffff; border: 1px solid #e5e7eb; padding: 15px; border-radius: 8px; color: #374151;">
                ${formattedChatHtml}
              </div>
              <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 30px 0;" />
              <p style="color: #6b7280; font-size: 12px; text-align: center;"><em>Agent Ekayan Automated Dispatch System</em></p>
            </div>
          `
        }),
      })
      .then(res => res.json())
      .then(data => console.log("[SUCCESS] Lead routed to founder inbox:", data))
      .catch(err => console.error("[CRITICAL] Fetch to Resend failed completely:", err))
    );
  }

  await Promise.allSettled(promises);
}
