/**
 * No41佐久島(itinerary 0fea3666-d216-4afb-a7b9-0194f5225737)の「大浦海水浴場」の点を、既存の
 * PlaceMaster(7d442420-3c73-41da-a4d8-6c166672fefa、34.723246,137.045603)に合わせる
 * (企画運営2026-11-24指示。このPlaceMasterは公開中のNo40三谷・佐久島(89ef1df6)がすでに
 * 使っているため、同じ場所は同じ点にする決まりに合わせてしおり側を直す)。
 *
 * 1回目は、PlaceMaster.spotsの一覧から拾った既存スポットID(ほかの公開中しおりのもの)を
 * 誤って使っており、No41自身のスポットを見ていなかった(企画運営指摘)。itineraryIdで絞って
 * No41自身の大浦海水浴場スポット(6293f2b8-ed96-4d24-9cfb-706baba6a397)を取り直した。
 *
 * ずれは約5mで、前後の区間をmeasure-route.tsで測り直しても分数は変わらない(昼食→大浦6分、
 * 大浦→おひるねハウス22分、どちらも変更なし)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-sakushima-oura-coord.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-sakushima-oura-coord.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "0fea3666-d216-4afb-a7b9-0194f5225737"; // No41佐久島
const SPOT_ID = "6293f2b8-ed96-4d24-9cfb-706baba6a397"; // No41佐久島自身の大浦海水浴場
const PM_ID = "7d442420-3c73-41da-a4d8-6c166672fefa"; // 既存PlaceMaster(大浦海水浴場、No40が使用中)

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const spot = await prisma.spot.findUniqueOrThrow({
    where: { id: SPOT_ID },
    select: { id: true, name: true, lat: true, lng: true, placeMasterId: true, day: { select: { itineraryId: true } } },
  });
  console.log(`[対象] itineraryId=${spot.day.itineraryId} spotId=${spot.id} name=${spot.name}`);
  console.log(`[今の座標] lat=${spot.lat} lng=${spot.lng} placeMasterId=${spot.placeMasterId}`);

  if (spot.day.itineraryId !== ITINERARY_ID) throw new Error(`itineraryIdが想定(No41)と違います。書き込みを止めます`);
  if (spot.name !== "大浦海水浴場" || Number(spot.lat) !== 34.723226 || Number(spot.lng) !== 137.045658 || spot.placeMasterId !== null) {
    throw new Error(`スポットが想定と違います(今: ${JSON.stringify(spot)})。書き込みを止めます`);
  }
  const pm = await prisma.placeMaster.findUniqueOrThrow({ where: { id: PM_ID }, select: { id: true, name: true, lat: true, lng: true } });
  if (pm.name !== "大浦海水浴場" || Number(pm.lat) !== 34.723246 || Number(pm.lng) !== 137.045603) {
    throw new Error(`PlaceMasterが想定と違います(今: ${JSON.stringify(pm)})。書き込みを止めます`);
  }
  console.log("[OK] スポット(No41自身)・PlaceMasterはともに想定どおりです");

  console.log(`\n[直したあとの座標] lat=${pm.lat} lng=${pm.lng} placeMasterId=${PM_ID}`);

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.spot.update({ where: { id: SPOT_ID }, data: { lat: 34.723246, lng: 137.045603, placeMasterId: PM_ID } });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
