'use client';

import { useState, useEffect } from 'react';
import { TaskCategory, TaskListResponse, CATEGORY_CONFIG } from '@/types';
import { CategoryFilter } from './CategoryFilter';
import { TaskCard } from './TaskCard';
import { InfiniteScroll } from './InfiniteScroll';
import { AIAssistantPlaceholder } from './AIAssistantPlaceholder';
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll';
import LoginButton from '@/components/auth/LoginButton';

export function TaskBoard() {
  const [category, setCategory] = useState<TaskCategory>('all');
  const [initialData, setInitialData] = useState<TaskListResponse>({
    items: [],
    hasMore: true,
  });

  // Fetch initial data
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const response = await fetch(`/api/board/public?category=${category}`);
        const result = await response.json();
        if (result.code === 0) {
          setInitialData(result.data);
        }
      } catch (error) {
        console.error('Failed to fetch initial data:', error);
      }
    };
    fetchInitialData();
  }, [category]);

  // Use infinite scroll hook
  const {
    items,
    hasMore,
    isLoading,
    error,
    observerTarget,
  } = useInfiniteScroll({
    category,
    initialData,
  });

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Header */}
      <header className="border-b border-[var(--border)] bg-[var(--bg-secondary)] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-mono-pixel text-[var(--brand-primary)]">
                HUNTME
              </h1>
              <p className="text-sm text-[var(--fg-tertiary)]">任务看板</p>
            </div>
            {/* Login button */}
            <LoginButton />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Category filter */}
        <CategoryFilter current={category} onChange={setCategory} />

        {/* Task stats */}
        <div className="mb-6 flex items-center gap-4 text-sm text-[var(--text-secondary)]" role="status" aria-live="polite">
          <span>共 {items.length} 个任务</span>
          {category !== 'all' && (
            <span>· {CATEGORY_CONFIG[category].label} 分类</span>
          )}
        </div>

        {/* Task list */}
        {items.length === 0 && !isLoading ? (
          <div className="text-center py-16" role="status">
            <p className="text-[var(--text-secondary)]">暂无任务</p>
          </div>
        ) : (
          <InfiniteScroll
            hasMore={hasMore}
            isLoading={isLoading}
            error={error}
            observerTarget={observerTarget}
            endMessage={items.length > 0 ? '没有更多任务了' : undefined}
            loadingComponent={
              <div className="flex items-center justify-center gap-2">
                <div className="loading-spinner" />
                <span>加载中...</span>
              </div>
            }
          >
            {items.map((demand) => (
              <TaskCard key={demand.id} demand={demand} />
            ))}
          </InfiniteScroll>
        )}
      </main>

      {/* AI assistant placeholder */}
      <AIAssistantPlaceholder />
    </div>
  );
}
