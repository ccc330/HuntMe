'use client';

import { ReactNode } from 'react';

interface InfiniteScrollProps {
  children: ReactNode;
  hasMore: boolean;
  isLoading: boolean;
  error?: string | null;
  observerTarget: React.RefObject<HTMLDivElement | null>;
  loadingComponent?: ReactNode;
  errorComponent?: ReactNode;
  endMessage?: ReactNode;
}

export function InfiniteScroll({
  children,
  hasMore,
  isLoading,
  error,
  observerTarget,
  loadingComponent,
  errorComponent,
  endMessage,
}: InfiniteScrollProps) {
  return (
    <div>
      {/* Task grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {children}
      </div>

      {/* Loading/Error/End state */}
      <div
        ref={observerTarget}
        className="py-8 text-center"
        role="status"
        aria-live="polite"
      >
        {error && (
          errorComponent || (
            <div className="text-[var(--brand-primary)]" role="alert">
              {error}
            </div>
          )
        )}

        {isLoading && (
          loadingComponent || (
            <div className="flex items-center justify-center gap-2 text-[var(--fg-tertiary)]" aria-label="加载中">
              <div className="loading-spinner" />
              <span>加载中...</span>
            </div>
          )
        )}

        {!hasMore && !isLoading && !error && endMessage && (
          <div className="text-[var(--text-secondary)]" aria-label="已加载全部内容">
            {endMessage}
          </div>
        )}
      </div>
    </div>
  );
}
