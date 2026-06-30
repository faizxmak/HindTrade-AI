import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { z } from 'zod';

const SlugSchema = z.string().min(1).max(100).regex(/^[a-z0-9-]+$/);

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
