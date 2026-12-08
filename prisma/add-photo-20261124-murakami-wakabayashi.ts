/**
 * #6村上(見直し後)の若林家住宅に写真を1枚足す(内容確認2・企画運営の方針を受けて)。
 * ほかの写真(村上城跡・イヨボヤ会館)は決まり違反で削除済み、浄念寺1枚のみでは決まり434の
 * 「3枚以上」に届かないための追加。
 *
 * 候補4枚のうちFile:Wakabayashi-ke Jutaku 02.jpg(CC BY 4.0、Suikotei撮影、2025-05-10)を選定。
 * 01は人物(青い服)が写り込み、03はのぼり旗「重文 若林家住宅」とコーンが目立つため、04より
 * 貼り紙が少ない02を採用。02にも壁に小さな案内の貼り紙(開館時間・注意書きのようなもの)が
 * あるが、しおり表示の大きさでは文字が読めない(企画運営2026-11-24確認済み、itinerary-rules.md
 * 8章の基準)。この点は法務2に判断してもらう。季節(5月)は、雪・紅葉など季節の違いが目立つ
 * 写真ではない(屋根は苔で、緑の庭木のみ)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/add-photo-20261124-murakami-wakabayashi.ts
 *   本登録     : npm run prod -- npx tsx prisma/add-photo-20261124-murakami-wakabayashi.ts --commit
 */
import { prisma } from "../src/lib/prisma";
import { uploadCommonsFile } from "./lib/commons-photo";

const COMMIT = process.argv.includes("--commit");
const SPOT_ID = "3dc946a9-aa8f-43db-aa31-c942cbc4fc61"; // 若林家住宅
const FILE_TITLE = "Wakabayashi-ke Jutaku 02.jpg";
const BLOB_PREFIX = "photoadd-20261124-murakami";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const spot = await prisma.spot.findUniqueOrThrow({ where: { id: SPOT_ID }, select: { id: true, name: true, photos: { select: { id: true } } } });
  if (spot.name !== "若林家住宅") throw new Error(`スポット名が想定と違います(今: ${spot.name})。書き込みを止めます`);
  if (spot.photos.length !== 0) throw new Error(`若林家住宅にはすでに写真があります(${spot.photos.length}枚)。書き込みを止めます`);
  console.log("[OK] 若林家住宅は想定どおり写真0枚です");

  if (!COMMIT) return console.log(`\n確認モードのため、ここで終了します。--commitで File:${FILE_TITLE} を取得・登録します。`);

  const result = await uploadCommonsFile(FILE_TITLE, "若林家住宅", BLOB_PREFIX);
  if (!result) throw new Error(`画像の取得・ライセンス確認に失敗しました(${FILE_TITLE})`);
  console.log("取得:", result.url, result.credit);

  await prisma.photo.create({
    data: {
      spotId: SPOT_ID,
      url: result.url,
      caption: "若林家住宅",
      sourceUrl: result.credit.sourceUrl ?? null,
      author: result.credit.author ?? null,
      license: result.credit.license ?? null,
      licenseUrl: result.credit.licenseUrl ?? null,
    },
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
