/**
 * シリーズ7(2d86e25f)、fix-20261120-book7-day1lunch-day2castle.tsで今治市河野美術館の行を
 * 今治城に差し替えたとき、name・memo・時刻は直したが、点(lat/lng)が河野美術館のまま残っていた
 * (法務・内容確認1の指摘、2026-11-20 16:5x)。今治城の元の点(34.063377,133.006851)に直す。
 * 点だけの直しで、分数は変わらない(愛媛文華館→今治城・今治城→松山駅の計測はすでに元の今治城の
 * 点を使っていたため、fix-20261120-book7-day1lunch-day2castle.ts内のleg更新はそのままでよい)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-book7-castle-point.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-book7-castle-point.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const CASTLE_ID = "18cceb9b-84b0-4bb7-ae7a-bc35b022055c"; // 今治城(旧 今治市河野美術館)

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const s = await prisma.spot.findUniqueOrThrow({ where: { id: CASTLE_ID }, select: { name: true, lat: true, lng: true } });
  console.log(`[今の値] ${s.name}: lat=${s.lat} lng=${s.lng}`);
  if (s.name !== "今治城") throw new Error("nameが今治城ではありません。書き込みを止めます");
  if (Number(s.lat) !== 34.062772 || Number(s.lng) !== 132.998931) {
    throw new Error("今の点が想定(河野美術館の点)と違います。書き込みを止めます");
  }

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.spot.update({ where: { id: CASTLE_ID }, data: { lat: 34.063377, lng: 133.006851 } });
  console.log("\n書き込みました(今治城の点を34.063377,133.006851に直しました)。");
}
main().finally(() => prisma.$disconnect());
