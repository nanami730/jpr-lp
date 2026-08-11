import type { ReactNode } from "react";

type Props = {
  /** セクション番号（丸バッジに表示） */
  step: string;
  title: string;
  /** 見出しの下に出る補足文 */
  lead?: string;
  /** ページ内リンク用の id */
  id?: string;
  children: ReactNode;
};

/**
 * 白背景カードのセクション。
 * グラデーション背景の上でも本文が読みやすいよう、中身は必ず白地に置きます。
 */
export default function Section({ step, title, lead, id, children }: Props) {
  return (
    <section id={id} className="scroll-mt-4">
      <div className="mb-3 flex items-center gap-3 px-1">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#833ab4] via-[#e1306c] to-[#fcaf45] text-[15px] font-bold text-white shadow-md">
          {step}
        </span>
        <h2 className="text-[21px] font-bold tracking-tight text-[#1f2430]">
          {title}
        </h2>
      </div>

      <div className="rounded-3xl bg-white p-5 shadow-[0_8px_30px_rgba(131,58,180,0.12)] ring-1 ring-black/5">
        {lead ? (
          <p className="mb-4 text-[15px] leading-relaxed text-[#4a5160]">
            {lead}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}
