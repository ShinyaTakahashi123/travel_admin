/**
 * シリーズ9(724f4699)、内容確認1の指摘(2026-11-20 17:5x): 銭形砂絵の宿の一文(観音寺市内か
 * 三豊市内の宿)と、2日目本山寺の書き出し(観音寺駅のあたりの宿から車で約14分)の宿の場所の
 * 言い方がそろっていなかった。銭形砂絵の一文を「観音寺駅のあたりの宿」にそろえる。時刻・分数は
 * 変更なし。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-book9-lodging-wording.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-book9-lodging-wording.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ZENIGATA_ID = "1e10d4fc-7d2d-4c1c-8214-9212401196bd";

const BEFORE =
  "有明浜の白い砂浜に描かれた、東西122m・南北90mにおよぶ寛永通宝の巨大な砂絵です。寛永10年(1633)、藩主を歓迎するため一夜で作られたと伝えられています。見晴らしのよい琴弾山の山頂からの眺めが、とくに美しいとされています。瀬戸内海国立公園に含まれ、5万本もの黒松が続く「日本の白砂青松100選」の松原でも知られています。この夜は、観音寺市内か三豊市内の宿に泊まりましょう。";
const AFTER =
  "有明浜の白い砂浜に描かれた、東西122m・南北90mにおよぶ寛永通宝の巨大な砂絵です。寛永10年(1633)、藩主を歓迎するため一夜で作られたと伝えられています。見晴らしのよい琴弾山の山頂からの眺めが、とくに美しいとされています。瀬戸内海国立公園に含まれ、5万本もの黒松が続く「日本の白砂青松100選」の松原でも知られています。この夜は、観音寺駅のあたりの宿に泊まりましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const s = await prisma.spot.findUniqueOrThrow({ where: { id: ZENIGATA_ID }, select: { memo: true } });
  if (s.memo !== BEFORE) {
    console.log("\n[ずれ] 今のmemo:\n", s.memo);
    throw new Error("銭形砂絵のmemoが想定と違います。書き込みを止めます");
  }
  console.log("[OK] 直す前のmemoは想定どおりです");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.spot.update({ where: { id: ZENIGATA_ID }, data: { memo: AFTER } });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
