import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HuntMe - 骑士与随从",
  description: "基于 SecondMe 的 A2A 协作平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
