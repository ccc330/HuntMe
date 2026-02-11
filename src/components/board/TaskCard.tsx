'use client';

import { memo } from 'react';
import { Demand, CATEGORY_CONFIG } from '@/types';

interface TaskCardProps {
  demand: Demand;
}

export const TaskCard = memo<TaskCardProps>(function TaskCard({ demand }) {
  const categoryConfig = CATEGORY_CONFIG[demand.category as keyof typeof CATEGORY_CONFIG]
    || CATEGORY_CONFIG.other;

  const formatBudget = (budget?: number) => {
    if (!budget) return '预算面议';
    return budget >= 1000
      ? `¥${(budget / 1000).toFixed(1)}k`
      : `¥${budget}`;
  };

  const formatDate = (date: Date | null) => {
    if (!date) return '无截止日期';
    const d = new Date(date);
    const now = new Date();
    const days = Math.ceil((d.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

    if (days < 0) return '已截止';
    if (days === 0) return '今天截止';
    if (days === 1) return '明天截止';
    if (days <= 7) return `${days}天后截止`;
    return d.toLocaleDateString('zh-CN');
  };

  return (
    <article
      className="card-retro p-6 hover-lift cursor-pointer"
      role="article"
      aria-label={`悬赏：${demand.title}`}
    >
      {/* Category tag and stats */}
      <div className="flex items-center justify-between mb-3">
        <span
          className="px-2 py-1 text-xs font-mono-pixel rounded"
          style={{
            backgroundColor: `var(--brand-primary)`,
            color: 'var(--fg-primary)'
          }}
        >
          {categoryConfig.label}
        </span>
        <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
          <span className="flex items-center gap-1" aria-label={`浏览${demand.viewCount}次`}>
            <span aria-hidden="true">👁</span>
            {demand.viewCount}
          </span>
          <span className="flex items-center gap-1" aria-label={`${demand.applicantCount}人申请`}>
            <span aria-hidden="true">👥</span>
            {demand.applicantCount}
          </span>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-lg font-mono-pixel text-[var(--brand-primary)] mb-2 line-clamp-1">
        {demand.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-[var(--fg-secondary)] mb-4 line-clamp-2">
        {demand.description}
      </p>

      {/* Footer info */}
      <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
        <span>{formatBudget(demand.budget ?? undefined)}</span>
        <span>{formatDate(demand.deadline)}</span>
      </div>
    </article>
  );
});
