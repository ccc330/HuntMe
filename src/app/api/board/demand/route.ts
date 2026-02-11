import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';

export async function POST(request: NextRequest) {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { title, description, category, budget, deadline } = await request.json();

    const demand = await prisma.demand.create({
      data: {
        userId: sessionId,
        title,
        description,
        category,
        budget,
        deadline: deadline ? new Date(deadline) : null,
      },
    });

    return NextResponse.json({ code: 0, data: demand });
  } catch (error) {
    console.error('Create demand error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to create demand' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const demands = await prisma.demand.findMany({
      where: { userId: sessionId },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ code: 0, data: demands });
  } catch (error) {
    console.error('Fetch demands error:', error);
    return NextResponse.json({ code: -1, error: 'Failed to fetch demands' }, { status: 500 });
  }
}
