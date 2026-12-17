import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID_PREFIX = "f92d139b";
const SPOT_ID = "65b9c2c1-0a12-4307-ae6f-12c92e93ebe4";

const FIXES: [string, string][] = [
  [
    "ふもとから山の上へ向かう道には、歩道のない所があるので、車に気をつけて歩きましょう。",
    "山の上へ向かう道を歩くときは、車に気をつけましょう。",
  ],
  [
    "市の資料では、卯辰山公園は1914年（大正3年）に、金沢市で初めての公園として開かれたとされています。",
    "市の資料では、卯辰山公園は1914年（大正3年）2月に開かれたとされています。",
  ],
];

async function main() {
  const rows: any[] = await prisma.$queryRawUnsafe(
    `select id::text from itinerary where id::text like '${ITINERARY_ID_PREFIX}%'`,
  );
  if (rows.length !== 1) throw new Error(`しおりIDの特定に失敗: ${rows.length}件`);
  const itinId = rows[0].id;

  const spot = await prisma.spot.findUnique({ where: { id: SPOT_ID }, select: { id: true, name: true, memo: true, day: { select: { itineraryId: true } } } });
  if (!spot) throw new Error("対象のスポットが見つかりません");
  if (spot.day.itineraryId !== itinId) throw new Error("対象のスポットが指定のしおりに属していません");
  if (spot.name !== "卯辰山公園 望湖台") throw new Error(`スポット名が想定と違います: ${spot.name}`);

  let memo = spot.memo ?? "";
  console.log("=== 直す前のメモ ===");
  console.log(memo);

  for (const [from, to] of FIXES) {
    if (!memo.includes(from)) {
      throw new Error(`想定していた文がメモの中に見つかりません: ${from}`);
    }
    memo = memo.replace(from, to);
  }

  console.log("\n=== 直したあとのメモ ===");
  console.log(memo);

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  await prisma.spot.update({ where: { id: SPOT_ID }, data: { memo } });
  console.log("\nCOMMITTED: メモを更新しました");
}

main().finally(() => prisma.$disconnect());
