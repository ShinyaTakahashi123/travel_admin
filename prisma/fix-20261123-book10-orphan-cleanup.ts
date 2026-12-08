/**
 * fix-20261123-book10-review.tsの書き込み後に見つけたバグの直し。1日目の古い
 * 「善通寺境内の食事処（昼食）」(ff486282)を、新しい昼食スポットを別に作ったのに
 * 削除し忘れていた(DELETE_SPOT_IDSに入れ忘れ)。この1件だけを削除する。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261123-book10-orphan-cleanup.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261123-book10-orphan-cleanup.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ORPHAN_ID = "ff486282-56e9-4f5f-aee5-36b861e53711";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const s = await prisma.spot.findUniqueOrThrow({
    where: { id: ORPHAN_ID },
    include: { transitLegs: true, day: { select: { itineraryId: true, dayNumber: true } } },
  });
  console.log(`[確認] ${s.name} day${s.day.dayNumber} orderNo=${s.orderNo} itineraryId=${s.day.itineraryId} transitLegs=${s.transitLegs.length}件`);
  if (s.day.itineraryId !== "af26590b-d3d7-40c3-af65-89a919040c00") throw new Error("想定外のitineraryIdのため止めます");
  if (s.orderNo !== 1005) throw new Error(`想定外のorderNo(${s.orderNo})のため止めます(1005を想定)`);

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction([
    prisma.spotTransitLeg.deleteMany({ where: { spotId: ORPHAN_ID } }),
    prisma.spot.delete({ where: { id: ORPHAN_ID } }),
  ]);
  console.log("\n削除しました。");
}
main().finally(() => prisma.$disconnect());
