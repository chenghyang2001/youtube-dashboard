import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YouTube Dashboard - 訂閱頻道最新影片",
  description: "查看 YouTube 訂閱頻道的最新影片",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body className="bg-gray-50 text-gray-900 antialiased">{children}</body>
    </html>
  );
}
