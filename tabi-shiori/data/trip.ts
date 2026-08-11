/**
 * ============================================================
 *  旅行のしおり ― 内容はこのファイルだけ書き換えればOKです
 * ============================================================
 *  ・お店の名前やURLは "" の中を書き換えてください
 *  ・使わない項目は空文字 "" にすると、ボタンが自動で非表示になります
 *  ・行を増やしたいときは { ... }, をコピーして貼り付けてください
 */

/** リンクボタン1個分の情報 */
export type LinkItem = {
  /** ボタンに表示する文字 */
  label: string;
  /** リンク先URL（空にするとボタンは表示されません） */
  href: string;
  /** ボタンの種類：map = Googleマップ / web = Webサイト / tel = 電話 */
  kind: "map" | "web" | "tel";
};

/** スケジュール1件分の情報 */
export type ScheduleItem = {
  /** 時刻（例: "09:00"／未定なら "終日" など自由に） */
  time: string;
  /** 予定のタイトル（例: "集合"） */
  title: string;
  /** 場所・お店の名前 */
  place: string;
  /** 補足メモ（服装、予約名、注意点など） */
  note: string;
  /** この予定に付けるリンクボタン */
  links: LinkItem[];
};

/** 1日分のスケジュール */
export type ScheduleDay = {
  /** 見出し（例: "1日目"） */
  label: string;
  /** 日付（例: "8月23日（日）"） */
  date: string;
  /** その日のひとこと */
  summary: string;
  items: ScheduleItem[];
};

/* ------------------------------------------------------------
 * 1. 基本情報
 * ---------------------------------------------------------- */

export const trip = {
  title: "家族旅行のしおり",
  subtitle: "2泊3日 みんなでいい思い出をつくろう",
  dateRange: "2026年8月23日（日） 〜 8月25日（火）",
  nights: "2泊3日",
  memberCount: "12名",
  /** カウントダウンの基準日（YYYY-MM-DD形式で書いてください） */
  startDate: "2026-08-23",
};

/** 部屋割り（※プレースホルダー。決まったら書き換えてください） */
export const rooms = [
  {
    name: "◯◯号室（和室）",
    members: "お父さん・お母さん・◯◯ さん・◯◯ さん",
  },
  {
    name: "◯◯号室（洋室ツイン）",
    members: "◯◯ さん・◯◯ さん・◯◯ さん・◯◯ さん",
  },
  {
    name: "◯◯号室（洋室ツイン）",
    members: "◯◯ さん・◯◯ さん・◯◯ さん・◯◯ さん",
  },
];

/** 参加者メモ（人数の内訳など） */
export const memberNote = "大人 ◯名 ／ 子ども ◯名（合計12名）";

/* ------------------------------------------------------------
 * 2. 宿泊先情報
 * ---------------------------------------------------------- */

export const hotel = {
  name: "◯◯◯◯ホテル（仮）",
  roomType: "和室 1室 ／ 洋室 2室（予定）",
  checkIn: "15:00",
  checkOut: "10:00",
  address: "〒000-0000 ◯◯県◯◯市◯◯町1-2-3",
  tel: "000-000-0000",
  reservationName: "◯◯（幹事名）名義で予約済み",
  links: [
    {
      label: "Googleマップで見る",
      href: "https://www.google.com/maps/search/?api=1&query=%E3%83%9B%E3%83%86%E3%83%AB",
      kind: "map",
    },
    {
      label: "ホテル公式サイト",
      href: "https://example.com",
      kind: "web",
    },
  ] as LinkItem[],
};

/* ------------------------------------------------------------
 * 3. タイムスケジュール
 * ---------------------------------------------------------- */

