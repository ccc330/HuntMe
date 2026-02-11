'use client';

import { cn } from '@/lib/utils';

interface AgentAvatarProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showAnimation?: boolean;
}

/**
 * 像素风 AI 助手头像组件
 * 使用 SVG 绘制 8-bit 风格机器人脸
 */
export function AgentAvatar({
  size = 'md',
  className,
  showAnimation = false,
}: AgentAvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const animationClass = showAnimation ? 'animate-bounce-gentle' : '';

  return (
    <div
      className={cn(
        'relative',
        sizeClasses[size],
        animationClass,
        className
      )}
      style={{
        imageRendering: 'pixelated',
      }}
    >
      <svg viewBox="0 0 12 12" className="w-full h-full" aria-hidden="true">
        {/* Pixel-art robot face */}
        {/* Main face - orange */}
        <rect x="2" y="2" width="8" height="8" fill="#F29422" />

        {/* Eyes - dark */}
        <rect x="3" y="3" width="2" height="2" fill="#260404" />
        <rect x="7" y="3" width="2" height="2" fill="#260404" />

        {/* Mouth - dark line */}
        <rect x="4" y="6" width="4" height="1" fill="#260404" />

        {/* Cheeks - orange */}
        <rect x="2" y="8" width="2" height="2" fill="#F29422" />
        <rect x="8" y="8" width="2" height="2" fill="#F29422" />

        {/* Antenna - orange with dark tip */}
        <rect x="5" y="0" width="2" height="2" fill="#F29422" />
        <rect x="5" y="0" width="2" height="1" fill="#260404" />
      </svg>
    </div>
  );
}
