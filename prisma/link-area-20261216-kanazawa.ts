/**
 * ユーザーの言葉「金沢を公開して」(企画運営relay 2026-12-16 14:38ごろJST)の手順3。
 * 公開した金沢(f92d139b、浅野川・卯辰山・東山の寺院群)を、既存のエリア「金沢」(0ad9b73c)に結び付ける。
 * 都道府県のエリア「石川県」(a7160048)には既にリンク済みで、今回はそれに加えて市のエリアを追加する。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/link-area-20261216-kanazawa.ts
 *   本登録     : npm run prod -- npx tsx prisma/link-area-20261216-kanazawa.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "f92d139b-5da5-43ad-962a-673c40f4ce3f";
const AREA_ID = "0ad9b73c-44d6-455b-af88-60d28b533004";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  const area = await prisma.area.findUniqueOrThrow({ where: { id: AREA_ID }, select: { name: true } });
  console.log(`[対象] ${it.title} (status=${it.status}) <-> エリア「${area.name}」`);
  if (it.status !== "published") throw new Error("公開済みではありません。先に公開してください");

  const existing = await prisma.itineraryArea.findUnique({
    where: { itineraryId_areaId: { itineraryId: ITINERARY_ID, areaId: AREA_ID } },
  });
  if (existing) return console.log("[OK] 既にリンク済みです。何もしません");

  if (!COMMIT) return console.log("\n確認モードです。未リンクです。--commit でリンクします。");

  await prisma.itineraryArea.create({ data: { itineraryId: ITINERARY_ID, areaId: AREA_ID } });
  console.log("  COMMITTED: リンクしました");
}
main().finally(() => prisma.$disconnect());
