/**
 * #6村上の村上城跡に足した写真(File:Murakami Castle Ishigaki.JPG、2026-11-25)の取り消し。
 * 企画運営2026-11-25指摘: この写真は11/24に企画運営が「使わない」と決め、制作に2回伝えていたもの
 * (葉が茂りきり下草も伸びた10月の石垣で、人形さま巡りの季節(3〜4月)に見えない。内容確認2も同じ見方)。
 * 確認役(内容確認2・法務2)のOKをもらう前に本番へ書き込んでしまったため、足す前の状態(写真0枚)に戻す。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/revert-20261125-murakami-castle-photo.ts
 *   本登録     : npm run prod -- npx tsx prisma/revert-20261125-murakami-castle-photo.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const SPOT_ID = "d57ce7b9-db9d-4f4f-b830-68a69e0e4e8d"; // 村上城跡
const PHOTO_ID = "ac0b3c31-9d2a-460c-a07c-db1d18a73a13";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const spot = await prisma.spot.findUniqueOrThrow({ where: { id: SPOT_ID }, select: { name: true, photos: true } });
  if (spot.name !== "村上城跡") throw new Error(`スポット名が想定と違います(今: ${spot.name})。書き込みを止めます`);
  if (spot.photos.length !== 1 || spot.photos[0].id !== PHOTO_ID) {
    throw new Error(`想定と違う写真の状態です(今: ${JSON.stringify(spot.photos)})。書き込みを止めます`);
  }
  console.log("[OK] 村上城跡は想定どおり、対象の写真1枚だけです");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。対象は写真1件だけです。問題なければ --commit を付けて実行してください。");

  await prisma.photo.delete({ where: { id: PHOTO_ID } });
  console.log("\n削除しました。村上城跡は写真0枚に戻りました。");
}
main().finally(() => prisma.$disconnect());
