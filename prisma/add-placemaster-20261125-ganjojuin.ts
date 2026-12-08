/**
 * #11伊豆長岡(0ba3c742)に新しく追加した願成就院スポットに、PlaceMasterを作って結び付ける
 * (企画運営2026-11-25指示)。項目の付け方は、同じしおりの江川邸のPlaceMaster
 * (3834fb1c-b127-4516-ac56-e917cdeed48d)を手本にそろえる:
 *   source="ai_collected"、positionSource="osm"(江川邸と同じ付け方)
 * 点はOSM node 1421002635(amenity=place_of_worship、Nominatimで確認済み)。
 * category="temple"(企画運営指示)。写真は見送り(このしおりは既に4枚の写真があり、
 * 3枚以上の目標を満たしているため。企画運営の確認済み)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/add-placemaster-20261125-ganjojuin.ts
 *   本登録     : npm run prod -- npx tsx prisma/add-placemaster-20261125-ganjojuin.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "0ba3c742-ad3f-41e9-b5a9-164713022713";
const EGAWA_PM_ID = "3834fb1c-b127-4516-ac56-e917cdeed48d"; // 手本

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const spot = await prisma.spot.findFirst({
    where: { name: "願成就院", day: { itineraryId: ITINERARY_ID } },
    select: { id: true, lat: true, lng: true, placeMasterId: true },
  });
  if (!spot) throw new Error("願成就院のスポットが見つかりません。書き込みを止めます");
  if (spot.placeMasterId) throw new Error(`すでにPlaceMasterが結び付いています(${spot.placeMasterId})。書き込みを止めます`);
  console.log("[確認] spot:", JSON.stringify(spot));

  const existing = await prisma.placeMaster.findFirst({ where: { name: "願成就院" } });
  if (existing) throw new Error(`同名のPlaceMasterが既に存在します(${existing.id})。書き込みを止めます`);

  const egawaPm = await prisma.placeMaster.findUniqueOrThrow({ where: { id: EGAWA_PM_ID }, select: { source: true, positionSource: true, prefectureAreaId: true } });
  console.log("[手本] 江川邸PlaceMaster:", JSON.stringify(egawaPm));

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    const pm = await tx.placeMaster.create({
      data: {
        name: "願成就院",
        address: "静岡県伊豆の国市寺家83-1",
        lat: 35.045674,
        lng: 138.939896,
        prefectureAreaId: egawaPm.prefectureAreaId,
        category: "temple",
        source: egawaPm.source,
        positionSource: egawaPm.positionSource,
        websiteUrl: null,
      },
    });
    await tx.spot.update({ where: { id: spot.id }, data: { placeMasterId: pm.id } });
    console.log("作成したPlaceMaster id:", pm.id);
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
