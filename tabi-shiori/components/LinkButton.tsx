import type { LinkItem } from "@/data/trip";

/** ボタン左側のアイコン（外部ライブラリを使わず SVG で描画） */
function Icon({ kind }: { kind: LinkItem["kind"] }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (kind === "map") {
    return (
      <svg {...common}>
        <path d="M12 21s7-6.4 7-11a7 7 0 1 0-14 0c0 4.6 7 11 7 11Z" />
        <circle cx="12" cy="10" r="2.6" />
      </svg>
    );
  }

  if (kind === "tel") {
    return (
      <svg {...common}>
        <path d="M6.6 3h3l1.6 4-2 1.4a12 12 0 0 0 5.4 5.4l1.4-2 4 1.6v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.6 5.2 2 2 0 0 1 6.6 3Z" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3.5 12h17M12 3a15 15 0 0 1 0 18a15 15 0 0 1 0-18Z" />
    </svg>
  );
}

/**
 * 指でタップしやすい大きめのリンクボタン。
 * kind が "map" のときはグラデーション、それ以外は白地＋色枠で表示します。
 */
export default function LinkButton({ label, href, kind }: LinkItem) {
  // URL が空のときはボタンを出さない（データ側で未入力の項目を隠すため）
  if (!href) return null;

  const isTel = kind === "tel";
  const isPrimary = kind === "map";

  const base =
    "flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl px-5 text-[16px] font-bold transition active:scale-[0.98]";

  const style = isPrimary
    ? "bg-gradient-to-r from-[#833ab4] via-[#e1306c] to-[#f77737] text-white shadow-lg shadow-pink-500/25"
    : "border-2 border-[#e1306c]/40 bg-white text-[#c02458] shadow-sm";

  return (
    <a
      href={href}
      target={isTel ? undefined : "_blank"}
      rel={isTel ? undefined : "noopener noreferrer"}
      className={`${base} ${style}`}
    >
      <Icon kind={kind} />
      <span>{label}</span>
    </a>
  );
}
