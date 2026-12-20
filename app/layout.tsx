import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "营销看板",
  description: "Next.js + ECharts 营销看板（虚构模拟数据）",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
