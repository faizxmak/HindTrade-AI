// ════════════════════════════════════════════════════════════════════════════════
// FILE: lib/dashboard-service.ts
// Purpose: Supabase service layer for multi-tenant dashboard data fetching
// ════════════════════════════════════════════════════════════════════════════════

import { supabase, isConfigured } from './supabase';
import { Firm, FirmMetrics, Verification, FirmWithMetrics } from '@/types/supabase';

/**
 * Fetch complete firm profile by slug with metrics and verifications
 * @param slug - URL-friendly firm identifier (e.g., "himrock-exports")
 * @returns FirmWithMetrics or null if not found
 */
export async function fetchFirmBySlug(slug: string): Promise<FirmWithMetrics | null> {
  if (!isConfigured) {
    console.warn('Supabase not configured; returning mock data for slug:', slug);
    return getMockFirmData(slug);
  }

  try {
    const { data: firmRow, error: singleErr } = await supabase
      .from('firms')
      .select('*')
      .eq('slug', slug)
      .single();

    if (singleErr || !firmRow) {
      console.error('Error fetching firm (fallback):', singleErr?.message || 'not found');
      return null;
    }

    const firmId = firmRow.id as string;

    // Try fetching metrics table if it exists
    let metrics: any = null;
    try {
      const { data: m } = await supabase.from('firm_metrics').select('*').eq('firm_id', firmId).single();
      metrics = m || null;
    } catch (e) {
      // ignore if table or relation not present
      metrics = null;
    }

    // Try fetching verifications; fallback to certifications table if necessary
    let verifications: any[] = [];
    try {
      const { data: vs } = await supabase.from('verifications').select('*').eq('firm_id', firmId).order('created_at', { ascending: false });
      verifications = vs || [];
    } catch (e1) {
      try {
        const { data: certs } = await supabase.from('certifications').select('*').eq('firm_id', firmId).order('created_at', { ascending: false });
        verifications = (certs || []).map((c: any) => ({
          id: c.id,
          firm_id: c.firm_id,
          document_type: c.name || c.document_type || 'CERT',
          document_url: c.file_url || c.document_url,
          status: (c.status === 'verified' || c.status === 'active') ? 'APPROVED' : (c.status === 'pending' ? 'PENDING' : 'REJECTED'),
          reviewed_by: undefined,
          comments: c.hash,
          created_at: c.created_at,
          updated_at: c.updated_at,
        } as Verification));
      } catch (e2) {
        verifications = [];
      }
    }

    // Map legacy column names to normalized schema
    const normalizedRow: any = {
      ...firmRow,
      iec_status: (firmRow as any).iec_status || ((firmRow as any).iec_code ? 'VERIFIED' : 'PENDING'),
      sovereign_trust_score: (firmRow as any).sovereign_trust_score ?? (firmRow as any).trust_score ?? 0,
      established_year: (firmRow as any).established_year ?? (firmRow as any).established ?? null,
    };

    return {
      ...normalizedRow,
      metrics: metrics || undefined,
      verifications,
    } as FirmWithMetrics;
  } catch (err) {
    console.error('Unexpected error fetching firm:', err);
    return null;
  }
}

/**
 * Fetch firm metrics separately (useful for real-time updates)
 * @param firmId - UUID of the firm
 * @returns FirmMetrics or null
 */
export async function fetchFirmMetrics(firmId: string): Promise<FirmMetrics | null> {
  if (!isConfigured) {
    console.warn('Supabase not configured; returning mock metrics');
    return getMockMetrics(firmId);
  }

  try {
    const { data: metrics, error } = await supabase
      .from('firm_metrics')
      .select('*')
      .eq('firm_id', firmId)
      .single();

    if (error) {
      console.error('Error fetching metrics:', error.message);
      return null;
    }

    return metrics as FirmMetrics;
  } catch (err) {
    console.error('Unexpected error fetching metrics:', err);
    return null;
  }
}

/**
 * Fetch firm verifications/certifications
 * @param firmId - UUID of the firm
 * @returns Array of Verification objects
 */
export async function fetchFirmVerifications(firmId: string): Promise<Verification[]> {
  if (!isConfigured) {
    console.warn('Supabase not configured; returning mock verifications');
    return getMockVerifications(firmId);
  }

  try {
    // Try verifications table first
    const { data: verifications, error: verError } = await supabase
      .from('verifications')
      .select('*')
      .eq('firm_id', firmId)
      .order('created_at', { ascending: false });

    if (!verError && verifications) {
      return verifications as Verification[];
    }

    // Fallback to certifications table if verifications doesn't exist
    try {
      const { data: certs } = await supabase
        .from('certifications')
        .select('*')
        .eq('firm_id', firmId)
        .order('created_at', { ascending: false });

      return (certs || []).map((c: any) => ({
        id: c.id,
        firm_id: c.firm_id,
        document_type: c.name || c.document_type || 'CERT',
        document_url: c.file_url || c.document_url,
        status: (c.status === 'verified' || c.status === 'active') ? 'APPROVED' : (c.status === 'pending' ? 'PENDING' : 'REJECTED'),
        reviewed_by: undefined,
        comments: c.hash,
        created_at: c.created_at,
        updated_at: c.updated_at,
      } as Verification));
    } catch (e2) {
      return [];
    }
  } catch (err) {
    console.error('Unexpected error fetching verifications:', err);
    return [];
  }
}

/**
 * Update firm profile data
 * @param firmId - UUID of the firm
 * @param updates - Partial firm data to update
 */
