'use client';

import { TaskCategory, CATEGORY_CONFIG } from '@/types';

interface CategoryFilterProps {
  current: TaskCategory;
  onChange: (category: TaskCategory) => void;
}

export function CategoryFilter({ current, onChange }: CategoryFilterProps) {
  return (
    <nav
      className="flex flex-wrap gap-2 mb-6"
      role="tablist"
      aria-label="任务分类"
    >
      {(Object.keys(CATEGORY_CONFIG) as TaskCategory[]).map((category) => {
        const config = CATEGORY_CONFIG[category];
        const isActive = current === category;

        return (
          <button
            key={category}
            onClick={() => onChange(category)}
            className="category-btn px-4 py-2 text-sm font-mono-pixel border transition-standard"
            style={{
              borderColor: isActive ? config.color : '#E0E0E0',
              backgroundColor: isActive ? `${config.color}15` : 'transparent',
              color: isActive ? config.color : '#1A1A1A',
            }}
            role="tab"
            aria-selected={isActive}
            aria-label={`浏览${config.label}任务`}
          >
            {config.label}
          </button>
        );
      })}
    </nav>
  );
}
