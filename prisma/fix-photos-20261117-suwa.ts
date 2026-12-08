/**
 * 諏訪(42bf6bf1-2b3a-476f-bc6c-d79c2bc4c107、承認待ち)の写真補充(2026-11-17、しおりえ(制作補助2))。
 * 仕様 docs/specs/20261116-new-itineraries-round2.md「写真は昼食以外にできるだけ1枚ずつ」。
 * 四社は境内の写真を使わない(法務 da6ac63)。境内の外に立って鳥居を撮った写真だけ、条件つきでOK(法務 1ed47e8):
 *   手前の道路・参道で外から撮ったと写真で分かる／社殿・神楽殿・御柱が主でない／神紋の幕・御柱祭のロゴが主でない／その社の鳥居だとカテゴリで確かめる
 * - 本宮・秋宮・春宮は Wikimedia Commons の写真を画像で見て選んだ。前宮は条件に合う写真がなく、写真なしのまま
 * - 表紙(高島城)は触らない
 */
import { prisma } from "../src/lib/prisma";
import { uploadCommonsFile } from "./lib/commons-photo";
import { findSpotInItinerary } from "./lib/spot-lookup";

const commit = process.argv.includes("--commit");
const ITINERARY_ID = "42bf6bf1-2b3a-476f-bc6c-d79c2bc4c107";
const BLOB_PREFIX = "official-suwa-20261117";

const TARGETS: { spotName: string; fileTitle: string }[] = [
  { spotName: "諏訪大社 上社本宮", fileTitle: "Suwa shrine Otorii.JPG" },
  { spotName: "諏訪大社 下社秋宮", fileTitle: "Suwa-taisha, Shimosha Akimiya, torii.jpg" },
  { spotName: "諏訪大社 下社春宮", fileTitle: "Suwa-taisha, Shimosha Harumiya, torii.jpg" },
];

const cleanAuthor = (a: string | null | undefined) => (a ? a.replace(/~commonswiki$/i, "").trim() : a);

async function main() {
  const it = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { id: true, title: true, status: true, thumbnailUrl: true } });
  if (!it) throw new Error("しおりが見つかりません");
  console.log(`■ ${it.title} (${it.status}) 表紙=${it.thumbnailUrl}(変えない)`);

  for (const t of TARGETS) {
    const spot = await findSpotInItinerary(ITINERARY_ID, { spotName: t.spotName });
    const existing = await prisma.photo.count({ where: { spotId: spot.id } });
    if (existing !== 0) {
      console.log(`  - ${t.spotName}: 既に写真が${existing}枚あるためスキップ`);
      continue;
    }
    console.log(`  - ${t.spotName} (spotId=${spot.id}) <- File:${t.fileTitle}`);
    if (!commit) continue;

    const uploaded = await uploadCommonsFile(t.fileTitle, t.spotName, BLOB_PREFIX);
    if (!uploaded) throw new Error(`${t.spotName}: Commonsからの取得・ライセンス確認に失敗しました(File:${t.fileTitle})`);
    const author = cleanAuthor(uploaded.credit.author);
    await prisma.photo.create({
      data: {
        spotId: spot.id,
        url: uploaded.url,
        caption: t.spotName,
        sourceUrl: uploaded.credit.sourceUrl,
        author,
        license: uploaded.credit.license,
        licenseUrl: uploaded.credit.licenseUrl,
      },
    });
    console.log(`    書き込みました -> ${uploaded.url} (${author} / ${uploaded.credit.license})`);
  }

  if (!commit) console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
}
main().finally(() => prisma.$disconnect());
