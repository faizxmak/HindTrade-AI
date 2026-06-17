// ════════════════════════════════════════════════════════════════════════════════
// FILE: lib/services/firm.service.ts
// Purpose: Domain service encapsulating all Supabase storage & database
//          operations for firm-level assets (banner, profile data).
//          Components MUST NOT import supabase directly for firm operations.
// ════════════════════════════════════════════════════════════════════════════════

import { supabase, isConfigured } from '@/lib/supabase';

const BUCKET = 'firm_assets';
const TABLE = 'firms';

// ─── Result type (consistent with vault.service.ts) ──────────────────────────

export interface FirmServiceResult<T> {
  ok: boolean;
  data: T | null;
  error: string | null;
}

// ─── uploadFirmBanner ────────────────────────────────────────────────────────
/**
 * Uploads a banner image to the firm_assets storage bucket.
 * @returns The public URL of the uploaded banner.
 */
export async function uploadFirmBanner(
  firmId: string,
  file: File
): Promise<FirmServiceResult<{ publicUrl: string }>> {
  if (!firmId || !file) {
    return { ok: false, data: null, error: 'Missing firmId or file.' };
  }

  if (!isConfigured) {
    // Demo mode: simulate upload latency, return a placeholder URL
    await new Promise((r) => setTimeout(r, 600));
    return {
      ok: true,
      data: {
        publicUrl: `https://placeholder.supabase.co/banners/${firmId}_demo.png`,
      },
      error: null,
    };
  }

  try {
    const ext = file.name.split('.').pop();
    const path = `banners/${firmId}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, file, { upsert: true });

    if (uploadError) throw uploadError;

    const {
      data: { publicUrl },
    } = supabase.storage.from(BUCKET).getPublicUrl(path);

    return { ok: true, data: { publicUrl }, error: null };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Firm banner upload failed.',
    };
  }
}

// ─── updateFirmBannerUrl ─────────────────────────────────────────────────────
/**
 * Persists the banner_url column in the firms table.
 */
export async function updateFirmBannerUrl(
  firmId: string,
  bannerUrl: string
): Promise<FirmServiceResult<void>> {
  if (!firmId) {
    return { ok: false, data: null, error: 'Missing firmId.' };
  }

  if (!isConfigured) {
    return { ok: true, data: null, error: null };
  }

  try {
    const { error } = await supabase
      .from(TABLE)
      .update({ banner_url: bannerUrl })
      .eq('id', firmId);

    if (error) throw error;

    return { ok: true, data: null, error: null };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Failed to update banner URL.',
    };
  }
}

// ─── updateFirmProfile ───────────────────────────────────────────────────────
/**
 * Generic update for any firm-level profile data (description, established, etc.).
 */
export async function updateFirmProfile(
  firmId: string,
  profileData: Partial<Record<string, any>>
): Promise<FirmServiceResult<any>> {
  if (!firmId) {
    return { ok: false, data: null, error: 'Missing firmId.' };
  }

  if (!isConfigured) {
    return { ok: true, data: profileData, error: null };
  }

  try {
    const { data, error } = await supabase
      .from(TABLE)
      .update(profileData)
      .eq('id', firmId)
      .select();

    if (error) throw error;

    return { ok: true, data: data?.[0] || null, error: null };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Failed to update firm profile.',
    };
  }
}
