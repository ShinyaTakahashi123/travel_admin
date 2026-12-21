/**
 * スポット一覧(案B)試作用(docs/specs/20261221-spot-list-b.md)。
 * 法務・法務2・内容確認1の確認が終わった見本2本(docs/content/spot-articles/の
 * 京都府-清水寺.md・静岡県-夢の吊橋.md、origin/main 32bd3f63時点)の内容を
 * PlaceMasterArticleに登録する(企画運営2026-12-21依頼)。
 *
 * create-spot-article-sample.ts(仮の文のみの試作用)とは別。こちらが本番に出す
 * 候補(status: draftのまま。公開するかはユーザーに確認してから、
 * publish-spot-article.tsで公開する。管理者の画面は作らない。セキュリティ
 * 2026-12-22指摘2)。
 *
 * mdファイルの中身をそのまま自動変換するのではなく、md本文を1行ずつ読んで手で
 * 書き写した(段落・出典URL・出典の名前が一致するよう突き合わせ済み)。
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
  status: "draft" | "pending" | "published";
};

const SEEN_AT = "2026-12-21";

const SAMPLES: Sample[] = [
  {
    placeMasterId: "435a3a4a-c6a8-4b09-8996-22c516d6bfc0",
    placeName: "清水寺",
    title: "釘を使わない舞台と音羽の滝の謂れ",
    leadText:
      "音羽山清水寺は、京都市東山区にある、崖の上に建つお寺です。本堂から張り出した「清水の舞台」は、木材をつなぐ部分に釘を1本も使わない造りで支えられています。本尊は十一面千手観世音菩薩で、音羽の滝の清らかな水が、お寺の名前の由来になったと伝わります。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "音羽山清水寺は、京都市東山区にある寺院で、崖の上に張り出すように建てられた「清水の舞台」で知られています。本堂をはじめ、今の伽藍の多くは1633年に再建されたと伝わります。1994年には、ユネスコの世界文化遺産「古都京都の文化財」のひとつとして登録されました。",
        ],
        sources: [{ url: "https://www.kiyomizudera.or.jp/history.php", seenAt: SEEN_AT, siteName: "音羽山 清水寺" }],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "寺に伝わる『清水寺縁起』によると、奈良で修行していた僧・賢心は、夢で告げを受けて音羽山を訪れ、そこで清らかな湧き水(のちの音羽の滝)を見つけたのが始まりとされます。その後、鹿狩りに来ていた坂上田村麻呂が賢心と出会い、堂を建てることになりました。寺の名前は、音羽の滝の水の清らかさにちなんで名づけられたと伝わります。本尊は十一面千手観世音菩薩です。",
        ],
        sources: [{ url: "https://www.kiyomizudera.or.jp/history.php", seenAt: SEEN_AT, siteName: "音羽山 清水寺" }],
      },
      {
        heading: "見どころ",
        paragraphs: [
          "清水の舞台は、崖の上に建つ本堂から張り出した造りで、「懸造り」という日本古来の工法で支えられています。木材どうしをつなぐ継ぎ手には、釘が1本も使われていません。舞台の高さは約13メートルで、ビル4階ほどの高さに相当します。境内には、舞台のほかにも、応仁の乱で焼け、その後再建された仁王門や、高さ約30メートルの三重塔など、多くの堂塔があります。「音羽の滝」は、清水寺の名前のもとになった滝で、3本に分かれて落ちる水を柄杓でくみ、心身を清めて願いごとの成就を祈る習わしがあります。",
        ],
        sources: [
          { url: "https://www.kiyomizudera.or.jp/history.php", seenAt: SEEN_AT, siteName: "音羽山 清水寺" },
          { url: "https://www.kiyomizudera.or.jp/map.php", seenAt: SEEN_AT, siteName: "音羽山 清水寺" },
        ],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: [
          "境内は13万平方メートルあり、30以上の堂塔が立ち並ぶ広い場所です。歩きやすい靴で訪れましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。",
        ],
        sources: [{ url: "https://www.kiyomizudera.or.jp/map.php", seenAt: SEEN_AT, siteName: "音羽山 清水寺" }],
      },
    ],
  },
  {
    placeMasterId: "3e30e7bb-b454-4657-94fa-62d17a89d148",
    placeName: "夢の吊橋",
    title: "寸又峡の渓谷に架かる吊り橋",
    leadText:
      "静岡県川根本町の寸又峡にある「夢の吊橋」は、大間ダムの湖上に架かる、歩く人専用の吊り橋です。橋の長さは90メートルで、寸又峡温泉から歩いて行くことができます。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "寸又峡は、大井川の支流である寸又川がつくる谷で、静岡県川根本町にあります。寸又川沿いには、1938年(昭和13年)につくられた大間ダムがあり、そのダム湖の湖上に、歩く人専用の吊り橋「夢の吊橋」が架かっています。橋の長さは90メートルです。",
        ],
        sources: [
          { url: "https://www.town.kawanehon.shizuoka.jp/chosei/tyouseinituite/12/2/10416.html", seenAt: SEEN_AT, siteName: "川根本町" },
          { url: "https://www.town.kawanehon.shizuoka.jp/chosei/tyouseinituite/12/2/10417.html", seenAt: SEEN_AT, siteName: "川根本町" },
          { url: "https://www.rinya.maff.go.jp/j/kokuyu_rinya/kokumin_mori/katuyo/reku/rekumori/hiryubashi.html", seenAt: SEEN_AT, siteName: "林野庁" },
        ],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "この谷では、江戸時代に駿府城や江戸城、京都御所などの建築に使う木材が伐り出されていたと伝わります。やがて大間ダムの建設にともなって、木材を運ぶ方法は川から森林鉄道に変わりました。森林鉄道は1968年(昭和43年)まで運行され、寸又峡をふくむこの一帯では、廃線のあとが今もハイキングコースなどに利用されています。",
        ],
        sources: [
          { url: "https://www.rinya.maff.go.jp/j/kokuyu_rinya/kokumin_mori/katuyo/reku/rekumori/hiryubashi.html", seenAt: SEEN_AT, siteName: "林野庁" },
        ],
      },
      {
        heading: "見どころ",
        paragraphs: ["夢の吊橋から見わたせる大間ダムの湖面は、「チンダル現象」と呼ばれる現象によって、鮮やかな色に見えるとされています。"],
        sources: [
          { url: "https://www.rinya.maff.go.jp/j/kokuyu_rinya/kokumin_mori/katuyo/reku/rekumori/hiryubashi.html", seenAt: SEEN_AT, siteName: "林野庁" },
        ],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: [
          "寸又峡温泉から夢の吊橋までは、歩いておよそ25分です。渡るときは、手すりをしっかり持ち、足もとに気をつけてゆっくり進みましょう。岩は滑りやすく、雨のあとは水かさが急に増えることがあるので、川に入らず、決められた道から眺めましょう。落石などで通れなくなることがあるので、公式の案内で確かめましょう。渡れる人数や通り方は変わることがあるので、出発前に最新の案内を見ておきましょう。早めの時間に渡り、明るいうちに戻るようにしましょう。",
        ],
        sources: [
          { url: "https://www.town.kawanehon.shizuoka.jp/soshiki/kankoshoko/faq00/5966.html", seenAt: SEEN_AT, siteName: "川根本町" },
          { url: "https://www.rinya.maff.go.jp/j/kokuyu_rinya/kokumin_mori/katuyo/reku/rekumori/hiryubashi.html", seenAt: SEEN_AT, siteName: "林野庁" },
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
    const openedAt = validateOpenedAt(null);

    const place = await prisma.placeMaster.findUnique({
      where: { id: s.placeMasterId },
      select: { id: true, name: true, isMemorial: true },
    });
    if (!place) throw new Error(`placeMasterが見つかりません: ${s.placeMasterId} (${s.placeName})`);
    if (place.name !== s.placeName) {
      throw new Error(`台帳の名前が一致しません: ${s.placeMasterId} 台帳="${place.name}" 期待="${s.placeName}"`);
    }
    // 本番に出す前の条件(セキュリティ2026-12-21 d.): 記事の登録スクリプトは、書き込む前に
    // 慰霊の場所でないことを確かめる
    if (place.isMemorial) throw new Error(`慰霊の場所には記事を登録できません: ${s.placeMasterId} (${place.name})`);

    const existing = await prisma.placeMasterArticle.findUnique({ where: { placeMasterId: s.placeMasterId } });
    if (existing) {
      console.log(`[スキップ] ${place.name}: 既に記事があります(id=${existing.id})。先に削除してから登録し直してください`);
      continue;
    }

    console.log(`[確認OK] ${place.name}: title="${title}" sections=${sections.length} leadText=${leadText.length}文字`);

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
