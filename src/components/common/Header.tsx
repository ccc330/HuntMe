'use client';

import { UserInfo, UserInfoProps } from '@/components/auth/UserInfo';
import LoginButton from '@/components/auth/LoginButton';

export interface HeaderProps {
  user?: UserInfoProps | null;
}

export function Header({ user }: HeaderProps) {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--bg-secondary)] sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-mono-pixel text-[var(--brand-primary)]">
              HUNTME
            </h1>
            <p className="text-sm text-[var(--fg-tertiary)]">赏金看板</p>
          </div>
          {user ? (
            <UserInfo nickname={user.nickname} onLogout={user.onLogout} />
          ) : (
            <LoginButton />
          )}
        </div>
      </div>
    </header>
  );
}
