/**
 * シリーズ4(fcd98df3)、内容確認2・法務2の指摘(2026-11-24): 説明文の「四国最南端の
 * 足摺岬」が言い切りになっている。灯台のメモは「四国最南端として親しまれています」と
 * ぼかしているので、説明文も同じ言い方にそろえる。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-book4-desc.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-book4-desc.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "fcd98df3-e32a-46d9-b84b-c9020f53ec42";

const BEFORE_DESC =
  "四国霊場の第34番から第39番まで、安産の祈りが伝わる種間寺から、四万十川の清流、四国最南端の足摺岬、宿毛湾の絶景まで、土佐の西部を広くめぐる、車遍路の区切り打ち2泊3日です。四国八十八ヶ所は、弘法大師（空海）ゆかりの88の霊場をめぐる、四国遍路とも呼ばれる巡礼です。1番から順に回る「順打ち」、88番から逆に回る「逆打ち」のどちらでも構いません。納経所（本堂・大師堂のお参りのあと、納経帳などに朱印をいただく場所）の受付時間は、寺院ごとに異なり、変わることもあるので、お出かけ前に各寺院の公式の案内で確かめましょう。納経帳の朱印は、お参りの証としていただくものです。朱印や納経帳の売り買いはやめましょう。白衣や金剛杖などのお遍路装束は必須ではなく、普段の服装でもお参りできます。このしおりは、四国八十八ヶ所霊場会の公式の案内ではありません。";
const AFTER_DESC =
  "四国霊場の第34番から第39番まで、安産の祈りが伝わる種間寺から、四万十川の清流、四国最南端として親しまれる足摺岬、宿毛湾の絶景まで、土佐の西部を広くめぐる、車遍路の区切り打ち2泊3日です。四国八十八ヶ所は、弘法大師（空海）ゆかりの88の霊場をめぐる、四国遍路とも呼ばれる巡礼です。1番から順に回る「順打ち」、88番から逆に回る「逆打ち」のどちらでも構いません。納経所（本堂・大師堂のお参りのあと、納経帳などに朱印をいただく場所）の受付時間は、寺院ごとに異なり、変わることもあるので、お出かけ前に各寺院の公式の案内で確かめましょう。納経帳の朱印は、お参りの証としていただくものです。朱印や納経帳の売り買いはやめましょう。白衣や金剛杖などのお遍路装束は必須ではなく、普段の服装でもお参りできます。このしおりは、四国八十八ヶ所霊場会の公式の案内ではありません。";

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
