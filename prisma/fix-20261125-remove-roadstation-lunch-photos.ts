/**
 * 公開中の2本、館山(57126c5e)「館山港のあたりで昼食」と、うきは(21141835)
 * 「国道210号沿いで昼食」から、道の駅の名前が写っている昼食スポットの写真を外す
 * (法務2指摘、企画運営relay 2026-11-25 12:1x JST)。
 * 昼食スポットには写真を付けない決まり(434行)、道の駅の名前を昼食に出さない決めに合わせる。
 * 写真の行(Photo)だけを削除。Blob自体は消さない(未使用画像は自動で片付く)。
 * 対象はこの2枚のみ(事前に確認済み、ほかの写真はこの2スポットにはない)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-remove-roadstation-lunch-photos.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-remove-roadstation-lunch-photos.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const TARGETS = [
  { photoId: "84bd8769-1698-40c3-b5d6-5a8e9219ee03", spotId: "8486d830-962a-4b4c-b042-f00adc484177", spotName: "館山港のあたりで昼食", caption: "渚の駅たてやま" },
  { photoId: "fd74b141-d5ed-4081-b35c-5bc8a07eef5a", spotId: "c4093963-ccab-4e1d-809c-3db7cecad067", spotName: "国道210号沿いで昼食", caption: "道の駅うきは" },
];

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  for (const t of TARGETS) {
    const photos = await prisma.photo.findMany({ where: { spotId: t.spotId } });
    if (photos.length !== 1 || photos[0].id !== t.photoId) {
      throw new Error(`${t.spotName}(${t.spotId})の写真が想定と違います(${JSON.stringify(photos)})。止めます`);
    }
    if (photos[0].caption !== t.caption) {
      throw new Error(`${t.spotName}の写真キャプションが想定(${t.caption})と違います(${photos[0].caption})。止めます`);
    }
    console.log(`[対象] ${t.spotName}: photo=${t.photoId} caption=${t.caption}`);
  }
  console.log("[OK] 対象はこの2枚のみ、想定どおりです");

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  await prisma.$transaction(
    async (tx) => {
      for (const t of TARGETS) {
        await tx.photo.delete({ where: { id: t.photoId } });
      }
    },
    { timeout: 15000 },
  );
  console.log(`\n削除しました(${TARGETS.length}件)。`);
}
main().finally(() => prisma.$disconnect());
