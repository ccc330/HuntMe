import { cookies } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';

export default async function DashboardPage() {
  const sessionId = (await cookies()).get('session_id')?.value;

  if (!sessionId) {
    redirect('/');
  }

  const user = await prisma.user.findUnique({
    where: { id: sessionId },
    include: { agentProfile: true },
  });

  if (!user) {
    redirect('/');
  }

  return (
    <main className="min-h-screen bg-[#1A1A1A]">
      {/* Header */}
      <header className="border-b border-[#3D3D3D] px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-mono-pixel text-[#FF6B35]">
            HUNTME
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-[#E5E5E5]">
              {user.agentProfile?.name || user.secondmeUserId.slice(0, 8)}
            </span>
            <form action="/api/auth/logout" method="POST">
              <button className="btn-retro text-sm">
                登出
              </button>
            </form>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <h2 className="text-3xl font-mono-pixel mb-8 text-[#FF6B35]">
          看板
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Demands */}
          <div className="card-retro p-6">
            <h3 className="font-mono-pixel text-[#FF6B35] mb-4">
              我的需求
            </h3>
            <p className="text-[#E5E5E5] text-sm mb-4">
              管理你发布的任务需求
            </p>
            <button className="btn-retro w-full">
              查看需求
            </button>
          </div>

          {/* Opportunities */}
          <div className="card-retro p-6">
            <h3 className="font-mono-pixel text-[#FF6B35] mb-4">
              匹配机会
            </h3>
            <p className="text-[#E5E5E5] text-sm mb-4">
              发现适合你的任务
            </p>
            <button className="btn-retro w-full">
              查看机会
            </button>
          </div>

          {/* Offers */}
          <div className="card-retro p-6">
            <h3 className="font-mono-pixel text-[#FF6B35] mb-4">
              提议与协商
            </h3>
            <p className="text-[#E5E5E5] text-sm mb-4">
              管理协作提议
            </p>
            <button className="btn-retro w-full">
              查看提议
            </button>
          </div>
        </div>

        {/* Profile Section */}
        <div className="card-retro p-6 mt-8">
          <h3 className="font-mono-pixel text-[#FF6B35] mb-4">
            随从资料
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-[#E5E5E5] text-sm mb-2">
                <strong>兴趣标签 (Shades):</strong>
              </p>
              <div className="flex flex-wrap gap-2">
                {user.agentProfile?.shades &&
                Array.isArray(user.agentProfile.shades) &&
                user.agentProfile.shades.length > 0 ? (
                  user.agentProfile.shades.map((shade: any, index: number) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs bg-[#2D2D2D] border border-[#3D3D3D]"
                    >
                      {typeof shade === 'string' ? shade : shade.name || JSON.stringify(shade)}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-500 text-sm">暂无标签</span>
                )}
              </div>
            </div>
            <div>
              <p className="text-[#E5E5E5] text-sm mb-2">
                <strong>能力标签:</strong>
              </p>
              <div className="flex flex-wrap gap-2">
                {user.agentProfile?.capabilities &&
                Array.isArray(user.agentProfile.capabilities) &&
                user.agentProfile.capabilities.length > 0 ? (
                  user.agentProfile.capabilities.map((cap: any, index: number) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs bg-[#2D2D2D] border border-[#3D3D3D]"
                    >
                      {typeof cap === 'string' ? cap : cap.name || JSON.stringify(cap)}
                    </span>
                  ))
                ) : (
                  <span className="text-gray-500 text-sm">暂无标签</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
