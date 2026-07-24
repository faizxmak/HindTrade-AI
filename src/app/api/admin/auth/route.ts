import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { adminId, passphrase } = await req.json();

    const expectedId = process.env.HINDTRADE_ADMIN_ID || 'ROOT';
    const expectedPassphrase = process.env.HINDTRADE_ADMIN_PASSPHRASE || 'admin123';

    if (adminId.trim().toUpperCase() === expectedId.toUpperCase() && passphrase === expectedPassphrase) {
      const response = NextResponse.json({ success: true }, { status: 200 });
      // Set secure HTTP-only cookie
      response.cookies.set('hindtrade_admin_session', 'authenticated_root_access', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 60 * 60 * 24 * 7 // 1 week
      });
      return response;
    }

    return NextResponse.json({ error: 'Invalid Root Credentials' }, { status: 401 });
  } catch (error) {
    return NextResponse.json({ error: 'Authentication Failed' }, { status: 500 });
  }
}
