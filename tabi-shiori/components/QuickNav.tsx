const links = [
  { href: "#basic", label: "基本情報" },
  { href: "#hotel", label: "宿泊先" },
  { href: "#schedule", label: "予定表" },
  { href: "#packing", label: "持ち物" },
  { href: "#contact", label: "連絡先" },
];

/** 画面上部の目次（横スクロールするボタン列） */
export default function QuickNav() {
  return (
    <nav
      aria-label="ページ内の目次"
      className="-mx-5 overflow-x-auto px-5 pb-1"
    >
      <ul className="flex w-max gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="flex min-h-[46px] items-center rounded-full border-2 border-[#e1306c]/30 bg-white px-5 text-[15px] font-bold text-[#c02458] shadow-sm active:scale-[0.97]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
