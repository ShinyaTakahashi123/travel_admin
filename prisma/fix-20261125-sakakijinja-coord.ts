/**
 * 承認待ちNo67(23-01、高田城址公園と春日山城跡、id=7b5c9cec-5b5d-4a97-80e3-4f239bd2b611)の
 * 榊神社の座標を、地理院の住所検索の点に戻す小さな直し。
 *
 * 経緯: 自動チェック②のDMS?⚠を避けるため、一度は日本語版ウィキペディアの座標(度分秒からの
 * 換算値)に変更していたが、itinerary-rules.md 371行により度分秒からの換算値は使えないと
 * 企画運営が訂正(2026-11-25)。開発が同日入れた仕組み(wt-plan-c-run 3273042)で、
 * point.sourceにqueryを書けば地理院の住所検索を問い合わせ直してDMS?を誤検出(ℹ)に
 * 下げられるようになったため、地理院の住所検索の点(37.107944,138.249832)に戻す。
 * 座標の差は約0.6mで、前後の区間(浄興寺→榊神社23分、榊神社→高田駅21分)は変更なし。
 * draft.jsonのsha256: 2f5aa4042da367972eb97cfbb76ba9595ecb8fed716c3662696b6a56a1ebc3d4
 * 法務(be53b180)・内容確認1(2b2331f3)・あら探し2/内容確認2(827893ef)のOK済み。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-sakakijinja-coord.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-sakakijinja-coord.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const spot = await prisma.spot.findFirst({
    where: {
      name: "榊神社",
      day: { itineraryId: "7b5c9cec-5b5d-4a97-80e3-4f239bd2b611" },
    },
    select: { id: true, name: true, lat: true, lng: true, placeMasterId: true },
  });
  if (!spot) throw new Error("No67の榊神社スポットが見つかりません。書き込みを止めます");
  console.log("[確認] spot:", JSON.stringify(spot));

  if (Number(spot.lat) !== 37.107939 || Number(spot.lng) !== 138.249831) {
    throw new Error(`想定と違う座標です(今: lat=${spot.lat}, lng=${spot.lng})。書き込みを止めます`);
  }
  console.log("[OK] 直す前の座標(ウィキペディアの値)が想定どおりです");

  if (spot.placeMasterId) {
    const pm = await prisma.placeMaster.findUnique({ where: { id: spot.placeMasterId }, select: { lat: true, lng: true, positionSource: true } });
    console.log("[参考] 結び付いているPlaceMaster(直す前のpositionSource含む):", JSON.stringify(pm));
  }

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: spot.id }, data: { lat: 37.107944, lng: 138.249832 } });
    if (spot.placeMasterId) {
      await tx.placeMaster.update({ where: { id: spot.placeMasterId }, data: { lat: 37.107944, lng: 138.249832, positionSource: "gsi" } });
    }
  });
  console.log("\n書き込みました(spotとPlaceMasterの座標を37.107944,138.249832に更新、positionSourceをgsiに更新)。");
}
main().finally(() => prisma.$disconnect());
