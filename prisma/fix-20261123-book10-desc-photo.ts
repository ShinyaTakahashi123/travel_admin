/**
 * シリーズ10(af26590b)、法務2の指摘(2026-11-23 23:09):
 * 1. 説明文が高松城を外す前のまま「栗林公園・高松城まで」、表記も本文(崇徳天皇)と
 *    ずれて「崇徳上皇」になっている
 * 2. 昼食スポット「栗林公園のあたりで昼食」(4ed15d1d)に栗林公園の写真が付いたままで、
 *    昼食には写真を付けない決まりに反する。新しく作った「栗林公園」(53488b84)の行へ移す
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261123-book10-desc-photo.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261123-book10-desc-photo.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "af26590b-d3d7-40c3-af65-89a919040c00";
const LUNCH_SPOT_ID = "4ed15d1d-0658-488e-bb67-4541cf8d0873";
const RITSURIN_SPOT_ID = "53488b84-f154-40dc-a98d-5d362d1a8656";
const PHOTO_ID = "7b65ac23-b4e1-4139-ac8e-d8b7bb1ce0fe";

const BEFORE_DESC =
  "四国霊場の第72番から第83番まで、弘法大師（空海）が生まれた地と伝わる善通寺や、古くからお遍路さんも参ってきた金刀比羅宮、崇徳上皇ゆかりの天皇寺・白峯寺、栗林公園・高松城まで、讃岐の歴史をたどる、車遍路の区切り打ち2泊3日です。四国八十八ヶ所は、弘法大師（空海）ゆかりの88の霊場をめぐる、四国遍路とも呼ばれる巡礼です。1番から順に回る「順打ち」、88番から逆に回る「逆打ち」のどちらでも構いません。納経所（本堂・大師堂のお参りのあと、納経帳などに朱印をいただく場所）の受付時間は、寺院ごとに異なり、変わることもあるので、出かける前に、各寺院の公式の案内で確かめましょう。納経帳の朱印は、お参りの証としていただくものです。朱印や納経帳の売り買いはやめましょう。白衣や金剛杖などのお遍路装束は必須ではなく、普段の服装でもお参りできます。このしおりは、四国八十八ヶ所霊場会の公式の案内ではありません。";
const AFTER_DESC =
  "四国霊場の第72番から第83番まで、弘法大師（空海）が生まれた地と伝わる善通寺や、古くからお遍路さんも参ってきた金刀比羅宮、崇徳天皇ゆかりの天皇寺・白峯寺、栗林公園まで、讃岐の歴史をたどる、車遍路の区切り打ち2泊3日です。四国八十八ヶ所は、弘法大師（空海）ゆかりの88の霊場をめぐる、四国遍路とも呼ばれる巡礼です。1番から順に回る「順打ち」、88番から逆に回る「逆打ち」のどちらでも構いません。納経所（本堂・大師堂のお参りのあと、納経帳などに朱印をいただく場所）の受付時間は、寺院ごとに異なり、変わることもあるので、出かける前に、各寺院の公式の案内で確かめましょう。納経帳の朱印は、お参りの証としていただくものです。朱印や納経帳の売り買いはやめましょう。白衣や金剛杖などのお遍路装束は必須ではなく、普段の服装でもお参りできます。このしおりは、四国八十八ヶ所霊場会の公式の案内ではありません。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { description: true } });
  if (it.description !== BEFORE_DESC) {
    console.log("\n[ずれ] 今のdescription:\n", it.description);
    throw new Error("descriptionが想定と違います。書き込みを止めます");
  }
  console.log("[OK] descriptionは想定どおりです");

  const photo = await prisma.photo.findUniqueOrThrow({ where: { id: PHOTO_ID }, select: { spotId: true, caption: true } });
  console.log(`[確認] 写真${PHOTO_ID} 今のspotId=${photo.spotId} caption=${photo.caption}`);
  if (photo.spotId !== LUNCH_SPOT_ID) throw new Error("写真の今のspotIdが想定と違います。書き込みを止めます");

  const ritsurin = await prisma.spot.findUniqueOrThrow({ where: { id: RITSURIN_SPOT_ID }, select: { name: true } });
  console.log(`[確認] 移す先のスポット=${ritsurin.name}(${RITSURIN_SPOT_ID})`);

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction([
    prisma.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: AFTER_DESC } }),
    prisma.photo.update({ where: { id: PHOTO_ID }, data: { spotId: RITSURIN_SPOT_ID } }),
  ]);
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
