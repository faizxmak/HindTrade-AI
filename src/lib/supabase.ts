import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

/**
 * When true, the entire data layer uses mock data from src/lib/mock-data/registry.ts.
 * Set NEXT_PUBLIC_USE_MOCK=true in .env.local for rapid UI development / offline work.
 */
export const isMockEnabled = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

/**
 * True only when real Supabase credentials are present AND mock mode is off.
 * When false, the store automatically falls back to local demo mode
 * so the app is fully functional without a database connection.
 */
export const isConfigured =
  !isMockEnabled &&
  supabaseUrl.startsWith('https://') && supabaseAnonKey.length > 20;

if (!isConfigured) {
  console.warn(
    isMockEnabled
      ? '[HindTrade] MOCK MODE ACTIVE (NEXT_PUBLIC_USE_MOCK=true). Using in-memory demo data from mock-data/registry.ts.'
      : '[HindTrade] Supabase credentials missing or invalid. ' +
        'Running in DEMO MODE — data is stored in-memory only. ' +
        'Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local to connect to a real database.'
  );
}

// Always create the client (it will be a no-op client in demo mode)
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);
