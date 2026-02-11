import { NextRequest, NextResponse } from 'next/server';
import { getOAuthUrl } from '@/lib/auth';
import { generateState } from '@/lib/utils';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const state = generateState();

  // Store state in cookie for CSRF protection
  (await cookies()).set('oauth_state', state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 600, // 10 minutes
  });

  const authUrl = getOAuthUrl(state);

  return NextResponse.redirect(authUrl);
}
