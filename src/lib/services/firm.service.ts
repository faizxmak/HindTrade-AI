// ════════════════════════════════════════════════════════════════════════════════
// FILE: lib/services/firm.service.ts
// Purpose: Domain service encapsulating all Supabase storage & database
//          operations for firm-level assets (banner, profile data).
// ════════════════════════════════════════════════════════════════════════════════

import { supabase } from '@/lib/supabase';
import { Firm, FirmMetrics, Verification, FirmWithMetrics } from '@/types/supabase';
import { z } from 'zod';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { FirmSchema, ProductSchema, DataIntegrityError } from '@/lib/validations/api-schemas';

const BUCKET = 'firm_assets';
const TABLE = 'firms';

// ─── VALIDATION SCHEMAS ────────────────────────────────────────────────────────
const SlugSchema = z.string().min(1).max(100).regex(/^[a-z0-9-]+$/);
const FirmIdSchema = z.string().min(1);

export interface FirmServiceResult<T> {
  ok: boolean;
  data: T | null;
  error: string | null;
}

// ─── uploadFirmBanner ────────────────────────────────────────────────────────
export async function uploadFirmBanner(
  firmId: string,
  file: File
): Promise<FirmServiceResult<{ publicUrl: string }>> {
  if (!firmId || !file) return { ok: false, data: null, error: 'Missing firmId or file.' };
  
  try {
    const ext = file.name.split('.').pop();
    const path = `banners/${firmId}.${ext}`;
    const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file, { upsert: true });
    if (uploadError) throw uploadError;
    const { data: { publicUrl } } = supabase.storage.from(BUCKET).getPublicUrl(path);
    return { ok: true, data: { publicUrl }, error: null };
  } catch (error: any) {
    return { ok: false, data: null, error: error?.message || 'Firm banner upload failed.' };
  }
}

// ─── updateFirmBannerUrl ─────────────────────────────────────────────────────
export async function updateFirmBannerUrl(firmId: string, bannerUrl: string): Promise<FirmServiceResult<void>> {
  if (!firmId) return { ok: false, data: null, error: 'Missing firmId.' };
  try {
    const { error } = await supabase.from(TABLE).update({ banner_url: bannerUrl }).eq('id', firmId);
    if (error) throw error;
    return { ok: true, data: null, error: null };
  } catch (error: any) {
    return { ok: false, data: null, error: error?.message || 'Failed to update banner URL.' };
  }
}

// ─── updateFirmProfile ───────────────────────────────────────────────────────
export async function updateFirmProfile(firmId: string, profileData: Partial<Record<string, any>>): Promise<FirmServiceResult<any>> {
  if (!firmId) return { ok: false, data: null, error: 'Missing firmId.' };
  try {
    const { data, error } = await supabase.from(TABLE).update({ ...profileData, updated_at: new Date().toISOString() }).eq('id', firmId).select();
    if (error) throw error;
    return { ok: true, data: data?.[0] || null, error: null };
  } catch (error: any) {
    return { ok: false, data: null, error: error?.message || 'Failed to update firm profile.' };
  }
}

// ─── CORE FIRM DATA ─────────────────────────────────────────────────────────

export async function fetchFirmBySlug(slugInput: string): Promise<FirmWithMetrics | null> {
  const result = SlugSchema.safeParse(slugInput);
  if (!result.success) {
    console.error('Invalid slug format detected and blocked.');
    return null;
  }
  const slug = result.data;

  const { data: firmRow, error: singleErr } = await supabase.from('firms').select('*').eq('slug', slug).single();
  if (singleErr || !firmRow) return null;
  
  try {
    // 💥 SOURCE OF TRUTH RUNTIME VALIDATION
    const parsedFirm = FirmSchema.safeParse(firmRow);
    if (!parsedFirm.success) {
      console.error("Firm Schema Drift:", JSON.stringify(parsedFirm.error.issues, null, 2));
      throw new DataIntegrityError(`Firm schema drift detected for slug: ${slug}`, parsedFirm.error);
    }
    const validatedFirm = parsedFirm.data;

    const firmId = validatedFirm.id;
    let metrics: any = null;
    try {
      const { data: m } = await supabase.from('firm_metrics').select('*').eq('firm_id', firmId).single();
      metrics = m || null;
    } catch (e) { metrics = null; }

    let verifications: any[] = [];
    try {
      const { data: vs } = await supabase.from('verifications').select('*').eq('firm_id', firmId).order('created_at', { ascending: false });
      verifications = vs || [];
    } catch (e1) {
      try {
        const { data: certs } = await supabase.from('certifications').select('*').eq('firm_id', firmId).order('created_at', { ascending: false });
        verifications = (certs || []).map((c: any) => ({
          id: c.id, firm_id: c.firm_id, document_type: c.name || c.document_type || 'CERT', document_url: c.file_url || c.document_url,
          status: (c.status === 'verified' || c.status === 'active') ? 'APPROVED' : (c.status === 'pending' ? 'PENDING' : 'REJECTED'),
          comments: c.hash, created_at: c.created_at, updated_at: c.updated_at,
        } as Verification));
      } catch (e2) { verifications = []; }
    }

    const normalizedRow: any = {
      ...validatedFirm,
      iec_status: validatedFirm.iec_status || (validatedFirm.iec_code ? 'VERIFIED' : 'PENDING'),
      sovereign_trust_score: validatedFirm.sovereign_trust_score ?? validatedFirm.trust_score ?? 0,
      established_year: validatedFirm.established_year ?? validatedFirm.established ?? null,
    };
    
    return { ...normalizedRow, metrics: metrics || undefined, verifications } as FirmWithMetrics;
  } catch (error) {
    if (error instanceof z.ZodError) {
      // Throwing our custom error ensures UI boundaries can catch & style it gracefully
      throw new DataIntegrityError(`Firm schema drift detected for slug: ${slug}`, error);
    }
    throw error;
  }
}

