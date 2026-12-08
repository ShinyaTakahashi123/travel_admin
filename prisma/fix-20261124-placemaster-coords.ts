/**
 * No49材木岩公園・No60残波岬のPlaceMaster座標直し(企画運営2026-11-24指示、法務・法務2のOK済み)。
 *
 * - 材木岩公園(PlaceMaster ab98b483-e084-4143-befe-78f3d3de2722): 点を公園の面の中心から、
 *   OSMノード4343344360「材木岩」(岩そのもの、公園名のもとになった国天然記念物)に直す。
 *   法務OK(2026-11-24)。名前・isWideAreaは変更なし。岩は川沿いの崖にあり、見る場所(公園側)
 *   から離れている可能性がある点は、内容確認・企画運営の確認事項として別途報告する
 * - 残波岬(PlaceMaster 946dda49-a658-419c-8d55-57f06ec34a16): 点を岬の先端(natural=cape)
 *   からOSM man_made=lighthouse「残波岬灯台」の中心に直す。category をbeachからview に、
 *   isWideAreaをfalseからtrueに直す(法務2OK・2026-11-24。No60のOK済み下書きの
 *   placeMaster値{"category":"view","isWideArea":true}に合わせる)
 * - どちらも現在spots=0件(ほかのしおりへの影響なし)。更新後、No49・No60の該当スポットに
 *   placeMasterIdを結び付ける
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-placemaster-coords.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-placemaster-coords.ts --commit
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
  if (zaimokuiwaPm.name !== "材木岩公園" || Number(zaimokuiwaPm.lat) !== 37.955009 || Number(zaimokuiwaPm.lng) !== 140.521935) {
    throw new Error(`材木岩公園PlaceMasterが想定と違います(今: ${JSON.stringify(zaimokuiwaPm)})。書き込みを止めます`);
  }
  if (zampaPm.name !== "残波岬" || Number(zampaPm.lat) !== 26.440496 || Number(zampaPm.lng) !== 127.71192) {
    throw new Error(`残波岬PlaceMasterが想定と違います(今: ${JSON.stringify(zampaPm)})。書き込みを止めます`);
  }

  const zaimokuiwaSpot = await prisma.spot.findFirst({
    where: { name: "材木岩公園", placeMasterId: null, day: { itineraryId: "cd4c9aac-aaac-4a2e-a178-4281c5bdd854" } },
    select: { id: true, dayId: true, placeMasterId: true },
  });
  const zampaSpot = await prisma.spot.findFirst({
    where: { name: "残波岬", placeMasterId: null, day: { itineraryId: "dcdc3fd3-a81c-4cea-95bf-d387ee133d55" } },
    select: { id: true, dayId: true, placeMasterId: true },
  });
  if (!zaimokuiwaSpot) throw new Error("placeMasterId未設定の「材木岩公園」スポットが見つかりません。書き込みを止めます");
  if (!zampaSpot) throw new Error("placeMasterId未設定の「残波岬」スポットが見つかりません。書き込みを止めます");
  console.log(`[OK] 直す前のPlaceMaster2件・結び付け先スポット2件はすべて想定どおりです`);
  console.log(`  材木岩公園スポット: id=${zaimokuiwaSpot.id}`);
  console.log(`  残波岬スポット: id=${zampaSpot.id}`);

  console.log("\n[予定している内容]");
  console.log("材木岩公園PlaceMaster: lat/lng 37.955009,140.521935 → 37.955660,140.519468 (名前・isWideArea変更なし)");
  console.log("残波岬PlaceMaster: lat/lng 26.440496,127.711920 → 26.441063,127.713673, category beach→view, isWideArea false→true");
  console.log("上記2スポットに、それぞれのPlaceMasterを結び付けます");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.placeMaster.update({ where: { id: ZAIMOKUIWA_PM_ID }, data: { lat: 37.95566, lng: 140.519468 } });
    await tx.placeMaster.update({ where: { id: ZAMPA_PM_ID }, data: { lat: 26.441063, lng: 127.713673, category: "view", isWideArea: true } });
    await tx.spot.update({ where: { id: zaimokuiwaSpot.id }, data: { placeMasterId: ZAIMOKUIWA_PM_ID } });
    await tx.spot.update({ where: { id: zampaSpot.id }, data: { placeMasterId: ZAMPA_PM_ID } });
  });

  const [zaimokuiwaAfter, zampaAfter] = await Promise.all([
    prisma.placeMaster.findUniqueOrThrow({ where: { id: ZAIMOKUIWA_PM_ID } }),
    prisma.placeMaster.findUniqueOrThrow({ where: { id: ZAMPA_PM_ID } }),
  ]);
  console.log("\n書き込みました。読み戻し:");
  console.log(JSON.stringify(zaimokuiwaAfter, null, 2));
  console.log(JSON.stringify(zampaAfter, null, 2));
}
main().finally(() => prisma.$disconnect());
