// ════════════════════════════════════════════════════════════════════════════════
// FILE: lib/services/auth.service.ts
// Purpose: Domain service encapsulating all Supabase Auth operations.
//          Components MUST NOT call supabase.auth directly.
// ════════════════════════════════════════════════════════════════════════════════

import { supabase, isConfigured } from '@/lib/supabase';

// ─── Result type (consistent across all service files) ───────────────────────

export interface AuthServiceResult<T> {
  ok: boolean;
  data: T | null;
  error: string | null;
}

// ─── SignUp result shape ─────────────────────────────────────────────────────

export interface SignUpResult {
  userId: string;
  accessToken: string | null;
}

// ─── signUpUser ──────────────────────────────────────────────────────────────
/**
 * Creates a new Supabase Auth user.
 * Returns the user ID and (if the account is immediately active) the session
 * access token for cookie-based auth.
 */
export async function signUpUser(
  email: string,
  password: string,
  metadata: { full_name: string }
): Promise<AuthServiceResult<SignUpResult>> {
  if (!email || !password) {
    return { ok: false, data: null, error: 'Email and password are required.' };
  }

  if (!isConfigured) {
    // Demo mode: simulate signup with a synthetic user ID
    await new Promise((r) => setTimeout(r, 500));
    return {
      ok: true,
      data: {
        userId: `demo-user-${Date.now()}`,
        accessToken: null,
      },
      error: null,
    };
  }

  try {
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { full_name: metadata.full_name.trim() },
      },
    });

    if (signUpError) throw signUpError;
    if (!data.user) throw new Error('Account creation failed. Please try again.');

    return {
      ok: true,
      data: {
        userId: data.user.id,
        accessToken: data.session?.access_token || null,
      },
      error: null,
    };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Sign up failed. Please try again.',
    };
  }
}

// ─── loginUser ───────────────────────────────────────────────────────────────
/**
 * Authenticates an existing user with email + password.
 * Returns the userId and the raw session access_token so the caller
 * can set the Edge cookie (document.cookie) for server-side route gating.
 */

export interface LoginResult {
  userId: string;
  accessToken: string;
}

export async function loginUser(
  email: string,
  password: string
): Promise<AuthServiceResult<LoginResult>> {
  if (!email || !password) {
    return { ok: false, data: null, error: 'Email and password are required.' };
  }

  if (!isConfigured) {
    // Demo mode: simulate a successful login
    await new Promise((r) => setTimeout(r, 600));
    return {
      ok: true,
      data: { userId: 'demo-user-001', accessToken: 'demo-token' },
      error: null,
    };
  }

  try {
    const { data, error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) throw signInError;
    if (!data.user || !data.session) throw new Error('Authentication failed.');

    return {
      ok: true,
      data: {
        userId: data.user.id,
        accessToken: data.session.access_token,
      },
      error: null,
    };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Sign in failed. Please try again.',
    };
  }
}

// ─── getFirmSlugByUserId ──────────────────────────────────────────────────────
/**
 * After login, resolves the user's firm slug for dashboard navigation.
 * Returns null slug when no firm exists yet (new user → redirect to signup).
 */
export async function getFirmSlugByUserId(
  userId: string
): Promise<AuthServiceResult<{ slug: string | null }>> {
  if (!isConfigured) {
    await new Promise((r) => setTimeout(r, 200));
    return { ok: true, data: { slug: 'himrock-exports' }, error: null };
  }

  try {
    const { data: firms, error: firmError } = await supabase
      .from('firms')
      .select('slug')
      .eq('user_id', userId)
      .order('created_at', { ascending: true })
      .limit(1);

    if (firmError) throw firmError;

    return {
      ok: true,
      data: { slug: firms && firms.length > 0 ? firms[0].slug : null },
      error: null,
    };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Failed to resolve firm. Please try again.',
    };
  }
}

// ─── createInitialFirmProfile ────────────────────────────────────────────────
/**
 * Inserts the initial firm row during the signup flow.
 * Separated from `updateFirmProfile` because it uses INSERT (not UPDATE)
 * and includes user_id binding + slug generation.
 */
export async function createInitialFirmProfile(
  userId: string | null,
  firmData: {
    slug: string;
    name: string;
    location?: string | null;
    deals_in?: string | null;
  }
): Promise<AuthServiceResult<{ slug: string }>> {
  if (!firmData.slug || !firmData.name) {
    return { ok: false, data: null, error: 'Firm name and slug are required.' };
  }

  if (!isConfigured) {
    // Demo mode: return the slug immediately
    await new Promise((r) => setTimeout(r, 400));
    return {
      ok: true,
      data: { slug: firmData.slug },
      error: null,
    };
  }

  try {
    const { data: firm, error: firmError } = await supabase
      .from('firms')
      .insert([{
        slug: firmData.slug,
        name: firmData.name.trim(),
        location: firmData.location?.trim() || null,
        deals_in: firmData.deals_in?.trim() || null,
        trust_score: 0,
        established: new Date().getFullYear(),
        user_id: userId ?? null,
      }])
      .select()
      .single();

    if (firmError) {
      if (firmError.code === '23505') {
        throw new Error('This firm name already exists. Please choose a different name.');
      }
      throw new Error(firmError.message || 'Database error — please try again.');
    }

    return {
      ok: true,
      data: { slug: firmData.slug },
      error: null,
    };
  } catch (error: any) {
    return {
      ok: false,
      data: null,
      error: error?.message || 'Failed to create firm. Please try again.',
    };
  }
}
