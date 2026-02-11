'use client';

export function AIAssistantPlaceholder() {
  // Pixel-art avatar - SVG 8-bit robot face
  const pixelAvatar = (
    <div
      className="w-12 h-12 relative"
      style={{
        imageRendering: 'pixelated',
      }}
    >
      <svg viewBox="0 0 12 12" className="w-full h-full" aria-hidden="true">
        {/* Pixel-art robot face */}
        <rect x="2" y="2" width="8" height="8" fill="#FF6B35" />
        <rect x="3" y="3" width="2" height="2" fill="#1A1A1A" />
        <rect x="7" y="3" width="2" height="2" fill="#1A1A1A" />
        <rect x="4" y="6" width="4" height="1" fill="#1A1A1A" />
        <rect x="2" y="8" width="2" height="2" fill="#FF6B35" />
        <rect x="8" y="8" width="2" height="2" fill="#FF6B35" />
        {/* Antenna */}
        <rect x="5" y="0" width="2" height="2" fill="#FF6B35" />
        <rect x="5" y="0" width="2" height="1" fill="#2D2D2D" />
      </svg>
    </div>
  );

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        className="flex items-center gap-3 px-4 py-3 card-retro transition-standard"
        style={{
          cursor: 'not-allowed',
          opacity: 0.8,
        }}
        title="AI 助手（即将上线）"
        aria-label="AI 助手即将上线"
        disabled
      >
        {pixelAvatar}
        <div className="text-left">
          <div className="text-sm font-mono-pixel text-[#FF6B35]">AI 随从</div>
          <div className="text-xs text-[#999]">即将上线</div>
        </div>
      </button>
    </div>
  );
}
