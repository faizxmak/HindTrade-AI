import { supabase } from "@/lib/supabase";
import type { TradeAsset } from "@/types/trade-asset";

export async function fetchShowroomProducts(): Promise<TradeAsset[]> {
  const { data, error } = await supabase
    .from('products') // Assuming the table is named 'products'
    .select('*')
    .eq('exportStatus', 'active');

  if (error) {
    console.error("Supabase fetch error:", error);
    return []; // Return empty gracefully
  }

  // If data exists, map it to our structured TradeAsset interface
  // Supabase stores JSONB for nested fields, so we cast it safely
  return (data || []).map((item: any) => ({
    id: item.id,
    slug: item.slug || item.id,
    exportSku: item.exportSku || item.sku || '',
    name: item.name || item.title || 'Unknown Product',
    subtitle: item.subtitle || '',
    productFamily: item.productFamily || 'Uncategorized',
    industryId: item.industryId || '',
    sectorId: item.sectorId || '',
    revision: item.revision || 'REV-1',
    exportStatus: item.exportStatus || 'active',
    lastVerified: item.lastVerified || new Date().toISOString(),
    
    engineering: item.engineering || {},
    tradeIntelligence: item.tradeIntelligence || {},
    manufacturing: item.manufacturing || {},
    compliance: item.compliance || {},
    commercial: item.commercial || {},
    logistics: item.logistics || {},
    tradePassport: item.tradePassport || {},
    manufacturerCapability: item.manufacturerCapability || {},
    aiLayer: item.aiLayer || {},
    
    basePrice: item.commercial?.basePriceFOB || item.basePrice || 0,
    variantMultiplier: item.variantMultiplier || 1.0,
    availableVariants: item.availableVariants || [],
    
    images: item.images || [],
    gallery: item.gallery || [],
    heroImage: item.heroImage || item.images?.[0] || '',
    
    // Legacy support to prevent breaking UI
    hsnCode: item.compliance?.hsnCode || item.tradeIntelligence?.hsnCode || '',
    moqMin: item.commercial?.moqMin || item.commercial?.moq || 100,
    sla: item.manufacturing?.leadTimeDays?.standard ? `${item.manufacturing.leadTimeDays.standard} Days` : '',
    chapter: item.tradeIntelligence?.chapter || '',
  })) as TradeAsset[];
}

export async function fetchProductBySlug(slug: string): Promise<TradeAsset | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) {
    console.error(`Error fetching product ${slug}:`, error);
    return null;
  }

  const items = await fetchShowroomProducts(); // Temporary map wrapper
  return items.find(i => i.slug === slug) || null;
}
