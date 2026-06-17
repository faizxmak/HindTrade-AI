// ════════════════════════════════════════════════════════════════════════════════
// FILE: lib/mock-data/registry.ts
// Purpose: Single source of truth for all mock/demo data.
//          ALL mock data across the app should be imported from here.
//          Toggle: NEXT_PUBLIC_USE_MOCK=true in .env.local
// ════════════════════════════════════════════════════════════════════════════════

import type { Firm, FirmMetrics, Verification, FirmWithMetrics } from '@/types/supabase';
import type { ProductType } from '@/components/dashboard/ProductCard';
import type { DocumentType, FirmDetails } from '@/lib/store/types';

// ─── Re-export canonical mock data from the existing store helpers ────────────
// This keeps helpers.ts as the "raw" definitions and registry.ts as the public API.

export {
  DEFAULT_FIRM,
  DEFAULT_INVENTORY,
  DEFAULT_DOCS,
  demoFirmRegistry,
} from '@/lib/store/helpers';

// ─── MOCK FIRM (Supabase schema shape — used by dashboard-service.ts) ────────

export const MOCK_METRICS: FirmMetrics = {
  id: '660e8400-e29b-41d4-a716-446655440000',
  firm_id: '550e8400-e29b-41d4-a716-446655440000',
  shipment_success_rate: 98.2,
  avg_lead_time_days: 14,
  active_countries_count: 12,
  total_shipments_done: 1000,
  ai_response_time: 'Instant',
  total_revenue_usd: 2400000,
  year_over_year_growth: 18.5,
  updated_at: '2026-05-17T12:00:00Z',
};

export const MOCK_VERIFICATIONS: Verification[] = [
  {
    id: '770e8400-e29b-41d4-a716-446655440001',
    firm_id: '550e8400-e29b-41d4-a716-446655440000',
    document_type: 'IEC',
    document_url: undefined,
    status: 'APPROVED',
    reviewed_by: undefined,
    comments: 'Valid IEC certificate on file',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
  {
    id: '770e8400-e29b-41d4-a716-446655440002',
    firm_id: '550e8400-e29b-41d4-a716-446655440000',
    document_type: 'GSTIN',
    document_url: undefined,
    status: 'APPROVED',
    reviewed_by: undefined,
    comments: 'Valid GST registration',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
];

export const MOCK_FIRM_SUPABASE: FirmWithMetrics = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  slug: 'himrock-exports',
  name: 'HIMROCK EXPORTS',
  industry: 'sports goods and sportswear',
  established_year: 1980,
  moq: 1000,
  location: 'Jalandhar, Punjab, India',
  net_worth: '₹12 Cr',
  rank: 1,
  iec_status: 'VERIFIED',
  sovereign_trust_score: 85,
  identity_anchored: true,
  shipments: '120+',
  banner_url:
    'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
  created_at: '2024-01-15T10:00:00Z',
  updated_at: '2026-05-17T12:00:00Z',
  created_by: 'user-123',
  metrics: MOCK_METRICS,
  verifications: MOCK_VERIFICATIONS,
};

// ─── Lookup helper for dashboard-service.ts ──────────────────────────────────

/**
 * Returns mock FirmWithMetrics for a given slug.
 * Falls back to MOCK_FIRM_SUPABASE if slug is unrecognized.
 */
export function getMockFirmBySlug(slug: string): FirmWithMetrics {
  // First try the demoFirmRegistry (which has akshay-exports, himrock-exports, etc.)
  const { demoFirmRegistry } = require('@/lib/store/helpers');

  if (demoFirmRegistry && demoFirmRegistry.size > 0) {
    const entry = demoFirmRegistry.get(slug);
    if (entry) {
      const { firmDetails } = entry;
      return {
        id: firmDetails.id || `firm-${slug}`,
        slug,
        name: firmDetails.name,
        industry: 'sports goods and sportswear',
        established_year: firmDetails.established || 1980,
        moq: 1000,
        location: firmDetails.location || 'India',
        net_worth: firmDetails.net_worth || '—',
        rank: 1,
        iec_status: (firmDetails.iec_status as any) || 'VERIFIED',
        sovereign_trust_score: firmDetails.trust_score || 85,
        identity_anchored: firmDetails.identity_anchored ?? true,
        shipments: firmDetails.shipments || '120+',
        banner_url:
          'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop',
        created_at: '2024-01-15T10:00:00Z',
        updated_at: new Date().toISOString(),
        created_by: 'user-123',
        metrics: { ...MOCK_METRICS, firm_id: firmDetails.id || `firm-${slug}` },
        verifications: MOCK_VERIFICATIONS.map((v) => ({
          ...v,
          firm_id: firmDetails.id || `firm-${slug}`,
        })),
      };
    }
  }

  return MOCK_FIRM_SUPABASE;
}

/**
 * Returns mock FirmMetrics for a given firm ID.
 */
export function getMockMetricsForFirm(firmId: string): FirmMetrics {
  return { ...MOCK_METRICS, firm_id: firmId };
}

/**
 * Returns mock Verifications for a given firm ID.
 */
export function getMockVerificationsForFirm(firmId: string): Verification[] {
  return MOCK_VERIFICATIONS.map((v) => ({ ...v, firm_id: firmId }));
}
