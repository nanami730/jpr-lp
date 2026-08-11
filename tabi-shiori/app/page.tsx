import Header from "@/components/Header";
import QuickNav from "@/components/QuickNav";
import Section from "@/components/Section";
import LinkButton from "@/components/LinkButton";
import ScheduleDay from "@/components/ScheduleDay";
import Checklist from "@/components/Checklist";
import {
  contacts,
  hotel,
  memberNote,
  packingEssentials,
  packingNiceToHave,
  rooms,
  schedule,
  trip,
} from "@/data/trip";

/** 白カードの中で使う「項目名：内容」の1行 */
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-[#f0e7ee] py-3 last:border-b-0 last:pb-0 first:pt-0">
      <dt className="text-[14px] font-bold text-[#8a7d87]">{label}</dt>
      <dd className="text-[17px] font-bold leading-relaxed text-[#1f2430]">
        {value}
      </dd>
    </div>
  );
}

export default function Page() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-[560px] pb-16">
      <Header />

      <div className="space-y-8 px-5 pt-6">
        <QuickNav />

        {/* 1. 基本情報 */}
        <Section
          id="basic"
          step="1"
          title="基本情報"
          lead="日程と参加メンバーのご案内です。"
        >
          <dl>
            <InfoRow label="日程" value={trip.dateRange} />
            <InfoRow label="宿泊" value={trip.nights} />
            <InfoRow label="参加人数" value={`${trip.memberCount}（${memberNote}）`} />
          </dl>

          <h3 className="mb-3 mt-6 text-[17px] font-bold text-[#1f2430]">
            部屋割り
          </h3>
          <ul className="space-y-2.5">
            {rooms.map((room) => (
              <li
                key={room.name}
                className="rounded-2xl bg-[#faf3f7] p-4 ring-1 ring-[#e1306c]/10"
              >
                <p className="text-[16px] font-bold text-[#c02458]">
                  {room.name}
                </p>
                <p className="mt-1 text-[16px] leading-relaxed text-[#1f2430]">
                  {room.members}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[14px] text-[#8a7d87]">
            ※ 部屋割りは変更になる場合があります。
          </p>
        </Section>

        {/* 2. 宿泊先情報 */}
        <Section
          id="hotel"
          step="2"
          title="宿泊先"
          lead="2泊とも同じホテルに泊まります。"
        >
          <p className="text-[22px] font-bold leading-snug text-[#1f2430]">
            {hotel.name}
          </p>

          <dl className="mt-4">
            <InfoRow label="お部屋" value={hotel.roomType} />
            <InfoRow
              label="チェックイン / アウト"
              value={`${hotel.checkIn} / ${hotel.checkOut}`}
            />
            <InfoRow label="住所" value={hotel.address} />
            <InfoRow label="電話番号" value={hotel.tel} />
            <InfoRow label="ご予約" value={hotel.reservationName} />
          </dl>

          <div className="mt-5 space-y-2.5">
            {hotel.links.map((link, i) => (
              <LinkButton key={i} {...link} />
            ))}
            <LinkButton
              label={`ホテルに電話する（${hotel.tel}）`}
              href={`tel:${hotel.tel.replace(/[^0-9+]/g, "")}`}
              kind="tel"
            />
          </div>
        </Section>

        {/* 3. タイムスケジュール */}
        <Section
          id="schedule"
          step="3"
          title="タイムスケジュール"
          lead="行き先の名前をタップすると地図やお店のページが開きます。時間は目安です。"
        >
          <div className="space-y-8">
            {schedule.map((day) => (
              <ScheduleDay key={day.label} day={day} />
            ))}
          </div>
        </Section>

        {/* 4. 持ち物リスト */}
        <Section
          id="packing"
          step="4"
          title="持ち物リスト"
          lead="荷造りのときにお使いください。チェックはこの端末に保存されます。"
        >
          <h3 className="mb-3 flex items-center gap-2 text-[18px] font-bold text-[#c02458]">
            <span aria-hidden>✅</span>忘れずに（必須）
          </h3>
          <Checklist
            storageKey="shiori-packing-essentials"
            items={packingEssentials}
            tone="pink"
          />

          <div className="my-6 h-px bg-[#f0e7ee]" />

          <h3 className="mb-3 flex items-center gap-2 text-[18px] font-bold text-[#d1701f]">
            <span aria-hidden>💡</span>あると便利
          </h3>
          <Checklist
            storageKey="shiori-packing-nice"
            items={packingNiceToHave}
            tone="orange"
          />
        </Section>

        {/* 5. 緊急連絡先 */}
        <Section
          id="contact"
          step="5"
          title="緊急連絡先"
          lead="はぐれてしまったとき、遅れそうなときは遠慮なくお電話ください。"
        >
          <ul className="space-y-4">
            {contacts.map((contact, i) => (
              <li
                key={i}
                className="rounded-2xl bg-[#faf3f7] p-4 ring-1 ring-[#e1306c]/10"
              >
                <p className="text-[14px] font-bold text-[#8a7d87]">
                  {contact.role}
                </p>
                <p className="text-[19px] font-bold text-[#1f2430]">
                  {contact.name}
                </p>
                <p className="mb-3 mt-0.5 text-[15px] text-[#4a5160]">
                  {contact.note}
                </p>
                <LinkButton
                  label={`${contact.tel} に電話する`}
                  href={`tel:${contact.tel.replace(/[^0-9+]/g, "")}`}
                  kind="tel"
                />
              </li>
            ))}
          </ul>

          <p className="mt-5 rounded-2xl bg-[#fff6e8] p-4 text-[15px] leading-relaxed text-[#7a5a1e] ring-1 ring-[#fcaf45]/40">
            <span className="font-bold">救急・警察</span>
            <br />
            けが・急病は <span className="font-bold">119</span>、事故・トラブルは{" "}
            <span className="font-bold">110</span> へおかけください。
          </p>
        </Section>

        <footer className="pt-4 text-center">
          <p className="text-[15px] font-bold text-[#4a5160]">
            楽しい3日間になりますように 🌈
          </p>
          <p className="mt-1 text-[13px] text-[#8a7d87]">
            {trip.dateRange} ／ {trip.memberCount}
          </p>
        </footer>
      </div>
    </main>
  );
}
