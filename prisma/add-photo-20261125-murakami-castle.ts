/**
 * #6村上(見直し後)の村上城跡に写真を1枚足す(企画運営2026-11-25指示、11/24の写真予算で未解決だった持ち越し分)。
 * 村上城跡の写真は決まり違反で削除済みのまま0枚だった。若林家住宅1枚・浄念寺1枚と合わせて
 * 3枚にする(決まり:公式のしおりは写真3枚以上(表紙を含む)が目標)。
 *
 * 候補はWikimedia CommonsのCategory:Murakami Castleから検討。File:Murakami Castle Ishigaki.JPG
 * (CC BY-SA 3.0、Altomarina撮影、2012-10-10)を選定。石垣を正面からとらえた写真で、画像を
 * 実際に見て確認したところ人物は写っていない(気になる貼り紙・のぼり旗等もなし)。季節は
 * 秋(10月)だが、紅葉などは写っておらず季節限定の内容ではない。Commons APIで
 * ライセンス・作者・日付を直接確認済み(https://commons.wikimedia.org/wiki/File:Murakami_Castle_Ishigaki.JPG)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/add-photo-20261125-murakami-castle.ts
 *   本登録     : npm run prod -- npx tsx prisma/add-photo-20261125-murakami-castle.ts --commit
 */
import { prisma } from "../src/lib/prisma";
import { uploadCommonsFile } from "./lib/commons-photo";

const COMMIT = process.argv.includes("--commit");
const SPOT_ID = "d57ce7b9-db9d-4f4f-b830-68a69e0e4e8d"; // 村上城跡
const FILE_TITLE = "Murakami Castle Ishigaki.JPG";
const BLOB_PREFIX = "photoadd-20261125-murakami";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const spot = await prisma.spot.findUniqueOrThrow({ where: { id: SPOT_ID }, select: { id: true, name: true, photos: { select: { id: true } } } });
  if (spot.name !== "村上城跡") throw new Error(`スポット名が想定と違います(今: ${spot.name})。書き込みを止めます`);
  if (spot.photos.length !== 0) throw new Error(`村上城跡にはすでに写真があります(${spot.photos.length}枚)。書き込みを止めます`);
  console.log("[OK] 村上城跡は想定どおり写真0枚です");

  if (!COMMIT) return console.log(`\n確認モードのため、ここで終了します。--commitで File:${FILE_TITLE} を取得・登録します。`);

  const result = await uploadCommonsFile(FILE_TITLE, "村上城跡", BLOB_PREFIX);
  if (!result) throw new Error(`画像の取得・ライセンス確認に失敗しました(${FILE_TITLE})`);
  console.log("取得:", result.url, result.credit);

  await prisma.photo.create({
    data: {
      spotId: SPOT_ID,
      url: result.url,
      caption: "村上城跡",
      sourceUrl: result.credit.sourceUrl ?? null,
      author: result.credit.author ?? null,
      license: result.credit.license ?? null,
      licenseUrl: result.credit.licenseUrl ?? null,
    },
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
