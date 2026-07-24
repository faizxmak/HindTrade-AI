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
    
    engineering: item.material_specs?.engineering || item.engineering || {},
    tradeIntelligence: item.trade_terms?.trade_intelligence || item.tradeIntelligence || {},
    manufacturing: item.material_specs?.manufacturing || item.manufacturing || {},
    compliance: item.material_specs?.compliance || item.compliance || {},
    commercial: item.trade_terms?.commercial || item.commercial || {},
    logistics: item.trade_terms?.logistics || item.logistics || {},
    tradePassport: item.trade_terms?.trade_passport || item.tradePassport || {},
    manufacturerCapability: item.material_specs?.manufacturerCapability || item.manufacturerCapability || {},
    aiLayer: item.trade_terms?.aiLayer || item.aiLayer || {},
    
    material_specs: item.material_specs || {},
    trade_terms: item.trade_terms || {},
    
    basePrice: item.trade_terms?.commercial?.basePriceFOB || item.commercial?.basePriceFOB || item.basePrice || 0,
    variantMultiplier: item.variantMultiplier || 1.0,
    availableVariants: item.availableVariants || [],
    
    images: item.images || [],
    gallery: item.gallery || [],
    heroImage: item.heroImage || item.images?.[0] || '',
    
    // Legacy support to prevent breaking UI
    hsnCode: item.material_specs?.compliance?.hsnCode || item.trade_terms?.trade_intelligence?.hsnCode || item.tradeIntelligence?.hsnCode || '',
    moqMin: item.trade_terms?.commercial?.moqMin || item.trade_terms?.commercial?.moq || item.commercial?.moq || 100,
    sla: item.material_specs?.manufacturing?.leadTimeDays?.standard ? `${item.material_specs.manufacturing.leadTimeDays.standard} Days` : '',
    chapter: item.trade_terms?.trade_intelligence?.chapter || item.tradeIntelligence?.chapter || '',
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
