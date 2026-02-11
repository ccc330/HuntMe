import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { recommendTasks } from '@/lib/ai-recommendation';

export async function GET(request: NextRequest) {
  try {
    // 1. 检查认证
    const sessionId = (await cookies()).get('session_id')?.value;
    if (!sessionId) {
      return NextResponse.json(
        { code: -1, error: '未登录' },
        { status: 401 }
      );
    }

    // 2. 获取用户资料
    const user = await prisma.user.findUnique({
      where: { id: sessionId },
      include: { agentProfile: true },
    });

    if (!user) {
      return NextResponse.json(
        { code: -1, error: '用户不存在' },
        { status: 404 }
      );
    }

    // 3. 查询所有开放任务
    const demands = await prisma.demand.findMany({
      where: { status: 'open' as const },
      orderBy: [{ hotScore: 'desc' }, { createdAt: 'desc' }],
      take: 50, // 获取候选池
    });

    // 4. 计算推荐（使用类型断言处理 Prisma JsonValue）
    const recommendations = recommendTasks(demands, user.agentProfile as any);

    // 5. 返回结果
    return NextResponse.json({
      code: 0,
      data: recommendations.map((r) => ({
        id: r.demand.id,
        title: r.demand.title,
        description: r.demand.description,
        category: r.demand.category,
        budget: r.demand.budget,
        deadline: r.demand.deadline,
        hotScore: r.demand.hotScore,
        viewCount: r.demand.viewCount,
        applicantCount: r.demand.applicantCount,
        matchReason: r.matchReason,
        matchScore: r.matchScore,
      })),
    });
  } catch (error) {
    console.error('Recommendations error:', error);
    return NextResponse.json(
      { code: -1, error: '获取推荐失败' },
      { status: 500 }
    );
  }
}
