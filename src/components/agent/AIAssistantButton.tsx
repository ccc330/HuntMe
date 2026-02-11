'use client';

import { memo } from 'react';
import { useAgentStore } from '@/store/agentStore';
import { AgentAvatar } from './AgentAvatar';
import { cn } from '@/lib/utils';

/**
 * AI 助手触发按钮
 * 固定在右下角，显示像素风头像和未读消息徽章
 */
export const AIAssistantButton = memo(function AIAssistantButton() {
  const { isChatOpen, unreadCount, toggleChat } = useAgentStore();

  return (
    <button
      onClick={toggleChat}
      className={cn(
        'fixed bottom-6 right-6 z-50',
        'flex items-center gap-3 px-4 py-3',
        'card-retro transition-standard'
      )}
      style={{
        animation: 'none',
      }}
      aria-label={isChatOpen ? '关闭 AI 助手' : '打开 AI 助手'}
    >
      <div className="relative">
        <AgentAvatar size="md" />
        {/* 未读消息徽章 */}
        {unreadCount > 0 && (
          <span
            className={cn(
              'absolute -top-1 -right-1',
              'bg-red-500 text-white text-xs',
              'rounded-full w-5 h-5',
              'flex items-center justify-center',
              'animate-pulse'
            )}
            aria-label={`${unreadCount} 条未读消息`}
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </div>
      <div className="text-left">
        <div className="text-sm font-mono-pixel text-[var(--brand-primary)]">
          AI 随从
        </div>
        <div className="text-xs text-[var(--fg-secondary)]">
          {isChatOpen ? '点击关闭' : '在线'}
        </div>
      </div>
    </button>
  );
});
