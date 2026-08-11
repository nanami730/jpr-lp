"use client";

import { useEffect, useState } from "react";

/**
 * 出発までの残り日数。
 * サーバーとブラウザで日付がズレて表示崩れが起きないよう、
 * 画面を開いたあと（useEffect のなか）で計算します。
 */
export default function Countdown({ startDate }: { startDate: string }) {
  const [text, setText] = useState<string | null>(null);

  useEffect(() => {
    const start = new Date(`${startDate}T00:00:00`);
    if (Number.isNaN(start.getTime())) return;

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.round(
      (start.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (diffDays > 0) setText(`出発まで あと ${diffDays} 日`);
    else if (diffDays === 0) setText("いよいよ出発の日です！");
    else if (diffDays >= -2) setText("旅行中です。楽しんでいきましょう！");
    else setText("おつかれさまでした！");
  }, [startDate]);

  // 計算前は高さだけ確保しておき、表示が飛び跳ねないようにする
  if (!text) return <div className="mt-4 h-[52px]" aria-hidden />;

  return (
    <p className="mt-4 flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-[17px] font-bold text-[#c02458] shadow-md">
      <span aria-hidden>✈️</span>
      {text}
    </p>
  );
}
