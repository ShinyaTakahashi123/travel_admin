/**
 * No49材木岩公園・No60残波岬のPlaceMasterに、positionSourceを記録する(法務2 2026-11-24指摘)。
 * fix-20261124-placemaster-coords.tsで座標・category・isWideAreaを直した際、positionSourceが
 * 未設定のままだったため、どの地物から取った点かを記録する。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-placemaster-positionsource.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-placemaster-positionsource.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const ZAIMOKUIWA_PM_ID = "ab98b483-e084-4143-befe-78f3d3de2722";
const ZAMPA_PM_ID = "946dda49-a658-419c-8d55-57f06ec34a16";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const [zaimokuiwaPm, zampaPm] = await Promise.all([
    prisma.placeMaster.findUniqueOrThrow({ where: { id: ZAIMOKUIWA_PM_ID } }),
    prisma.placeMaster.findUniqueOrThrow({ where: { id: ZAMPA_PM_ID } }),
  ]);
  if (Number(zaimokuiwaPm.lat) !== 37.95566 || Number(zaimokuiwaPm.lng) !== 140.519468 || zaimokuiwaPm.positionSource !== null) {
    throw new Error(`材木岩公園PlaceMasterが想定と違います(今: ${JSON.stringify(zaimokuiwaPm)})。書き込みを止めます`);
  }
  if (Number(zampaPm.lat) !== 26.441063 || Number(zampaPm.lng) !== 127.713673 || zampaPm.positionSource !== null) {
    throw new Error(`残波岬PlaceMasterが想定と違います(今: ${JSON.stringify(zampaPm)})。書き込みを止めます`);
  }
  console.log("[OK] 直す前のPlaceMaster2件は想定どおりです(positionSourceは両方null)");

  const zaimokuiwaSource = "OSMノード4343344360「材木岩」(岩そのもの、国天然記念物)の中心";
  const zampaSource = "OSM man_made=lighthouse relation 13488024「残波岬灯台」の中心";

  console.log("\n[予定している内容]");
  console.log(`材木岩公園PlaceMaster.positionSource: ${zaimokuiwaSource}`);
  console.log(`残波岬PlaceMaster.positionSource: ${zampaSource}`);

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.placeMaster.update({ where: { id: ZAIMOKUIWA_PM_ID }, data: { positionSource: zaimokuiwaSource } });
    await tx.placeMaster.update({ where: { id: ZAMPA_PM_ID }, data: { positionSource: zampaSource } });
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
