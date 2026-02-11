import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const PAGE_SIZE = 20;

/**
 * GET /api/board/public
 * 
 * Public API for fetching tasks without authentication.
 * Supports category filtering and cursor-based pagination.
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || 'all';
    const cursor = searchParams.get('cursor');

    const cursorObj = cursor ? { id: cursor } : undefined;

    const where = category !== 'all'
      ? { category, status: 'open' as const }
      : { status: 'open' as const };

    const demands = await prisma.demand.findMany({
      where,
      take: PAGE_SIZE,
      ...(cursorObj && { skip: 1, cursor: cursorObj }),
      orderBy: [
        { hotScore: 'desc' },
        { createdAt: 'desc' }
      ],
      select: {
        id: true,
        title: true,
        description: true,
        category: true,
        budget: true,
        deadline: true,
        viewCount: true,
        applicantCount: true,
        hotScore: true,
        createdAt: true,
        // Don't return userId or sensitive information
      },
    });

    const hasMore = demands.length === PAGE_SIZE;
    const nextCursor = hasMore ? demands[demands.length - 1].id : undefined;

    return NextResponse.json({
      code: 0,
      data: {
        items: demands,
        hasMore,
        nextCursor,
      },
    });
  } catch (error) {
    console.error('Fetch public demands error:', error);
    return NextResponse.json(
      { code: -1, error: 'Failed to fetch demands' },
      { status: 500 }
    );
  }
}
