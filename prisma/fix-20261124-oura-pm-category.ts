/**
 * 大浦海水浴場PlaceMaster(7d442420-3c73-41da-a4d8-6c166672fefa)のcategoryをwater→beachに直す
 * (法務22026-11-24指摘「海水浴場なのでbeachが合う」、企画運営OK)。No41のOK済み下書きの
 * categoryもbeach。座標・本文は変更なし。対象はこのPlaceMaster1件のみ。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-oura-pm-category.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-oura-pm-category.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const PM_ID = "7d442420-3c73-41da-a4d8-6c166672fefa";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const pm = await prisma.placeMaster.findUniqueOrThrow({ where: { id: PM_ID }, select: { id: true, name: true, category: true, lat: true, lng: true } });
  console.log(`[対象] placeMasterId=${pm.id} name=${pm.name} 今のcategory=${pm.category} lat=${pm.lat} lng=${pm.lng}`);
  if (pm.name !== "大浦海水浴場" || pm.category !== "water") throw new Error(`想定と違います(今: ${JSON.stringify(pm)})。書き込みを止めます`);
  console.log("[OK] 想定どおりです(対象はこの1件のみ)");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.placeMaster.update({ where: { id: PM_ID }, data: { category: "beach" } });
  console.log("\n書き込みました(category: water→beach)。");
}
main().finally(() => prisma.$disconnect());
