import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { demandId, toUserId, proposal, price, timeline } = await request.json();

    const offer = await prisma.offer.create({
      data: {
        demandId,
        fromUserId: sessionId,
        toUserId,
        proposal,
        price,
        timeline,
      },
    });

    return NextResponse.json({ code: 0, data: offer });
  } catch (error) {
    console.error('Create offer error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to create offer' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const offers = await prisma.offer.findMany({
      where: {
        OR: [
          { fromUserId: sessionId },
          { toUserId: sessionId },
        ],
      },
      include: {
        demand: true,
        fromUser: { include: { agentProfile: true } },
        toUser: { include: { agentProfile: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ code: 0, data: offers });
  } catch (error) {
    console.error('Fetch offers error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to fetch offers' }, { status: 500 });
  }
}
