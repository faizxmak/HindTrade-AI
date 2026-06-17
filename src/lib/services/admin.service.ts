import { supabase, isConfigured } from '../supabase';
import { Verification } from '@/types/supabase';
import { getMockVerificationsForFirm, getMockFirmBySlug } from '../mock-data/registry';

/**
 * Fetch all pending verification tickets across all firms
 */
export async function fetchVerificationQueue(): Promise<Verification[]> {
  if (!isConfigured) {
    console.warn('Supabase not configured; returning mock verification queue');
    // Fetch all mock verifications from all known firms (we can just pull a static mock array or aggregate)
    // For demo purposes, we'll pull from the main mock firm
    const allDocs = getMockVerificationsForFirm('himrock-exports');
    return allDocs.filter(d => d.status === 'PENDING');
  }

  try {
    const { data, error } = await supabase
      .from('verifications')
      .select('*, firms(name, slug)')
      .eq('status', 'PENDING')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching verification queue:', error.message);
      return [];
    }

    return data as Verification[];
  } catch (err) {
    console.error('Unexpected error fetching verification queue:', err);
    return [];
  }
}

/**
 * Process a verification ticket (Approve or Reject)
 */
export async function processVerificationTicket(
  ticketId: string,
  firmId: string,
  decision: 'APPROVED' | 'REJECTED',
  docType: string
): Promise<boolean> {
  if (!isConfigured) {
    console.warn('Demo mode: simulating ticket processing');
    return true;
  }

  try {
    // 1. Update the verification ticket status
    const { error: ticketError } = await supabase
      .from('verifications')
      .update({ status: decision, updated_at: new Date().toISOString() })
      .eq('id', ticketId);

    if (ticketError) {
      console.error('Failed to update ticket status:', ticketError.message);
      return false;
    }

    // 2. Sync with the firms table if APPROVED
    if (decision === 'APPROVED') {
      const updates: any = {};
      const normalizedDocType = docType.toLowerCase();

      if (normalizedDocType.includes('iec')) {
        updates.iec_status = 'VERIFIED';
      } else if (normalizedDocType.includes('gst') || normalizedDocType.includes('msme')) {
        updates.identity_anchored = true;
      }

      if (Object.keys(updates).length > 0) {
        const { error: firmError } = await supabase
          .from('firms')
          .update(updates)
          .eq('id', firmId);

        if (firmError) {
          console.error('Failed to sync firm status:', firmError.message);
          // We still return true because the ticket was processed, even if the sync failed
        }
      }
    }

    return true;
  } catch (err) {
    console.error('Unexpected error processing ticket:', err);
    return false;
  }
}

/**
 * Fetch all registered firms for the Live Directory
 */
export async function fetchLiveProfiles() {
  if (!isConfigured) {
    const { demoFirmRegistry } = require('../store/helpers');
    const firms = Array.from(demoFirmRegistry.values()).map((entry: any) => ({
      id: entry.firmDetails.id || `firm-${entry.firmDetails.slug}`,
      name: entry.firmDetails.name,
      slug: entry.firmDetails.slug,
      industry: entry.firmDetails.industry || 'Sports Goods',
      location: entry.firmDetails.location || 'India',
      identity_anchored: entry.firmDetails.identity_anchored ?? true,
      iec_status: entry.firmDetails.iec_status || 'VERIFIED',
      net_worth: entry.firmDetails.net_worth || '—',
      sovereign_trust_score: entry.firmDetails.trust_score || 85,
    }));
    return firms;
  }

  try {
    const { data, error } = await supabase
      .from('firms')
      .select('id, name, slug, industry:deals_in, location, identity_anchored, iec_status, net_worth, sovereign_trust_score')
      .order('name', { ascending: true });

    if (error) {
      console.error('Error fetching live profiles:', error.message);
      return [];
    }
    return data || [];
  } catch (err) {
    console.error('Unexpected error fetching live profiles:', err);
    return [];
  }
}

/**
 * Fetch a deep dive of a firm: profile + products + verifications
 */
export async function fetchProfileDeepDive(firmId: string) {
  if (!isConfigured) {
    // Return mock data combination
    const { demoFirmRegistry } = require('../store/helpers');
    const entry: any = Array.from(demoFirmRegistry.values()).find((e: any) => e.firmDetails.id === firmId || `firm-${e.firmDetails.slug}` === firmId);
    
    return {
      firm: entry ? entry.firmDetails : getMockFirmBySlug('himrock-exports'),
      products: entry ? entry.inventory : [],
      verifications: getMockVerificationsForFirm(firmId)
    };
  }

  try {
    // Execute parallel fetches for performance
    const [firmRes, productsRes, verificationsRes] = await Promise.all([
      supabase.from('firms').select('*').eq('id', firmId).single(),
      supabase.from('products').select('*').eq('firm_id', firmId),
      supabase.from('verifications').select('*').eq('firm_id', firmId)
    ]);

    return {
      firm: firmRes.data,
      products: productsRes.data || [],
      verifications: verificationsRes.data || []
    };
  } catch (err) {
    console.error('Deep dive fetch failed:', err);
    return { firm: null, products: [], verifications: [] };
  }
}

/**
 * Master Override: Manually set firm identity or iec status without a ticket.
 */
export async function overrideFirmTrustStatus(firmId: string, updates: { identity_anchored?: boolean; iec_status?: string }): Promise<boolean> {
  if (!isConfigured) {
    console.warn('Demo mode: Master override simulated.');
    return true;
  }

  try {
    const { error } = await supabase
      .from('firms')
      .update(updates)
      .eq('id', firmId);
      
    if (error) throw error;
    return true;
  } catch (err) {
    console.error('Failed to override trust status:', err);
    return false;
  }
}
