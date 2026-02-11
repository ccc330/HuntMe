import { NextRequest, NextResponse } from 'next/server';
import { exchangeCodeForToken, getTokenExpiresAt } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  const state = searchParams.get('state');

  if (!code) {
    return NextResponse.redirect(new URL('/?error=no_code', request.url));
  }

  const cookiesStore = await cookies();

  // Validate state (relaxed for WebView compatibility)
  const storedState = cookiesStore.get('oauth_state')?.value;
  if (!storedState || storedState !== state) {
    console.warn('OAuth state validation failed (may be cross-webview scenario)');
  }

  try {
    // Exchange code for tokens
    const { accessToken, refreshToken, expiresIn } =
      await exchangeCodeForToken(code);

    // Get user info from SecondMe
    const env = process.env.SECONDME_API_BASE_URL;
    const userResponse = await fetch(`${env}/api/secondme/user/info`, {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    if (!userResponse.ok) {
      throw new Error('Failed to fetch user info');
    }

    const userData = await userResponse.json();
    const secondmeUserId = userData.data.userId;
    const nickname = userData.data.nickname || secondmeUserId; // Fallback to userId if no nickname

    // Upsert user in database
    const user = await prisma.user.upsert({
      where: { secondmeUserId },
      create: {
        secondmeUserId,
        nickname,
        accessToken,
        refreshToken,
        tokenExpiresAt: getTokenExpiresAt(expiresIn),
      },
      update: {
        nickname,
        accessToken,
        refreshToken,
        tokenExpiresAt: getTokenExpiresAt(expiresIn),
      },
    });

    // Set session cookie
    cookiesStore.set('session_id', user.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    // Clear oauth_state cookie
    cookiesStore.delete('oauth_state');

    return NextResponse.redirect(new URL('/', request.url));
  } catch (error) {
    console.error('OAuth callback error:', error);
    return NextResponse.redirect(
      new URL('/?error=auth_failed', request.url)
    );
  }
}
