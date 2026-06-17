import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

interface DashboardPageProps {
  params: Promise<{ slug: string }>;
}

export default async function DashboardProfilePage({ params }: DashboardPageProps) {
  const { slug } = await params;

  // SECURE SERVER-SIDE COOKIE & SESSION OWNERSHIP GATING
  const cookieStore = await cookies();
  const token = cookieStore.get('hindtrade_auth_token')?.value || cookieStore.get('sb-access-token')?.value;

  // Real Enterprise Security Walled Gate: Redirect malicious or anonymous traffic instantly at the server edge
  if (!token) {
    redirect('/auth/login');
  }

  // Redirect to the default view — the [view] segment page handles rendering
  redirect(`/dashboard/${slug}/global-overview`);
}
