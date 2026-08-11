"use client";

import { useEffect, useState } from "react";

type Props = {
  /** 保存用のキー（リストごとに別の文字列にしてください） */
  storageKey: string;
  items: string[];
  /** チェック済みの色づかい：pink = 必須 / orange = あると便利 */
  tone?: "pink" | "orange";
};

/**
 * タップでチェックできる持ち物リスト。
 * チェック状態はこの端末（ブラウザ）に保存され、次に開いたときも残ります。
 */
export default function Checklist({ storageKey, items, tone = "pink" }: Props) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);

  // 保存済みのチェック状態を読み込む
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) setChecked(JSON.parse(saved) as Record<string, boolean>);
    } catch {
      // 保存領域が使えない環境ではチェックだけ動かす
    }
    setLoaded(true);
  }, [storageKey]);

  // 変更を保存する
  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(checked));
    } catch {
      // 保存できなくても表示は続ける
    }
  }, [checked, loaded, storageKey]);

  const toggle = (item: string) =>
    setChecked((prev) => ({ ...prev, [item]: !prev[item] }));

  const doneColor =
    tone === "orange"
      ? "from-[#f77737] to-[#fcaf45]"
      : "from-[#833ab4] to-[#e1306c]";

  const doneCount = items.filter((item) => checked[item]).length;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-[14px] font-bold text-[#4a5160]">
          タップでチェックできます
        </p>
        <p className="text-[14px] font-bold tabular-nums text-[#c02458]">
          {doneCount} / {items.length}
        </p>
      </div>

      <ul className="space-y-2.5">
        {items.map((item) => {
          const isDone = Boolean(checked[item]);
          return (
            <li key={item}>
              <button
                type="button"
                onClick={() => toggle(item)}
                aria-pressed={isDone}
                className={`flex min-h-[60px] w-full items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition active:scale-[0.99] ${
                  isDone
                    ? "border-transparent bg-[#faf3f7]"
                    : "border-[#eadfe6] bg-white"
                }`}
              >
                <span
                  aria-hidden
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border-2 ${
                    isDone
                      ? `border-transparent bg-gradient-to-br ${doneColor} text-white`
                      : "border-[#d9cdd5] bg-white"
                  }`}
                >
                  {isDone ? (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 12.5 9.5 18 20 6.5" />
                    </svg>
                  ) : null}
                </span>

                <span
                  className={`text-[17px] font-bold leading-snug ${
                    isDone
                      ? "text-[#9aa0ac] line-through decoration-2"
                      : "text-[#1f2430]"
                  }`}
                >
                  {item}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
