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
      include: { agentProfile: true },
    });

    if (!user) {
      return NextResponse.json({ code: -1, error: 'User not found' }, { status: 404 });
    }

    // Fetch fresh data from SecondMe
    const userInfo = await secondMeApiRequest('/api/secondme/user/info', user.accessToken);

    return NextResponse.json({
      code: 0,
      data: {
        id: user.id,
        secondmeUserId: user.secondmeUserId,
        ...userInfo,
        profile: user.agentProfile,
      },
    });
  } catch (error) {
    console.error('Fetch user info error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to fetch user info' }, { status: 500 });
  }
}
