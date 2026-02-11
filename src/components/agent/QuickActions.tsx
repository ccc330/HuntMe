'use client';

import { memo } from 'react';
import { cn } from '@/lib/utils';

interface QuickActionsProps {
  onRecommendClick?: () => void;
  onSearchClick?: () => void;
  onMyTasksClick?: () => void;
}

/**
 * 快捷操作按钮组
 */
export const QuickActions = memo(function QuickActions({
  onRecommendClick,
  onSearchClick,
  onMyTasksClick,
}: QuickActionsProps) {
  const actions = [
    {
      id: 'recommend',
      icon: '🎯',
      label: '推荐任务',
      onClick: onRecommendClick,
      color: 'var(--brand-primary)',
    },
    {
      id: 'search',
      icon: '🔍',
      label: '搜索任务',
      onClick: onSearchClick,
      color: 'var(--brand-secondary)',
    },
    {
      id: 'myTasks',
      icon: '📋',
      label: '我的任务',
      onClick: onMyTasksClick,
      color: 'var(--brand-tertiary)',
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2 p-4 border-t border-[var(--border)]">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={action.onClick}
          disabled={!action.onClick}
          className={cn(
            'flex flex-col items-center gap-2 p-3',
            'card-retro transition-standard',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
          aria-label={action.label}
        >
          <span
            className="text-2xl"
            role="img"
            aria-hidden="true"
          >
            {action.icon}
          </span>
          <span className="text-xs font-mono-pixel text-[var(--fg-primary)]">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  );
});
