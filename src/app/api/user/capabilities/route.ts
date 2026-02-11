import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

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

    const capabilities = user.agentProfile?.capabilities || [];

    return NextResponse.json({ code: 0, data: { capabilities } });
  } catch (error) {
    console.error('Fetch capabilities error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to fetch capabilities' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { capabilities } = await request.json();

    const user = await prisma.user.findUnique({
      where: { id: sessionId },
    });

    if (!user) {
      return NextResponse.json({ code: -1, error: 'User not found' }, { status: 404 });
    }

    const profile = await prisma.agentProfile.upsert({
      where: { secondmeUserId: user.secondmeUserId },
      create: {
        userId: user.id,
        secondmeUserId: user.secondmeUserId,
        capabilities,
      },
      update: { capabilities },
    });

    return NextResponse.json({ code: 0, data: profile });
  } catch (error) {
    console.error('Update capabilities error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to update capabilities' }, { status: 500 });
  }
}