export const schedule: ScheduleDay[] = [
  {
    label: "1日目",
    date: "8月23日（日）",
    summary: "移動 → ランチ → チェックイン → 夕食",
    items: [
      {
        time: "09:00",
        title: "集合",
        place: "◯◯駅 中央改札前（仮）",
        note: "時間に余裕をもってお越しください。遅れそうな場合は幹事までご連絡を。",
        links: [
          {
            label: "Googleマップで見る",
            href: "https://www.google.com/maps/search/?api=1&query=%E9%A7%85",
            kind: "map",
          },
        ],
      },
      {
        time: "12:00",
        title: "昼食（イタリアン）",
        place: "トラットリア ◯◯◯（仮）",
        note: "カジュアルなイタリアンです。12名で予約済み。パスタとピザを取り分ける予定。",
        links: [
          {
            label: "Googleマップで見る",
            href: "https://www.google.com/maps/search/?api=1&query=%E3%82%A4%E3%82%BF%E3%83%AA%E3%82%A2%E3%83%B3",
            kind: "map",
          },
          {
            label: "お店のWebサイト",
            href: "https://example.com",
            kind: "web",
          },
        ],
      },
      {
        time: "15:00",
        title: "ホテル チェックイン",
        place: "◯◯◯◯ホテル（仮）",
        note: "フロントで「◯◯（幹事名）」とお伝えください。お部屋で少しゆっくりできます。",
        links: [
          {
            label: "Googleマップで見る",
            href: "https://www.google.com/maps/search/?api=1&query=%E3%83%9B%E3%83%86%E3%83%AB",
            kind: "map",
          },
          {
            label: "ホテル公式サイト",
            href: "https://example.com",
            kind: "web",
          },
        ],
      },
      {
        time: "18:00",
        title: "夕食（ホテル内レストラン）",
        place: "ホテル内レストラン ◯◯（仮）",
        note: "会場はホテル◯階です。アレルギーのある方は事前に幹事までお知らせください。",
        links: [
          {
            label: "レストランの案内ページ",
            href: "https://example.com",
            kind: "web",
          },
        ],
      },
    ],
  },
  {
    label: "2日目",
    date: "8月24日（月）",
    summary: "終日観光。途中でカフェ休憩をはさみます",
    items: [
      {
        time: "08:00",
        title: "朝食",
        place: "ホテル内 レストラン（仮）",
        note: "ビュッフェ形式の予定です。",
        links: [],
      },
      {
        time: "10:00",
        title: "観光①",
        place: "◯◯◯◯（観光スポット名・仮）",
        note: "移動手段：◯◯（貸切バス／電車 など）。所要時間は約◯時間の予定。",
        links: [
          {
            label: "Googleマップで見る",
            href: "https://www.google.com/maps/search/?api=1&query=%E8%A6%B3%E5%85%89%E5%9C%B0",
            kind: "map",
          },
          {
            label: "公式サイト",
            href: "https://example.com",
            kind: "web",
          },
        ],
      },
      {
        time: "12:30",
        title: "昼食",
        place: "◯◯◯◯（お店の名前・仮）",
        note: "予約の有無：◯◯。予算の目安：お一人 ◯,◯◯◯円ほど。",
        links: [
          {
            label: "Googleマップで見る",
            href: "https://www.google.com/maps/search/?api=1&query=%E3%83%A9%E3%83%B3%E3%83%81",
            kind: "map",
          },
        ],
      },
      {
        time: "15:00",
        title: "カフェで休憩",
        place: "カフェ ◯◯◯（仮）",
        note: "歩き疲れる時間帯なので、ゆっくり座って休みましょう。",
        links: [
          {
            label: "Googleマップで見る",
            href: "https://www.google.com/maps/search/?api=1&query=%E3%82%AB%E3%83%95%E3%82%A7",
            kind: "map",
          },
          {
            label: "お店のWebサイト",
            href: "https://example.com",
            kind: "web",
          },
        ],
      },
      {
        time: "18:30",
        title: "夕食",
        place: "◯◯◯◯（お店の名前・仮）",
        note: "個室を予約予定。お店からホテルまで徒歩◯分。",
        links: [
          {
            label: "Googleマップで見る",
            href: "https://www.google.com/maps/search/?api=1&query=%E5%A4%95%E9%A3%9F",
            kind: "map",
          },
        ],
      },
    ],
  },
  {
    label: "3日目",
    date: "8月25日（火）",
    summary: "チェックアウト → 観光 → 解散",
    items: [
      {
        time: "08:00",
        title: "朝食",
        place: "ホテル内 レストラン（仮）",
        note: "この後チェックアウトです。お忘れ物のないようご確認ください。",
        links: [],
      },
      {
        time: "10:00",
        title: "チェックアウト",
        place: "◯◯◯◯ホテル（仮）",
        note: "大きな荷物はフロントで預かってもらえる予定です。",
        links: [],
      },
      {
        time: "10:30",
        title: "観光②",
        place: "◯◯◯◯（観光スポット名・仮）",
        note: "最終日なので、無理のないゆったりコースにしています。",
        links: [
          {
            label: "Googleマップで見る",
            href: "https://www.google.com/maps/search/?api=1&query=%E8%A6%B3%E5%85%89%E5%9C%B0",
            kind: "map",
          },
          {
            label: "公式サイト",
            href: "https://example.com",
            kind: "web",
          },
        ],
      },
      {
        time: "12:00",
        title: "昼食 ／ お土産タイム",
        place: "◯◯◯◯（仮）",
        note: "お土産はここでまとめて買うのがおすすめです。",
        links: [
          {
            label: "Googleマップで見る",
            href: "https://www.google.com/maps/search/?api=1&query=%E3%81%8A%E5%9C%9F%E7%94%A3",
            kind: "map",
          },
        ],
      },
      {
        time: "15:00",
        title: "解散",
        place: "◯◯駅（仮）",
        note: "お疲れさまでした！ 気をつけてお帰りください。",
        links: [
          {
            label: "Googleマップで見る",
            href: "https://www.google.com/maps/search/?api=1&query=%E9%A7%85",
            kind: "map",
          },
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------
 * 4. 持ち物リスト
 * ---------------------------------------------------------- */

export const packingEssentials = [
  "健康保険証（コピーでも可）",
  "常備薬・おくすり手帳",
  "現金・クレジットカード",
  "スマートフォンと充電器",
  "着替え（2泊分）",
  "洗面用具・歯ブラシ",
  "眼鏡・コンタクトレンズ用品",
];

export const packingNiceToHave = [
  "モバイルバッテリー",
  "折りたたみ傘・レインコート",
  "羽織りもの（冷房対策）",
  "帽子・日焼け止め",
  "エコバッグ（お土産用）",
  "常温の飲みもの・塩あめ（熱中症対策）",
  "絆創膏・ウェットティッシュ",
  "カメラ",
];

/* ------------------------------------------------------------
 * 5. 緊急連絡先
 * ---------------------------------------------------------- */

export const contacts = [
  {
    role: "幹事",
    name: "◯◯ ◯◯",
    tel: "090-0000-0000",
    note: "困ったことがあれば、まずはこちらへ",
  },
  {
    role: "副幹事",
    name: "◯◯ ◯◯",
    tel: "090-0000-0000",
    note: "幹事につながらないときは",
  },
  {
    role: "宿泊先",
    name: "◯◯◯◯ホテル（仮）",
    tel: "000-000-0000",
    note: "到着が遅れるときはホテルへ",
  },
];
