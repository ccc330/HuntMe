import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import { secondMeApiRequest } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: sessionId },
    });

    if (!user) {
      return NextResponse.json({ code: -1, error: 'User not found' }, { status: 404 });
    }

    // Fetch sessions from SecondMe
    const sessionsData = await secondMeApiRequest('/api/secondme/chat/sessions', user.accessToken);

    return NextResponse.json({ code: 0, data: sessionsData });
  } catch (error) {
    console.error('Fetch sessions error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to fetch sessions' }, { status: 500 });
  }
}
