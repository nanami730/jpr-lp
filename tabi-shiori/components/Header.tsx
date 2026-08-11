import { trip } from "@/data/trip";
import Countdown from "./Countdown";

/** ページ最上部の Instagram 風グラデーションヘッダー */
export default function Header() {
  return (
    <header className="relative overflow-hidden rounded-b-[36px] bg-gradient-to-br from-[#833ab4] via-[#e1306c] via-60% to-[#fcaf45] px-6 pb-10 pt-12 text-white shadow-xl">
      {/* 光のにじみ（装飾） */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-12 h-56 w-56 rounded-full bg-[#fcaf45]/40 blur-3xl"
      />

      <div className="relative">
        <p className="text-[13px] font-bold tracking-[0.28em] text-white/90">
          TRAVEL GUIDE
        </p>

        <h1 className="mt-2 text-[34px] font-bold leading-tight drop-shadow-sm">
          {trip.title}
        </h1>

        <p className="mt-2 text-[15px] font-medium text-white/95">
          {trip.subtitle}
        </p>

        {/* 日程・人数（半透明ではなく濃いめの下地で文字を確実に読ませる） */}
        <div className="mt-6 space-y-2">
          <div className="flex items-center gap-2 rounded-2xl bg-black/25 px-4 py-3 backdrop-blur-sm">
            <span className="text-[18px]" aria-hidden>
              📅
            </span>
            <span className="text-[16px] font-bold">{trip.dateRange}</span>
          </div>
          <div className="flex gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-2xl bg-black/25 px-4 py-3 backdrop-blur-sm">
              <span className="text-[18px]" aria-hidden>
                🏨
              </span>
              <span className="text-[16px] font-bold">{trip.nights}</span>
            </div>
            <div className="flex flex-1 items-center gap-2 rounded-2xl bg-black/25 px-4 py-3 backdrop-blur-sm">
              <span className="text-[18px]" aria-hidden>
                👨‍👩‍👧‍👦
              </span>
              <span className="text-[16px] font-bold">{trip.memberCount}</span>
            </div>
          </div>
        </div>

        <Countdown startDate={trip.startDate} />
      </div>
    </header>
  );
}
