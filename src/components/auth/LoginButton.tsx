'use client';

export default function LoginButton() {
  const handleLogin = () => {
    // 使用 window.location.href 跳转到 OAuth 登录
    window.location.href = '/api/auth/login';
  };

  return (
    <button
      onClick={handleLogin}
      className="btn-retro px-8 py-3 text-lg"
    >
      开始冒险
    </button>
  );
}
