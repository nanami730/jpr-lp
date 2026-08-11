import type { ScheduleDay as ScheduleDayType } from "@/data/trip";
import LinkButton from "./LinkButton";

/** 1日分のスケジュール（時刻つきの縦タイムライン） */
export default function ScheduleDay({ day }: { day: ScheduleDayType }) {
  return (
    <div>
      {/* 日付の見出し */}
      <div className="mb-4 rounded-2xl bg-gradient-to-r from-[#833ab4] via-[#e1306c] to-[#f77737] px-4 py-3 text-white shadow-md">
        <div className="flex items-baseline gap-3">
          <span className="text-[15px] font-bold tracking-wider">
            {day.label}
          </span>
          <span className="text-[18px] font-bold">{day.date}</span>
        </div>
        <p className="mt-0.5 text-[14px] text-white/95">{day.summary}</p>
      </div>

      {/* タイムライン */}
      <ol className="relative space-y-4 border-l-[3px] border-dashed border-[#e1306c]/30 pl-5">
        {day.items.map((item, i) => (
          <li key={`${day.label}-${i}`} className="relative">
            {/* 線の上の丸印 */}
            <span
              aria-hidden
              className="absolute -left-[30px] top-4 h-3.5 w-3.5 rounded-full border-[3px] border-white bg-gradient-to-br from-[#833ab4] to-[#e1306c] shadow"
            />

            <div className="rounded-2xl bg-white p-4 shadow-[0_4px_16px_rgba(31,36,48,0.10)] ring-1 ring-black/5">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-[#fdeef4] px-2.5 py-1 text-[16px] font-bold tabular-nums text-[#c02458]">
                  {item.time}
                </span>
                <h4 className="text-[18px] font-bold text-[#1f2430]">
                  {item.title}
                </h4>
              </div>

              {item.place ? (
                <p className="mt-2 flex items-start gap-1.5 text-[16px] font-bold text-[#1f2430]">
                  <span aria-hidden className="mt-0.5 shrink-0">
                    📍
                  </span>
                  <span>{item.place}</span>
                </p>
              ) : null}

              {item.note ? (
                <p className="mt-1.5 text-[15px] leading-relaxed text-[#4a5160]">
                  {item.note}
                </p>
              ) : null}

              {item.links.length > 0 ? (
                <div className="mt-4 space-y-2.5">
                  {item.links.map((link, j) => (
                    <LinkButton key={j} {...link} />
                  ))}
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
