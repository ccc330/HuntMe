'use client';

import { memo, useState, useRef, useEffect } from 'react';
import { useAgentStore } from '@/store/agentStore';
import { AgentAvatar } from './AgentAvatar';
import { QuickActions } from './QuickActions';
import { cn } from '@/lib/utils';

/**
 * AI 助手聊天窗口组件
 */
export const AgentChatWindow = memo(function AgentChatWindow() {
  const {
    isChatOpen,
    isMinimized,
    messages,
    isTyping,
    closeChat,
    minimizeChat,
    maximizeChat,
    addMessage,
    setTyping,
    setRecommendedTasks,
    setLoadingRecommendations,
  } = useAgentStore();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 自动滚动到底部
  useEffect(() => {
    if (isChatOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isChatOpen, isMinimized]);

  // 处理发送消息
  const handleSend = () => {
    if (!input.trim()) return;

    // 添加用户消息
    addMessage({
      role: 'user',
      content: input,
      timestamp: new Date(),
    });
    setInput('');

    // 模拟 AI 响应
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      addMessage({
        role: 'assistant',
        content: '收到！让我来帮你推荐一些任务...',
        timestamp: new Date(),
      });
    }, 1000);
  };

  // 快捷操作 - 推荐任务
  const handleRecommend = async () => {
    try {
      setLoadingRecommendations(true);
      const response = await fetch('/api/agent/recommendations');
      const result = await response.json();

      if (result.code === 0) {
        addMessage({
          role: 'assistant',
          content: `为你找到了 ${result.data.length} 个推荐任务：\n\n${result.data
            .map((t: any, i: number) => `${i + 1}. ${t.title} (${t.matchReason})`)
            .join('\n')}`,
          timestamp: new Date(),
        });
        setRecommendedTasks(result.data);
      } else {
        addMessage({
          role: 'assistant',
          content: `抱歉，获取推荐失败：${result.error}`,
          timestamp: new Date(),
        });
      }
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
      addMessage({
        role: 'assistant',
        content: '抱歉，网络错误，请重试',
        timestamp: new Date(),
      });
    } finally {
      setLoadingRecommendations(false);
    }
  };

  // 快捷操作 - 我的任务
  const handleMyTasks = () => {
    window.location.href = '/dashboard';
  };

  if (!isChatOpen) return null;

  return (
    <div
      className={cn(
        'fixed bottom-24 right-6 w-[380px] max-h-[500px]',
        'card-retro flex flex-col z-50',
        'animate-fade-in'
      )}
      role="dialog"
      aria-label="AI 助手聊天窗口"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[var(--border)]">
        <div className="flex items-center gap-3">
          <AgentAvatar size="sm" />
          <div>
            <h3 className="text-sm font-mono-pixel text-[var(--brand-primary)]">
              AI 随从
            </h3>
            <p className="text-xs text-[var(--fg-secondary)]">
              {isTyping ? '正在输入...' : '在线'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={isMinimized ? maximizeChat : minimizeChat}
            aria-label={isMinimized ? '最大化' : '最小化'}
            className="p-1 hover:bg-[var(--bg-secondary)]"
          >
            {isMinimized ? '□' : '−'}
          </button>
          <button
            onClick={closeChat}
            aria-label="关闭"
            className="p-1 hover:bg-[var(--bg-secondary)]"
          >
            ×
          </button>
        </div>
      </div>

      {/* Messages */}
      {!isMinimized && (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 ? (
              <div className="text-center text-[var(--fg-secondary)] text-sm py-8">
                <AgentAvatar size="md" showAnimation className="mx-auto mb-3" />
                <p className="font-mono-pixel">你好！我是你的 AI 随从</p>
                <p className="text-xs mt-2">试试点击下方的快捷操作</p>
              </div>
            ) : (
              messages.map((msg, index) => (
                <div
                  key={index}
                  className={cn(
                    'flex',
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  )}
                >
                  <div
                    className={cn(
                      'max-w-[80%] px-3 py-2 rounded',
                      msg.role === 'user'
                        ? 'bg-[var(--brand-primary)] text-white'
                        : 'bg-[var(--bg-secondary)] text-[var(--fg-primary)]'
                    )}
                  >
                    {msg.content}
                  </div>
                </div>
              ))
            )}
            {isTyping && (
              <div className="flex items-center gap-1 text-[var(--fg-secondary)]">
                <span className="animate-bounce">●</span>
                <span
                  className="animate-bounce"
                  style={{ animationDelay: '0.1s' }}
                >
                  ●
                </span>
                <span
                  className="animate-bounce"
                  style={{ animationDelay: '0.2s' }}
                >
                  ●
                </span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <QuickActions
            onRecommendClick={handleRecommend}
            onSearchClick={undefined}
            onMyTasksClick={handleMyTasks}
          />

          {/* Input */}
          <div className="flex gap-2 p-4 border-t border-[var(--border)]">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="输入消息..."
              className="flex-1 px-3 py-2 border border-[var(--border)] bg-transparent text-sm focus:outline-none focus:border-[var(--border-active)]"
              aria-label="消息输入框"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="btn-retro px-4 text-sm disabled:opacity-50"
              aria-label="发送消息"
            >
              发送
            </button>
          </div>
        </>
      )}
    </div>
  );
});
