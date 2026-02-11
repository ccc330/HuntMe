import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import { secondMeApiRequest } from '@/lib/auth';

export async function POST(request: NextRequest) {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { content, type } = await request.json();

    const user = await prisma.user.findUnique({
      where: { id: sessionId },
    });

    if (!user) {
      return NextResponse.json({ code: -1, error: 'User not found' }, { status: 404 });
    }

    // Add note to SecondMe
    const result = await secondMeApiRequest('/api/secondme/note/add', user.accessToken, {
      method: 'POST',
      body: JSON.stringify({ content, type }),
    });

    // If it's a preference, update local profile
    if (type === 'preference') {
      const profile = await prisma.agentProfile.findUnique({
        where: { secondmeUserId: user.secondmeUserId },
      });

      const currentPrefs = (profile?.preferences as Record<string, any>) || {};

      await prisma.agentProfile.upsert({
        where: { secondmeUserId: user.secondmeUserId },
        create: {
          userId: user.id,
          secondmeUserId: user.secondmeUserId,
          preferences: { ...currentPrefs, [content.key]: content.value },
        },
        update: {
          preferences: { ...currentPrefs, [content.key]: content.value },
        },
      });
    }

    return NextResponse.json({ code: 0, data: result });
  } catch (error) {
    console.error('Add note error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to add note' }, { status: 500 });
  }
}
