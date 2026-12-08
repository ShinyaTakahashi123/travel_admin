/**
 * 四国八十八か所シリーズ6(ab370353)の見直し(fix-20261120-ohenro-book6-daytime.ts)で、
 * 久万高原町で昼食のstayDurationMinを40分にし忘れていた(60分のまま残っていた)。
 * 時刻(visitTime)はすでに40分滞在を前提に組んであるため、この1項目だけ直す。
 * itinerary-audit.tsで「岩屋寺 [ずれ] 期待=13:51 実際=13:31」として見つかった。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-book6-lunch-stay.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-book6-lunch-stay.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const LUNCH1_ID = "66a00464-793f-47e5-99f1-892811d84f49";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const s = await prisma.spot.findUniqueOrThrow({ where: { id: LUNCH1_ID }, select: { name: true, stayDurationMin: true } });
  console.log(`[今の値] ${s.name}: stayDurationMin=${s.stayDurationMin}`);
  if (s.stayDurationMin !== 60) throw new Error("想定(60分)と違います。書き込みを止めます");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.spot.update({ where: { id: LUNCH1_ID }, data: { stayDurationMin: 40 } });
  console.log("\n書き込みました(stayDurationMin: 60→40)。");
}
main().finally(() => prisma.$disconnect());
