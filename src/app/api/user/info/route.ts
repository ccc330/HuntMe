import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    return NextResponse.json({ code: -1, error: 'Unauthorized' }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: sessionId },
    select: { id: true, nickname: true },
  });

  if (!user) {
    return NextResponse.json({ code: -1, error: 'User not found' }, { status: 404 });
  }

  return NextResponse.json({ code: 0, data: user });
}
