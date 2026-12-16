/**
 * 公開中No「秩父神社と長瀞ライン下り、定番の秩父を巡る日帰りプラン」(b0b18b71)の
 * 「宝登山山頂」スポット(34a0faf8)自身の座標を、PlaceMaster(0b9cc05a。2026-12-16に
 * OSMの頂上=node 3906033908へ直し済み)と同じ点に直す(企画運営2026-12-16指示)。
 * このスポットは直す前からplaceMasterId=0b9cc05aに結び付いている(値のみ古いまま)。
 *
 * 前後の区間の測り直し(企画運営指示。measure-route.tsで確認。DBには書き込まない調べもの):
 * - 宝登山神社→宝登山山頂(ropeway=宝登山ロープウェイ、other、10分): ロープウェイは
 *   OSRM/routed-footで経路が測れない乗り物のため、道のりではなく公式の所要から来ている値。
 *   ロープウェイの片道乗車が約5分、山頂駅から奥宮(山頂)までの徒歩が約5〜6分で、
 *   合計すると今の「10分」と合う(出典:
 *   https://kazo-kankou.jp/archives/765 「秩父ロープウェイ完全ガイド」
 *   https://dokodemogo.jp/entry/2023/01/11/220954 「宝登山ロープウェイ 山頂まで5分」
 *   https://tabigonomi.com/15266/ 「山頂駅から奥宮まで徒歩約6分」)。
 *   この「10分」は、もともと山頂駅ではなく実際の山頂(奥宮)までの所要として付けられていた
 *   と考えられ、今回の点の直し(山頂駅付近→実際の山頂)に合っているため、変更不要。
 * - 宝登山山頂→宝登山小動物公園(walk): measure-route.tsで測り直すと、
 *     直す前の点(36.091125,139.093264)→小動物公園: 500m→ceil(500/75)=7分
 *     直した後の点(36.093132,139.091622)→小動物公園: 454m→ceil(454/75)=7分
 *   どちらも7分で、点を直しても変わらない。ただし今DBに入っている値は「5分」で、
 *   点の直しとは関係なく、もともと7分との食いちがいがある(このスクリプトでは直さない。
 *   直すかどうかは企画運営の判断を別途)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261216-hodosan-sancho-spot-coord.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261216-hodosan-sancho-spot-coord.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "b0b18b71-d709-4122-a5ed-effd5296f6a3";
const SPOT_ID = "34a0faf8-6716-42ec-b0c3-3891ec8b9bc6";
const PM_ID = "0b9cc05a-1b90-4031-b64b-6e3912a49258";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const spot = await prisma.spot.findUniqueOrThrow({
    where: { id: SPOT_ID },
    select: { id: true, name: true, lat: true, lng: true, placeMasterId: true, day: { select: { itineraryId: true } } },
  });
  console.log(`[対象] itineraryId=${spot.day.itineraryId} spotId=${spot.id} name=${spot.name}`);
  console.log(`[今の座標] lat=${spot.lat} lng=${spot.lng} placeMasterId=${spot.placeMasterId}`);

  if (spot.day.itineraryId !== ITINERARY_ID) throw new Error("itineraryIdが想定と違います。書き込みを止めます");
  if (spot.name !== "宝登山山頂" || Number(spot.lat) !== 36.091125 || Number(spot.lng) !== 139.093264 || spot.placeMasterId !== PM_ID) {
    throw new Error(`スポットが想定と違います(今: ${JSON.stringify(spot)})。書き込みを止めます`);
  }
  const pm = await prisma.placeMaster.findUniqueOrThrow({ where: { id: PM_ID }, select: { id: true, name: true, lat: true, lng: true } });
  if (pm.name !== "宝登山山頂" || Number(pm.lat) !== 36.093132 || Number(pm.lng) !== 139.091622) {
    throw new Error(`PlaceMasterが想定と違います(今: ${JSON.stringify(pm)})。書き込みを止めます`);
  }
  console.log("[OK] スポット・PlaceMasterはともに想定どおりです");

  console.log(`\n[直したあとの座標] lat=${pm.lat} lng=${pm.lng}(変更なし: placeMasterId=${PM_ID})`);
  console.log("\n[測り直した結果(前後の区間。変更の提案は上のコメントのとおり: どちらも変更不要)]");
  console.log("  宝登山神社→宝登山山頂(ropeway, 10分): 公式の所要(乗車5分+山頂駅から山頂まで徒歩5〜6分)と合うため変更なし");
  console.log("  宝登山山頂→宝登山小動物公園(walk): 直す前500m→7分 / 直した後454m→7分(どちらも7分。今のDBの値5分とは別の、もともとの食いちがい)");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.spot.update({ where: { id: SPOT_ID }, data: { lat: 36.093132, lng: 139.091622 } });

  const after = await prisma.spot.findUniqueOrThrow({ where: { id: SPOT_ID }, select: { id: true, name: true, lat: true, lng: true, placeMasterId: true } });
  console.log("\n書き込みました。読み戻し:", JSON.stringify(after));
}
main().finally(() => prisma.$disconnect());
