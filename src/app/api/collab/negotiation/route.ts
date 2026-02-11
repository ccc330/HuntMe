import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { offerId, message, isFinal } = await request.json();

    const negotiation = await prisma.negotiation.create({
      data: {
        offerId,
        fromUserId: sessionId,
        message,
        isFinal: isFinal || false,
      },
    });

    return NextResponse.json({ code: 0, data: negotiation });
  } catch (error) {
    console.error('Create negotiation error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to create negotiation' }, { status: 500 });
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ offerId?: string }> }
) {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { offerId } = await params || {};
    if (!offerId) {
      return NextResponse.json({ code: -1, error: 'offerId is required' }, { status: 400 });
    }

    const negotiations = await prisma.negotiation.findMany({
      where: { offerId },
      include: {
        fromUser: { include: { agentProfile: true } },
      },
      orderBy: { createdAt: 'asc' },
    });

    return NextResponse.json({ code: 0, data: negotiations });
  } catch (error) {
    console.error('Fetch negotiations error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to fetch negotiations' }, { status: 500 });
  }
}
