// ════════════════════════════════════════════════════════════════════════════════
// FILE: lib/services/vault.service.ts
// Purpose: Domain service encapsulating all Supabase storage & database
//          operations for the Verification Vault (compliance documents).
//          Components MUST NOT import supabase directly for vault operations.
// ════════════════════════════════════════════════════════════════════════════════

import { supabase, isConfigured } from '@/lib/supabase';

const BUCKET = 'verification-vault';
const TABLE = 'certifications';

// ─── Result type (mirrors inventory.service.ts convention) ───────────────────

export interface VaultServiceResult<T> {
  ok: boolean;
  data: T | null;
  error: string | null;
}

// ─── uploadVaultDocument ─────────────────────────────────────────────────────
/**
 * Uploads a file to the verification-vault storage bucket.
 * @returns The public URL of the uploaded file, or a placeholder in demo mode.
 */
export async function uploadVaultDocument(
  firmId: string,
  file: File,
  docType: string
): Promise<VaultServiceResult<{ publicUrl: string; filePath: string }>> {
  if (!firmId || !file) {
    return { ok: false, data: null, error: 'Missing firmId or file.' };
  }

  if (!isConfigured) {
    // Demo mode: simulate upload latency, return placeholder URL
    await new Promise((r) => setTimeout(r, 800));
    return {
      ok: true,
      data: {
        publicUrl: 'https://placeholder.supabase.co/mock-doc.pdf',
        filePath: `${firmId}/${docType}_${Date.now()}.pdf`,
      },
      error: null,
    };
  }

  try {
    const fileExt = file.name.split('.').pop();
    const filePath = `${firmId}/${docType}_${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(filePath, file, { upsert: true });

    if (uploadError) throw uploadError;

    const { data: urlData } = supabase.storage
      .from(BUCKET)
      .getPublicUrl(filePath);

    return {
      ok: true,
      data: { publicUrl: urlData.publicUrl, filePath },
      error: null,
    };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Vault document upload failed.',
    };
  }
}

// ─── insertVaultRecord ───────────────────────────────────────────────────────
/**
 * Inserts a new certification row into the `certifications` table.
 */
export async function insertVaultRecord(
  firmId: string,
  name: string,
  fileUrl: string,
  metadata?: { hash?: string; status?: string }
): Promise<VaultServiceResult<any>> {
  if (!isConfigured) {
    return {
      ok: true,
      data: {
        id: `demo-cert-${Date.now()}`,
        firm_id: firmId,
        name,
        file_url: fileUrl,
        status: metadata?.status || 'pending',
        hash: metadata?.hash || Math.random().toString(36).substring(2, 8).toUpperCase(),
      },
      error: null,
    };
  }

  try {
    const row: Record<string, unknown> = {
      firm_id: firmId,
      name,
      status: metadata?.status || 'pending',
      file_url: fileUrl,
    };

    if (metadata?.hash) {
      row.hash = metadata.hash;
    }

    const { data, error } = await supabase
      .from(TABLE)
      .insert([row])
      .select();

    if (error) throw error;

    return { ok: true, data: data?.[0] || null, error: null };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Failed to insert vault record.',
    };
  }
}

// ─── updateVaultRecord ───────────────────────────────────────────────────────
/**
 * Updates an existing certification row by its primary key.
 */
export async function updateVaultRecord(
  recordId: string,
  fileUrl: string
): Promise<VaultServiceResult<any>> {
  if (!isConfigured) {
    return { ok: true, data: { id: recordId, file_url: fileUrl }, error: null };
  }

  try {
    const { data, error } = await supabase
      .from(TABLE)
      .update({ file_url: fileUrl, updated_at: new Date().toISOString() })
      .eq('id', recordId)
      .select();

    if (error) throw error;

    return { ok: true, data: data?.[0] || null, error: null };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Failed to update vault record.',
    };
  }
}

// ─── fetchVaultRecords ───────────────────────────────────────────────────────
/**
 * Retrieves all certification rows for a given firm.
 */
export async function fetchVaultRecords(
  firmId: string
): Promise<VaultServiceResult<any[]>> {
  if (!isConfigured) {
    return { ok: true, data: [], error: null };
  }

  try {
    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .eq('firm_id', firmId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return { ok: true, data: data || [], error: null };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Failed to fetch vault records.',
    };
  }
}
