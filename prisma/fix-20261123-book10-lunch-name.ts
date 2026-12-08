/**
 * シリーズ10(af26590b)、内容確認2の指摘(2026-11-23 23:2x): 3日目の昼食スポットの名前が
 * 「栗林公園（昼食）」のままで、決まりの形「栗林公園のあたりで昼食」になっていなかった
 * (点はすでにバス停「栗林公園前」に変更済み)。名前だけを直す。ほかは変更なし。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261123-book10-lunch-name.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261123-book10-lunch-name.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const SPOT_ID = "4ed15d1d-0658-488e-bb67-4541cf8d0873";
const BEFORE_NAME = "栗林公園（昼食）";
const AFTER_NAME = "栗林公園のあたりで昼食";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const s = await prisma.spot.findUniqueOrThrow({
    where: { id: SPOT_ID },
    include: { day: { select: { itineraryId: true, dayNumber: true } } },
  });
  console.log(`[確認] 今の名前="${s.name}" day${s.day.dayNumber} orderNo=${s.orderNo} lat=${s.lat} lng=${s.lng} itineraryId=${s.day.itineraryId}`);
  if (s.day.itineraryId !== "af26590b-d3d7-40c3-af65-89a919040c00") throw new Error("想定外のitineraryIdのため止めます");
  if (s.name !== BEFORE_NAME) throw new Error(`今の名前が想定(${BEFORE_NAME})と違います。書き込みを止めます`);

  if (!COMMIT) return console.log(`\n確認モードのため、ここで終了します。"${BEFORE_NAME}"→"${AFTER_NAME}"に直す予定です。問題なければ --commit を付けて実行してください。`);

  await prisma.spot.update({ where: { id: SPOT_ID }, data: { name: AFTER_NAME } });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
