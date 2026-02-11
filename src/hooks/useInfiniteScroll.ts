'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { TaskListResponse, TaskCategory } from '@/types';

interface UseInfiniteScrollOptions {
  category: TaskCategory;
  initialData?: TaskListResponse;
}

export function useInfiniteScroll({
  category,
  initialData,
}: UseInfiniteScrollOptions) {
  const [data, setData] = useState<TaskListResponse>(
    initialData || { items: [], hasMore: true }
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const observerTarget = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(async () => {
    if (isLoading || !data.hasMore) return;

    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        category,
        ...(data.nextCursor && { cursor: data.nextCursor }),
      });

      const response = await fetch(`/api/board/public?${params}`);
      const result = await response.json();

      if (result.code === 0) {
        setData((prev) => ({
          items: [...prev.items, ...result.data.items],
          hasMore: result.data.hasMore,
          nextCursor: result.data.nextCursor,
        }));
      } else {
        setError(result.error || '加载失败');
      }
    } catch (err) {
      setError('网络错误，请重试');
    } finally {
      setIsLoading(false);
    }
  }, [category, data.hasMore, data.nextCursor, isLoading]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1, rootMargin: '100px' }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [loadMore]);

  return {
    items: data.items,
    hasMore: data.hasMore,
    isLoading,
    error,
    loadMore,
    observerTarget,
  };
}
