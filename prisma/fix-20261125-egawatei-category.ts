/**
 * 江川邸のPlaceMaster(3834fb1c)のcategoryが"water"になっていた誤りを直す(内容確認1指摘、
 * 企画運営2026-11-25指示)。
 * ほかの、公開されている1軒の歴史的な屋敷のPlaceMasterの付け方(柳川藩主立花邸「御花」・
 * 山村代官屋敷・阿波十郎兵衛屋敷・松前藩屋敷、いずれも"museum")にそろえ、
 * category="museum"にする(屋敷全体が1つの通りではなく、1軒の見学施設のため"townscape"では
 * なく"museum"を選んだ)。
 * #11伊豆長岡の法務のOKはすでに得ているため(企画運営指示どおり、OKのあとで書き込み)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-egawatei-category.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-egawatei-category.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const PM_ID = "3834fb1c-b127-4516-ac56-e917cdeed48d";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const pm = await prisma.placeMaster.findUniqueOrThrow({ where: { id: PM_ID }, select: { name: true, category: true } });
  console.log("[確認]", JSON.stringify(pm));
  if (pm.name !== "江川邸") throw new Error(`名前が想定と違います(今: ${pm.name})。書き込みを止めます`);
  if (pm.category !== "water") throw new Error(`categoryが想定と違います(今: ${pm.category})。書き込みを止めます`);

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.placeMaster.update({ where: { id: PM_ID }, data: { category: "museum" } });
  console.log("\n書き込みました(category: water→museum)。");
}
main().finally(() => prisma.$disconnect());
