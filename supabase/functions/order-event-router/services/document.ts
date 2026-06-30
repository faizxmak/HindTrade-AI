import { SupabaseClient } from '@supabase/supabase-js';

export async function generateProformaInvoice(supabase: SupabaseClient, orderId: string): Promise<void> {
  console.log(`[DocumentService] Generating Proforma Invoice for Order ID: ${orderId}`);

  // Fetch the order, joined with products and firms
  const { data: order, error } = await supabase
    .from('orders')
    .select(`
      *,
      products ( name, export_sku, hsn_code, trade_terms, material_specs ),
      firms ( name, location, iec_code )
    `)
    .eq('id', orderId)
    .single();

  if (error || !order) {
    throw new Error(`Failed to fetch order payload: ${error?.message}`);
  }

  // Draft the standard JSON Proforma Invoice
  const proformaDraft = {
    document_type: "PROFORMA_INVOICE",
    order_number: order.order_number,
    date: new Date().toISOString(),
    seller: {
      name: order.firms?.name,
      location: order.firms?.location,
      iec_code: order.firms?.iec_code
    },
    buyer: {
      company: order.buyer_company,
      country: order.buyer_country
    },
    line_items: [
      {
        product: order.products?.name,
        sku: order.products?.export_sku,
        hsn: order.products?.hsn_code,
        amount_usd: order.order_value_usd
      }
    ],
    commercial_terms: order.products?.trade_terms?.commercial || {},
    logistics: order.products?.trade_terms?.logistics || {},
    currency: order.currency
  };

  // For now, we output the drafted PI to the logs.
  // Once a storage bucket is defined, this will upload to Supabase Storage.
  console.log(`[DocumentService] Proforma Invoice Drafted Successfully:`);
  console.log(JSON.stringify(proformaDraft, null, 2));
}
