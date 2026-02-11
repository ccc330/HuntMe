'use client';

import { useRef, useEffect } from 'react';
import { useAgentStore } from '@/store/agentStore';
import { AIAssistantButton } from './AIAssistantButton';
import { AgentChatWindow } from './AgentChatWindow';

/**
 * AI 助手容器组件
 * 协调按钮和聊天窗口，处理点击外部关闭
 */
export function AIAssistantContainer() {
  const { isChatOpen, closeChat } = useAgentStore();
  const containerRef = useRef<HTMLDivElement>(null);

  // 点击外部区域关闭聊天窗口
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        closeChat();
      }
    };

    // 键盘事件 - Esc 关闭
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isChatOpen) {
        closeChat();
      }
    };

    if (isChatOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isChatOpen, closeChat]);

  return (
    <div ref={containerRef}>
      <AIAssistantButton />
      <AgentChatWindow />
    </div>
  );
}
