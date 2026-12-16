/**
 * 興福寺の「覆いのない五重塔」写真(663highland Kofukuji12st5s3200.jpg、
 * Daderot Five-storied Pagoda DSC07497.jpg)が、0c542f79以外にも4本の公開中
 * しおりで使われていたための直し(2026-12-16、しおりえ(企画運営)の依頼・法務2の見直し)。
 * 五重塔は2023年7月から素屋根で覆われ、修理は2031年3月までの予定のため、
 * 今は見られない姿(itinerary-rules.md 289(5))。
 *
 * - 4本とも、該当の写真の行を削除(替えの写真は足さない)
 * - 6ac70480: 表紙(thumbnailUrl)がこの写真と同じだったため、同じしおりの
 *   唐招提寺の写真(Naokijp、CC BY-SA 4.0、人物・字なしを画像で確認済み)に差し替え
 *   (薬師寺の写真は人物がはっきり写っているため採用せず)
 * - c97e2205: 猿沢池のメモに「興福寺の五重塔を水面に映す眺めは『猿沢池の月』として
 *   南都八景の一つに数えられています」とあり、今は見られない眺めであるため、
 *   0c542f79の興福寺のメモと同じ言い方で一文を足す(企画運営2026-12-16指示)
 * - a37b8c79・5ffdffa6は、メモに素屋根の記載がすでにある/五重塔への言及がないため変更なし
 */
import { prisma } from "../src/lib/prisma";
import { findSpotInItinerary } from "./lib/spot-lookup";

const COMMIT = process.argv.includes("--commit");

const SARUSAWA_FROM = "興福寺の五重塔を水面に映す眺めは「猿沢池の月」として南都八景の一つに数えられています。";
const SARUSAWA_TO = SARUSAWA_FROM + "五重塔は今、修理のため覆いの中にあります。";

const TARGETS: { itinPrefix: string; photoId: string; spotName: string }[] = [
  { itinPrefix: "6ac70480", photoId: "a3e59436-b56d-4aed-8198-6685ca37187f", spotName: "興福寺" },
  { itinPrefix: "a37b8c79", photoId: "12f0847d-3d47-4c42-bba5-3ab0f17edabc", spotName: "興福寺" },
  { itinPrefix: "5ffdffa6", photoId: "ed21d34b-342b-46a0-87c2-c3177fe8eac5", spotName: "奈良公園" },
  { itinPrefix: "c97e2205", photoId: "1871dc1e-0905-44b9-9819-f8091efdd21b", spotName: "奈良公園" },
];

const NEW_THUMBNAIL_6AC70480 =
  "https://wcusx5jx7xunweql.public.blob.vercel-storage.com/batch2/%25E5%2594%2590%25E6%258B%259B%25E6%258F%2590%25E5%25AF%25BA-i5oKiPmz9dApvXwbgoGudsa16UTr76.jpg";

async function itinIdByPrefix(prefix: string): Promise<string> {
  const rows: any[] = await prisma.$queryRawUnsafe(`select id::text from itinerary where id::text like '${prefix}%'`);
  if (rows.length !== 1) throw new Error(`${prefix}: しおりIDの特定に失敗(${rows.length}件)`);
  return rows[0].id;
}

async function main() {
  console.log("■ 写真の削除(4行)");
  for (const t of TARGETS) {
    const itinId = await itinIdByPrefix(t.itinPrefix);
    const spot = await findSpotInItinerary(itinId, { spotName: t.spotName });
    const photo = await prisma.photo.findUnique({ where: { id: t.photoId } });
    if (!photo || photo.spotId !== spot.id) throw new Error(`${t.itinPrefix}: 対象写真がスポットと一致しません`);
    const totalBefore = await prisma.photo.count({ where: { spot: { day: { itineraryId: itinId } } } });
    console.log(`  ${itinId.slice(0, 8)} [${t.spotName}] photoId=${t.photoId} (${photo.author}/${photo.license}) 全体${totalBefore}→${totalBefore - 1}枚`);
  }

  console.log("\n■ 6ac70480 表紙の差し替え");
  const itin6ac = await itinIdByPrefix("6ac70480");
  const toshodaiji = await prisma.photo.findFirst({ where: { url: NEW_THUMBNAIL_6AC70480 } });
  if (!toshodaiji) throw new Error("差し替え先の写真(唐招提寺)が見つかりません");
  const it6ac = await prisma.itinerary.findUnique({ where: { id: itin6ac }, select: { thumbnailUrl: true } });
  console.log(`  旧: ${it6ac?.thumbnailUrl}`);
  console.log(`  新: ${NEW_THUMBNAIL_6AC70480} (唐招提寺、Naokijp、CC BY-SA 4.0)`);

  console.log("\n■ c97e2205 猿沢池メモの直し");
  const itinC97 = await itinIdByPrefix("c97e2205");
  const sarusawa = await findSpotInItinerary(itinC97, { spotName: "猿沢池" });
  if (!sarusawa.memo?.includes(SARUSAWA_FROM)) throw new Error("猿沢池のメモ文言が想定外です");
  console.log(`  直前: ...${sarusawa.memo}`);
  const newMemo = sarusawa.memo.replace(SARUSAWA_FROM, SARUSAWA_TO);
  console.log(`  直後: ...${newMemo}`);

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。法務2のOK・企画運営の【書き込み可】のあと --commit を付けて実行してください。");
    return;
  }

  await prisma.$transaction(async (tx) => {
    for (const t of TARGETS) {
      await tx.photo.delete({ where: { id: t.photoId } });
    }
    await tx.itinerary.update({ where: { id: itin6ac }, data: { thumbnailUrl: NEW_THUMBNAIL_6AC70480 } });
    await tx.spot.update({ where: { id: sarusawa.id }, data: { memo: newMemo } });
  });
  console.log("COMMITTED");
}
main().finally(() => prisma.$disconnect());
