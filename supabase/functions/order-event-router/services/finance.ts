import { SupabaseClient } from '@supabase/supabase-js';

export async function lockFacilitationFee(supabase: SupabaseClient, orderId: string): Promise<void> {
  console.log(`[FinanceService] Locking fee for Order ID: ${orderId}`);

  // 1. Fetch the order value
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('order_value_usd, facilitation_fee_bps')
    .eq('id', orderId)
    .single();

  if (orderError || !order) {
    throw new Error(`Failed to fetch order ${orderId}: ${orderError?.message}`);
  }

  // Idempotency Check: If the fee is already locked, silently return to prevent double-charging
  if (order.facilitation_fee_bps !== null) {
    console.log(`[FinanceService] Idempotency guard: Fee already locked for ${orderId}`);
    return;
  }

  // 2. Query the fee_rate_card for the applicable tier
  const { data: rateCard, error: rateError } = await supabase
    .from('fee_rate_card')
    .select('rate_bps')
    .lte('min_value', order.order_value_usd)
    .or(`max_value.gte.${order.order_value_usd},max_value.is.null`)
    .order('min_value', { ascending: false })
    .limit(1)
    .single();

  if (rateError || !rateCard) {
    throw new Error(`Failed to find applicable fee rate for order value ${order.order_value_usd}`);
  }

  const rateBps = rateCard.rate_bps;
  const feeUsd = (order.order_value_usd * rateBps) / 10000;

  // 3. Atomically update the order row, strictly guarding against race conditions
  const { error: updateError } = await supabase
    .from('orders')
    .update({
      facilitation_fee_bps: rateBps,
      facilitation_fee_usd: feeUsd
    })
    .eq('id', orderId)
    .is('facilitation_fee_bps', null); // 💥 Final DB-level Idempotency Guard

  if (updateError) {
    throw new Error(`Failed to lock fee for order ${orderId}: ${updateError.message}`);
  }

  console.log(`[FinanceService] Successfully locked fee of ${feeUsd} USD (${rateBps} bps) for order ${orderId}`);
}
