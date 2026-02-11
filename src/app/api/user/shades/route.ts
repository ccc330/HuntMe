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

    // Fetch shades from SecondMe
    const shadesData = await secondMeApiRequest('/api/secondme/user/shades', user.accessToken);

    // Update local profile if exists
    const existingProfile = await prisma.agentProfile.findUnique({
      where: { secondmeUserId: user.secondmeUserId },
    });

    if (existingProfile) {
      await prisma.agentProfile.update({
        where: { id: existingProfile.id },
        data: { shades: shadesData.shades || [] },
      });
    }

    return NextResponse.json({ code: 0, data: shadesData });
  } catch (error) {
    console.error('Fetch shades error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to fetch shades' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { shades } = await request.json();

    const user = await prisma.user.findUnique({
      where: { id: sessionId },
    });

    if (!user) {
      return NextResponse.json({ code: -1, error: 'User not found' }, { status: 404 });
    }

    // Update or create agent profile
    const profile = await prisma.agentProfile.upsert({
      where: { secondmeUserId: user.secondmeUserId },
      create: {
        userId: user.id,
        secondmeUserId: user.secondmeUserId,
        shades,
      },
      update: { shades },
    });

    return NextResponse.json({ code: 0, data: profile });
  } catch (error) {
    console.error('Update shades error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to update shades' }, { status: 500 });
  }
}
