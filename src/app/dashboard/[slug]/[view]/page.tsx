import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { DashboardConsoleClient } from '@/components/dashboard/DashboardConsoleClient';
import { verifyFirmOwnership } from '@/lib/services/firm.server.service';

interface DashboardViewPageProps {
  params: Promise<{ slug: string; view: string }>;
}

export default async function DashboardViewPage({ params }: DashboardViewPageProps) {
  const { slug, view } = await params;

  // SECURE SERVER-SIDE COOKIE & SESSION OWNERSHIP GATING
  const cookieStore = await cookies();
  const token = cookieStore.get('hindtrade_auth_token')?.value || cookieStore.get('sb-access-token')?.value;

  // Redirect unauthenticated traffic at the server edge
  if (!token) {
    redirect('/auth/login');
  }

  // Verify ownership: decode the JWT → resolve user → check firms.user_id
  // In demo/mock mode this automatically returns isOwner: true
  const { isOwner } = await verifyFirmOwnership(slug);

  return <DashboardConsoleClient slug={slug} activeView={view} serverHasWriteAccess={isOwner} />;
}

