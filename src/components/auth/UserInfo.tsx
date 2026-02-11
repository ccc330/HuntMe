'use client';

export interface UserInfoProps {
  nickname: string;
  onLogout: () => void;
}

export function UserInfo({ nickname, onLogout }: UserInfoProps) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-[var(--fg-primary)]">{nickname}</span>
      <button
        onClick={onLogout}
        className="btn-retro text-sm"
      >
        登出
      </button>
    </div>
  );
}
