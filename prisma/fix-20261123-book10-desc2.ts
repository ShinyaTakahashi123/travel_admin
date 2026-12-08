/**
 * シリーズ10(af26590b)、内容確認2の指摘(2026-11-23 23:1x): 説明文の「古くからお遍路さんも
 * 参ってきた金刀比羅宮」が、金刀比羅宮のメモから出典不確かで外した一文と同じ中身。
 * 説明文からも外す。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261123-book10-desc2.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261123-book10-desc2.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "af26590b-d3d7-40c3-af65-89a919040c00";

const BEFORE_DESC =
  "四国霊場の第72番から第83番まで、弘法大師（空海）が生まれた地と伝わる善通寺や、古くからお遍路さんも参ってきた金刀比羅宮、崇徳天皇ゆかりの天皇寺・白峯寺、栗林公園まで、讃岐の歴史をたどる、車遍路の区切り打ち2泊3日です。四国八十八ヶ所は、弘法大師（空海）ゆかりの88の霊場をめぐる、四国遍路とも呼ばれる巡礼です。1番から順に回る「順打ち」、88番から逆に回る「逆打ち」のどちらでも構いません。納経所（本堂・大師堂のお参りのあと、納経帳などに朱印をいただく場所）の受付時間は、寺院ごとに異なり、変わることもあるので、出かける前に、各寺院の公式の案内で確かめましょう。納経帳の朱印は、お参りの証としていただくものです。朱印や納経帳の売り買いはやめましょう。白衣や金剛杖などのお遍路装束は必須ではなく、普段の服装でもお参りできます。このしおりは、四国八十八ヶ所霊場会の公式の案内ではありません。";
const AFTER_DESC =
  "四国霊場の第72番から第83番まで、弘法大師（空海）が生まれた地と伝わる善通寺や金刀比羅宮、崇徳天皇ゆかりの天皇寺・白峯寺、栗林公園まで、讃岐の歴史をたどる、車遍路の区切り打ち2泊3日です。四国八十八ヶ所は、弘法大師（空海）ゆかりの88の霊場をめぐる、四国遍路とも呼ばれる巡礼です。1番から順に回る「順打ち」、88番から逆に回る「逆打ち」のどちらでも構いません。納経所（本堂・大師堂のお参りのあと、納経帳などに朱印をいただく場所）の受付時間は、寺院ごとに異なり、変わることもあるので、出かける前に、各寺院の公式の案内で確かめましょう。納経帳の朱印は、お参りの証としていただくものです。朱印や納経帳の売り買いはやめましょう。白衣や金剛杖などのお遍路装束は必須ではなく、普段の服装でもお参りできます。このしおりは、四国八十八ヶ所霊場会の公式の案内ではありません。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { description: true } });
  if (it.description !== BEFORE_DESC) {
    console.log("\n[ずれ] 今のdescription:\n", it.description);
    throw new Error("descriptionが想定と違います。書き込みを止めます");
  }
  console.log("[OK] descriptionは想定どおりです");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: AFTER_DESC } });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
