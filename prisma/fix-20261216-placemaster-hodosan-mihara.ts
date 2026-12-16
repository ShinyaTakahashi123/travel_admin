/**
 * 宝登山山頂・みはらしの丘のPlaceMaster直し(企画運営2026-12-16判断。制作のOSM調査結果にもとづく)。
 *
 * - 宝登山山頂(PlaceMaster 0b9cc05a-1b90-4031-b64b-6e3912a49258): 点が、OSMのnatural=peak
 *   「宝登山」(node 3906033908)から約267m離れていた。点をOSMの頂上(=35-03の下書きの点と同じ)
 *   に直す。名前・category等は変更なし。結び付いているほかのスポット(34a0faf8、公開中の
 *   「秩父神社と長瀞ライン下り…」)のSpot自体の座標は変えない(PlaceMasterの点のみ変更)。
 *   直したあと、35-03(18cf9857)の「宝登山山頂」スポットに結び付ける。
 * - みはらしの丘: 公園全体のPlaceMaster「国営ひたち海浜公園」(7dc8c4b6)はOSMの公園(relation)の
 *   代表点と一致しており、正しいため動かさない。「みはらしの丘」はOSMでは公園とは別のnatural=peak
 *   (node 3814818877)として登録されている別の場所のため、新しいPlaceMasterとして作り、
 *   50-01(8540764a)の「国営ひたち海浜公園 みはらしの丘」スポットに結び付ける。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261216-placemaster-hodosan-mihara.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261216-placemaster-hodosan-mihara.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const HODOSAN_PM_ID = "0b9cc05a-1b90-4031-b64b-6e3912a49258";
const HITACHI_PARK_PM_ID = "7dc8c4b6-bc89-42ff-969b-f7a649fe17b9";

const ITINERARY_35_03 = "18cf9857-c02c-4ca7-80d1-44b193fdc0c8";
const ITINERARY_50_01 = "8540764a-d836-430d-87e2-db81d14ff411";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const hodosanPm = await prisma.placeMaster.findUniqueOrThrow({ where: { id: HODOSAN_PM_ID } });
  if (hodosanPm.name !== "宝登山山頂" || Number(hodosanPm.lat) !== 36.091125 || Number(hodosanPm.lng) !== 139.093264) {
    throw new Error(`宝登山山頂PlaceMasterが想定と違います(今: ${JSON.stringify(hodosanPm)})。書き込みを止めます`);
  }
  const hitachiParkPm = await prisma.placeMaster.findUniqueOrThrow({ where: { id: HITACHI_PARK_PM_ID } });
  if (hitachiParkPm.name !== "国営ひたち海浜公園" || Number(hitachiParkPm.lat) !== 36.402528 || Number(hitachiParkPm.lng) !== 140.594347) {
    throw new Error(`国営ひたち海浜公園PlaceMasterが想定と違います(今: ${JSON.stringify(hitachiParkPm)})。書き込みを止めます`);
  }
  const existingMihara = await prisma.placeMaster.findFirst({ where: { name: "みはらしの丘" } });
  if (existingMihara) throw new Error(`同名のPlaceMasterが既に存在します(${existingMihara.id})。書き込みを止めます`);

  // 宝登山山頂に結び付いている、ほかのしおりのスポット(直す前の記録。Spot自体の座標は変えない)
  const hodosanOtherSpots = await prisma.spot.findMany({
    where: { placeMasterId: HODOSAN_PM_ID },
    select: { id: true, name: true, lat: true, lng: true, day: { select: { itineraryId: true, itinerary: { select: { title: true, status: true } } } } },
  });
  console.log("\n[直す前の記録] 宝登山山頂PlaceMasterに結び付いているスポット:");
  for (const s of hodosanOtherSpots) {
    console.log(`  spotId=${s.id} name=${s.name} lat=${s.lat} lng=${s.lng} itineraryId=${s.day.itineraryId} title=${s.day.itinerary.title} status=${s.day.itinerary.status}`);
  }
  console.log("[直す前の記録] 宝登山山頂PlaceMaster現在値: lat=36.091125 lng=139.093264");

  const spot3503 = await prisma.spot.findFirst({
    where: { name: "宝登山山頂", placeMasterId: null, day: { itineraryId: ITINERARY_35_03 } },
    select: { id: true, dayId: true },
  });
  if (!spot3503) throw new Error("35-03のplaceMasterId未設定「宝登山山頂」スポットが見つかりません。書き込みを止めます");

  const spot5001 = await prisma.spot.findFirst({
    where: { name: "国営ひたち海浜公園 みはらしの丘", placeMasterId: null, day: { itineraryId: ITINERARY_50_01 } },
    select: { id: true, dayId: true },
  });
  if (!spot5001) throw new Error("50-01のplaceMasterId未設定「国営ひたち海浜公園 みはらしの丘」スポットが見つかりません。書き込みを止めます");

  console.log(`\n[結び付け先] 35-03 宝登山山頂スポット: id=${spot3503.id}`);
  console.log(`[結び付け先] 50-01 みはらしの丘スポット: id=${spot5001.id}`);

  console.log("\n[予定している内容]");
  console.log("宝登山山頂PlaceMaster: lat/lng 36.091125,139.093264 → 36.093132,139.091622(OSM node 3906033908。名前・categoryなど他は変更なし)");
  console.log("国営ひたち海浜公園PlaceMaster: 変更なし(そのまま)");
  console.log("みはらしの丘PlaceMaster(新規作成): lat/lng 36.406337,140.600295(OSM node 3814818877)、prefectureAreaId=国営ひたち海浜公園と同じ、category=park、isWideArea=true");
  console.log("35-03の宝登山山頂スポットに宝登山山頂PlaceMasterを結び付ける");
  console.log("50-01のみはらしの丘スポットに、新規作成するみはらしの丘PlaceMasterを結び付ける");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.placeMaster.update({ where: { id: HODOSAN_PM_ID }, data: { lat: 36.093132, lng: 139.091622 } });
    await tx.spot.update({ where: { id: spot3503.id }, data: { placeMasterId: HODOSAN_PM_ID } });

    const miharaPm = await tx.placeMaster.create({
      data: {
        name: "みはらしの丘",
        lat: 36.406337,
        lng: 140.600295,
        prefectureAreaId: hitachiParkPm.prefectureAreaId,
        category: "park",
        isWideArea: true,
        source: "ai_collected",
        positionSource: "osm",
      },
    });
    await tx.spot.update({ where: { id: spot5001.id }, data: { placeMasterId: miharaPm.id } });
    console.log("作成したみはらしの丘PlaceMaster id:", miharaPm.id);
  });

  const [hodosanAfter, hitachiParkAfter, miharaAfter, spot3503After, spot5001After] = await Promise.all([
    prisma.placeMaster.findUniqueOrThrow({ where: { id: HODOSAN_PM_ID } }),
    prisma.placeMaster.findUniqueOrThrow({ where: { id: HITACHI_PARK_PM_ID } }),
    prisma.placeMaster.findFirstOrThrow({ where: { name: "みはらしの丘" } }),
    prisma.spot.findUniqueOrThrow({ where: { id: spot3503.id }, select: { id: true, name: true, placeMasterId: true } }),
    prisma.spot.findUniqueOrThrow({ where: { id: spot5001.id }, select: { id: true, name: true, placeMasterId: true } }),
  ]);
  console.log("\n書き込みました。読み戻し:");
  console.log("宝登山山頂PlaceMaster:", JSON.stringify(hodosanAfter));
  console.log("国営ひたち海浜公園PlaceMaster(変更なし確認):", JSON.stringify(hitachiParkAfter));
  console.log("みはらしの丘PlaceMaster(新規):", JSON.stringify(miharaAfter));
  console.log("35-03 宝登山山頂スポット:", JSON.stringify(spot3503After));
  console.log("50-01 みはらしの丘スポット:", JSON.stringify(spot5001After));
}
main().finally(() => prisma.$disconnect());