export async function updateFirmProfile(
  firmId: string,
  updates: Partial<Firm>
): Promise<Firm | null> {
  if (!isConfigured) {
    console.warn('Demo mode: firm profile update simulated');
    return { id: firmId, ...updates } as any;
  }

  try {
    const { data: updated, error } = await supabase
      .from('firms')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('id', firmId)
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to update firm: ${error.message}`);
    }

    return updated as Firm;
  } catch (err) {
    console.error('Error updating firm profile:', err);
    throw err;
  }
}

/**
 * Update firm metrics
 * @param firmId - UUID of the firm
 * @param updates - Partial metrics data to update
 */
export async function updateFirmMetrics(
  firmId: string,
  updates: Partial<FirmMetrics>
): Promise<FirmMetrics | null> {
  if (!isConfigured) {
    console.warn('Demo mode: metrics update simulated');
    return { firm_id: firmId, ...updates } as any;
  }

  try {
    const { data: updated, error } = await supabase
      .from('firm_metrics')
      .update({
        ...updates,
        updated_at: new Date().toISOString(),
      })
      .eq('firm_id', firmId)
      .select()
      .single();

    if (error) {
      throw new Error(`Failed to update metrics: ${error.message}`);
    }

    return updated as FirmMetrics;
  } catch (err) {
    console.error('Error updating metrics:', err);
    throw err;
  }
}

/**
 * Subscribe to real-time verification status updates
 * Useful for instant badge updates when admin approves documents
 */
export function subscribeToVerifications(
  firmId: string,
  onUpdate: (verification: Verification) => void
) {
  if (!isConfigured) {
    console.warn('Demo mode: real-time subscriptions not available');
    return () => {};
  }

  const channel = supabase.channel(`verifications:firm_id:eq.${firmId}`);
  
  channel.on(
    'postgres_changes',
    {
      event: 'UPDATE',
      schema: 'public',
      table: 'verifications',
      filter: `firm_id=eq.${firmId}`,
    },
    (payload) => {
      const verification = payload.new as Verification;
      onUpdate(verification);
    }
  ).subscribe();

  // Return cleanup function
  return () => {
    supabase.removeChannel(channel);
  };
}

/**
 * Subscribe to real-time firm profile updates
 */
export function subscribeToFirmUpdates(
  firmId: string,
  onUpdate: (firm: Firm) => void
) {
  if (!isConfigured) {
    console.warn('Demo mode: real-time subscriptions not available');
    return () => {};
  }

  const channel = supabase.channel(`firms:id:eq.${firmId}`);
  
  channel.on(
    'postgres_changes',
    {
      event: 'UPDATE',
      schema: 'public',
      table: 'firms',
      filter: `id=eq.${firmId}`,
    },
    (payload) => {
      const firm = payload.new as Firm;
      onUpdate(firm);
    }
  ).subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

// ─────────────────────────────────────────────────────────────────────────────────
// SERVER-SIDE OWNERSHIP VERIFICATION
// Called from App Router Server Components to determine write access.
// ─────────────────────────────────────────────────────────────────────────────────

export interface OwnershipResult {
  isOwner: boolean;
  userId: string | null;
}

/**
 * Verifies whether the authenticated user (identified by JWT) owns the firm
 * associated with the given slug.
 *
 * @param accessToken - The raw Supabase JWT from the auth cookie
 * @param slug        - The firm slug from the URL
 * @returns { isOwner, userId } — isOwner is true when the token's user_id
 *          matches firms.user_id for the given slug.
 *
 * In demo/mock mode, returns isOwner: true so the dashboard is fully
 * functional without a database connection.
 */
export async function verifyFirmOwnership(
  accessToken: string,
  slug: string
): Promise<OwnershipResult> {
  // ── DEMO / MOCK MODE ───────────────────────────────────────────────────
  if (!isConfigured) {
    return { isOwner: true, userId: 'demo-user-001' };
  }

  try {
    // 1. Resolve the user from the JWT via Supabase Auth
    //    We create a temporary client scoped to this token so we don't
    //    pollute the global singleton's auth state.
    const { createClient } = await import('@supabase/supabase-js');
    const serverClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      { global: { headers: { Authorization: `Bearer ${accessToken}` } } }
    );

    const { data: { user }, error: authError } = await serverClient.auth.getUser(accessToken);

    if (authError || !user) {
      console.error('[verifyFirmOwnership] Auth error:', authError?.message || 'no user');
      return { isOwner: false, userId: null };
    }

    // 2. Check if this user owns the firm matching the slug
    const { data: firm, error: firmError } = await serverClient
      .from('firms')
      .select('user_id')
      .eq('slug', slug)
      .single();

    if (firmError || !firm) {
      // Firm not found — let the dashboard handle the "not found" error state
      console.warn('[verifyFirmOwnership] Firm lookup failed:', firmError?.message || 'not found');
      return { isOwner: false, userId: user.id };
    }

    const isOwner = firm.user_id === user.id;
    return { isOwner, userId: user.id };
  } catch (err: any) {
    console.error('[verifyFirmOwnership] Unexpected error:', err?.message || err);
    return { isOwner: false, userId: null };
  }
}

// ─────────────────────────────────────────────────────────────────────────────────
// MOCK DATA — delegated to centralized registry (single source of truth)
// ─────────────────────────────────────────────────────────────────────────────────

import {
  getMockFirmBySlug,
  getMockMetricsForFirm,
  getMockVerificationsForFirm,
} from '@/lib/mock-data/registry';

function getMockFirmData(slug: string): FirmWithMetrics {
  return getMockFirmBySlug(slug);
}

function getMockMetrics(firmId: string): FirmMetrics {
  return getMockMetricsForFirm(firmId);
}

function getMockVerifications(firmId: string): Verification[] {
  return getMockVerificationsForFirm(firmId);
}
