/**
 * fix-20261123-book3-review.tsの書き込み後に見つけた直し忘れ。室戸岬は、昼食を日和佐駅の
 * あたりに移したため、もう昼食の場所ではないのに、名前が「室戸岬（昼食）」のまま残っていた。
 * 「室戸岬」に直す。ほかは変更なし。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261123-book3-name.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261123-book3-name.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const SPOT_ID = "eb2a8995-d875-4074-88c7-7772c480c10c";
const BEFORE_NAME = "室戸岬（昼食）";
const AFTER_NAME = "室戸岬";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const s = await prisma.spot.findUniqueOrThrow({
    where: { id: SPOT_ID },
    include: { day: { select: { itineraryId: true, dayNumber: true } } },
  });
  console.log(`[確認] 今の名前="${s.name}" day${s.day.dayNumber} orderNo=${s.orderNo} itineraryId=${s.day.itineraryId}`);
  if (s.day.itineraryId !== "ba669bf2-10a6-4994-8360-a83c633e88e8") throw new Error("想定外のitineraryIdのため止めます");
  if (s.name !== BEFORE_NAME) throw new Error(`今の名前が想定(${BEFORE_NAME})と違います。書き込みを止めます`);

  if (!COMMIT) return console.log(`\n確認モードのため、ここで終了します。"${BEFORE_NAME}"→"${AFTER_NAME}"に直す予定です。問題なければ --commit を付けて実行してください。`);

  await prisma.spot.update({ where: { id: SPOT_ID }, data: { name: AFTER_NAME } });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
