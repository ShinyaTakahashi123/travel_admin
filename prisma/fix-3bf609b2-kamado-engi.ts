/**
 * 公式しおり 3bf609b2（竈門神社と天満宮参道、太宰府）の竈門神社メモ、1文の直し。
 * 法務の指摘(2026-12-15 19:22、ショート動画確認時): 「さまざまな良いご縁を結んでくれる神社として
 * 親しまれています」は効き目をうたう形に近い。itinerary-rules.md 7章(254〜255行)の
 * 言い伝え・信仰の紹介の形に合わせ、「結んでくれる」→「結ぶ」に直す(「〜の神社として親しまれています」
 * 自体は255行目で明示的に可とされている形)。
 * 企画運営の確認により、同じメモの「古くから『縁結びの神様』として広く信仰され」は変更しない。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-3bf609b2-kamado-engi.ts
 *   登録モード: npm run prod -- npx tsx prisma/fix-3bf609b2-kamado-engi.ts --commit
 */
import { prisma } from "../src/lib/prisma";

require("../scripts/assert-db-target.cjs");

const ITINERARY_ID = "3bf609b2-ae6f-44ac-8c77-801dc4c56157";
const SPOT_ID = "c5d80b7f-f8c4-4ba1-913c-f7aa698dab1b";

const OLD_SENTENCE =
  "男女の良縁だけでなく、家族や友人、仕事など、さまざまな良いご縁を結んでくれる神社として親しまれています。";
const NEW_SENTENCE =
  "男女の良縁だけでなく、家族や友人、仕事など、さまざまな良いご縁を結ぶ神社として親しまれています。";

async function main() {
  const commit = process.argv.includes("--commit");
  console.log(commit ? "登録モードで実行します" : "確認モードで実行します（DBには書き込みません）");

  const spot = await prisma.spot.findUniqueOrThrow({
    where: { id: SPOT_ID },
    include: { day: { include: { itinerary: true } } },
  });
  if (spot.day.itinerary.id !== ITINERARY_ID) throw new Error("itineraryIdが一致しません");
  if (spot.name !== "竈門神社") throw new Error(`スポット名が想定外です: ${spot.name}`);
  if (!spot.memo || !spot.memo.includes(OLD_SENTENCE)) {
    throw new Error("現在のメモに想定した文が見つかりません。既に変更されている可能性があります");
  }

  const newMemo = spot.memo.replace(OLD_SENTENCE, NEW_SENTENCE);

  console.log("\n■ 直す文");
  console.log(`旧: ${OLD_SENTENCE}`);
  console.log(`新: ${NEW_SENTENCE}`);
  console.log("\n■ メモ全体(直したあと)");
  console.log(newMemo);

  if (!commit) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  await prisma.spot.update({ where: { id: SPOT_ID }, data: { memo: newMemo } });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