export async function fetchFirmProducts(firmIdInput: string) {
  const result = FirmIdSchema.safeParse(firmIdInput);
  if (!result.success) return [];
  const firmId = result.data;

  const { data, error } = await supabase.from('products').select('*').eq('firm_id', firmId);
  if (error || !data) return [];
  
  try {
    // 💥 SOURCE OF TRUTH RUNTIME VALIDATION
    const parsedProducts = z.array(ProductSchema).safeParse(data);
    if (!parsedProducts.success) {
      console.error("Products Schema Drift:", JSON.stringify(parsedProducts.error.issues, null, 2));
      throw new DataIntegrityError(`Product schema drift detected for firm: ${firmId}`, parsedProducts.error);
    }
    return parsedProducts.data;
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new DataIntegrityError(`Product schema drift detected for firm: ${firmId}`, error);
    }
    throw error;
  }
}

export async function fetchFirmMetrics(firmIdInput: string): Promise<FirmMetrics | null> {
  const result = FirmIdSchema.safeParse(firmIdInput);
  if (!result.success) return null;
  const firmId = result.data;
  
  try {
    const { data: metrics, error } = await supabase.from('firm_metrics').select('*').eq('firm_id', firmId).single();
    if (error) return null;
    return metrics as FirmMetrics;
  } catch (err) { return null; }
}

export async function fetchFirmVerifications(firmIdInput: string): Promise<Verification[]> {
  const result = FirmIdSchema.safeParse(firmIdInput);
  if (!result.success) return [];
  const firmId = result.data;

  try {
    const { data: verifications, error: verError } = await supabase.from('verifications').select('*').eq('firm_id', firmId).order('created_at', { ascending: false });
    if (!verError && verifications) return verifications as Verification[];
    return [];
  } catch (err) { return []; }
}

export async function updateFirmMetrics(firmIdInput: string, updates: Partial<FirmMetrics>): Promise<FirmMetrics | null> {
  const result = FirmIdSchema.safeParse(firmIdInput);
  if (!result.success) throw new Error("Invalid Firm ID");
  const firmId = result.data;

  try {
    const { data: updated, error } = await supabase.from('firm_metrics').update({ ...updates, updated_at: new Date().toISOString() }).eq('firm_id', firmId).select().single();
    if (error) throw new Error(`Failed to update metrics: ${error.message}`);
    return updated as FirmMetrics;
  } catch (err) { throw err; }
}

export function subscribeToVerifications(firmIdInput: string, onUpdate: (v: Verification) => void) {
  const result = FirmIdSchema.safeParse(firmIdInput);
  if (!result.success) return () => {};
  const channel = supabase.channel(`verifications:firm_id:eq.${result.data}`);
  channel.on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'verifications', filter: `firm_id=eq.${result.data}` }, (payload) => onUpdate(payload.new as Verification)).subscribe();
  return () => { supabase.removeChannel(channel); };
}

export function subscribeToFirmUpdates(firmIdInput: string, onUpdate: (f: Firm) => void) {
  const result = FirmIdSchema.safeParse(firmIdInput);
  if (!result.success) return () => {};
  const channel = supabase.channel(`firms:id:eq.${result.data}`);
  channel.on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'firms', filter: `id=eq.${result.data}` }, (payload) => onUpdate(payload.new as Firm)).subscribe();
  return () => { supabase.removeChannel(channel); };
}

export interface OwnershipResult { isOwner: boolean; userId: string | null; }

export async function verifyFirmOwnership(slugInput: string): Promise<OwnershipResult> {
  const result = SlugSchema.safeParse(slugInput);
  if (!result.success) return { isOwner: false, userId: null };
  const slug = result.data;

  try {
    const cookieStore = await cookies();
    const serverClient = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL || '',
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      {
        cookies: {
          getAll() { return cookieStore.getAll(); },
          setAll(cookiesToSet) {
            try { cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)); } catch {}
          },
        },
      }
    );

    const { data: { user }, error: authError } = await serverClient.auth.getUser();
    if (authError || !user) return { isOwner: false, userId: null };

    const { data: firm, error: firmError } = await serverClient.from('firms').select('user_id').eq('slug', slug).single();
    if (firmError || !firm) return { isOwner: false, userId: user.id };

    return { isOwner: firm.user_id === user.id, userId: user.id };
  } catch (err) {
    return { isOwner: false, userId: null };
  }
}
