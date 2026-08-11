import type { Metadata, Viewport } from "next";
import { trip } from "@/data/trip";
import "./globals.css";

export const metadata: Metadata = {
  title: `${trip.title} | ${trip.dateRange}`,
  description: `${trip.dateRange}（${trip.nights}・${trip.memberCount}）の旅行のしおりです。スケジュール・宿泊先・持ち物・緊急連絡先をまとめています。`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // シニアの方が文字を拡大できるよう、ズームは禁止しない
  maximumScale: 5,
  themeColor: "#e1306c",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body className="app-bg antialiased">{children}</body>
    </html>
  );
}
