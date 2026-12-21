/**
 * スポット一覧(案B)試作用(docs/specs/20261221-spot-list-b.md)。
 * PlaceMasterArticle に仮の記事を2〜3本登録する(開発用DBだけ。本番マイグレーションなし)。
 * 文章は仮(「仮の文と分かる文でよい」)。清水寺・鶴ヶ城は、既に法務2が確認済みの
 * introText の内容を言い換えただけで、新しい事実は足していない。武田神社の openedAt は
 * 「新しくできた所」の判定ロジックを試すためのダミー値(status は draft のまま。実在の
 * 開業時期ではない)。
 *
 * 実行モード:
 *   （なし）     … 確認モード。登録前の内容を表示するだけ(DBは変更しない)
 *   --commit    … 登録モード(同じplaceMasterIdの記事が既にあればスキップ)
 */
import { prisma } from "../src/lib/prisma";
import { validateArticleSections, validateOpenedAt, validateTitle, validateLeadText, type ArticleSection } from "./lib/spot-article-schema";

const COMMIT = process.argv.includes("--commit");

type Sample = {
  placeMasterId: string;
  placeName: string;
  title: string;
  leadText: string;
  sections: ArticleSection[];
  openedAt?: string;
  status: "draft" | "pending" | "published";
};

const SAMPLES: Sample[] = [
  {
    placeMasterId: "435a3a4a-c6a8-4b09-8996-22c516d6bfc0",
    placeName: "清水寺",
    title: "清水寺の舞台造りと四季の境内",
    leadText: "京都市東山区にある世界遺産の寺院です。釘を使わない伝統工法「舞台造り」の本堂と、四季で表情を変える境内の様子を紹介します。",
    status: "draft",
    sections: [
      {
        heading: "舞台造りの本堂",
        paragraphs: [
          "清水寺の本堂は「清水の舞台」として知られ、崖の上に釘を使わない伝統的な木組みの工法(懸造り)で建てられています。",
        ],
        sources: [
          { url: "https://www.kiyomizudera.or.jp/", seenAt: "2026-12-21", siteName: "音羽山清水寺(公式サイト)" },
        ],
      },
      {
        heading: "四季で変わる境内の景色",
        paragraphs: [
          "境内は四季を通じて景観が変わり、紅葉や桜の時期には多くの参拝者が訪れます。",
        ],
        sources: [
          { url: "https://www.kiyomizudera.or.jp/", seenAt: "2026-12-21", siteName: "音羽山清水寺(公式サイト)" },
        ],
      },
    ],
  },
  {
    placeMasterId: "1c71e26a-5d91-4b64-8501-365a26ca19a5",
    placeName: "鶴ヶ城",
    title: "鶴ヶ城(若松城)、戊辰戦争の舞台となった城跡",
    leadText: "会津若松市にある城跡の公園です。幕末の戊辰戦争の舞台となり、現在の天守は資料館として会津の歴史を伝えています。",
    status: "draft",
    sections: [
      {
        heading: "戊辰戦争と再建された天守",
        paragraphs: [
          "鶴ヶ城(若松城)は幕末の戊辰戦争の舞台となった城で、現在の天守は1965年に再建されたものです。",
          "天守の内部は資料館になっており、会津の歴史を学ぶことができます。",
        ],
        sources: [
          { url: "https://www.tsurugajo.com/", seenAt: "2026-12-21", siteName: "鶴ヶ城公園(公式サイト)" },
          { url: "https://ja.wikipedia.org/wiki/%E8%8B%A5%E6%9D%BE%E5%9F%8E", seenAt: "2026-12-21", siteName: "Wikipedia「若松城」" },
        ],
      },
      {
        heading: "例年の桜",
        paragraphs: [
          "例年4月には、天守とあわせて桜の景色を楽しむことができます。",
        ],
        sources: [
          { url: "https://www.tsurugajo.com/", seenAt: "2026-12-21", siteName: "鶴ヶ城公園(公式サイト)" },
        ],
      },
    ],
  },
  {
    placeMasterId: "45350869-55b6-4118-97c3-27241b15ed55",
    placeName: "武田神社(試作用。openedAtはテスト値であり事実ではない)",
    title: "武田神社と「新しくできた所」表示のテスト記事",
    leadText: "この記事は、スポット一覧(案B)試作で「新しくできた所」の絞り込み・バッジ表示を確かめるための仮データです(status: draft)。",
    status: "draft",
    openedAt: "2026-04",
    sections: [
      {
        heading: "試作用の仮の見出し",
        paragraphs: [
          "この本文はレイアウト確認用の仮の文です。openedAtを今年の4月に設定し、開業1年以内のバッジ・絞り込みが正しく働くかを試します。",
        ],
        sources: [
          { url: "https://www.pref.yamanashi.jp/", seenAt: "2026-12-21", siteName: "山梨県(試作用の仮出典)" },
        ],
      },
    ],
  },
];

async function main() {
  console.log(COMMIT ? "登録モードで実行します" : "確認モードで実行します（DBには書き込みません）");

  for (const s of SAMPLES) {
    const title = validateTitle(s.title);
    const leadText = validateLeadText(s.leadText);
    const sections = validateArticleSections(s.sections);
    const openedAt = validateOpenedAt(s.openedAt ?? null);

    const place = await prisma.placeMaster.findUnique({
      where: { id: s.placeMasterId },
      select: { id: true, name: true, isMemorial: true },
    });
    if (!place) throw new Error(`placeMasterが見つかりません: ${s.placeMasterId} (${s.placeName})`);
    // 本番に出す前の条件(セキュリティ2026-12-21 d.): 記事の登録スクリプトは、書き込む前に
    // 慰霊の場所でないことを確かめる(慰霊の場所は記事・一覧のどちらにも出さない決まり)
    if (place.isMemorial) throw new Error(`慰霊の場所には記事を登録できません: ${s.placeMasterId} (${place.name})`);

    const existing = await prisma.placeMasterArticle.findUnique({ where: { placeMasterId: s.placeMasterId } });
    if (existing) {
      console.log(`[スキップ] ${place.name}: 既に記事があります(id=${existing.id})`);
      continue;
    }

    console.log(`[確認OK] ${place.name}: title="${title}" sections=${sections.length} openedAt=${openedAt ?? "なし"}`);

    if (!COMMIT) continue;

    const created = await prisma.placeMasterArticle.create({
      data: {
        placeMasterId: s.placeMasterId,
        title,
        leadText,
        sections,
        openedAt,
        status: s.status,
      },
    });
    console.log(`[登録] ${place.name}: id=${created.id}`);
  }

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
  }
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
