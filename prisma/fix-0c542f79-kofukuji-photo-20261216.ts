/**
 * 奈良(0c542f79、公開中「大仏さまと鹿に会える、奈良公園・東大寺の定番日帰りプラン」)の
 * 興福寺スポットの写真の直し(2026-12-16、しおりえ(企画運営)の依頼・法務2の見直し)。
 *
 * 興福寺の写真2枚(Kofukuji12st5s3200.jpg/663highland・CC BY-SA 4.0、
 * Five-storied Pagoda, Kofuku-ji - Nara, Japan - DSC07497.jpg/Daderot・CC0)は
 * どちらも覆いのない五重塔が写っている。五重塔は2023年7月から素屋根で覆われ、
 * 修理は2031年3月までの予定のため、今は見られない姿(itinerary-rules.md 289(5))。
 * 2枚とも削除し、写真なしのスポットにする(企画運営2026-12-16判断)。
 * 替えの写真(中金堂など)は、確認を通したうえで足す別の作業にする。
 *
 * メモ文言はすでに「五重塔は今、修理のため覆いの中にあります。」とあり、
 * 写真を外せば食い違いはなくなるため、メモは変更しない。
 */
import { prisma } from "../src/lib/prisma";
import { findSpotInItinerary } from "./lib/spot-lookup";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID_PREFIX = "0c542f79";
const TARGET_PHOTO_IDS = ["a66869f1-7b32-4827-8bf3-37d6be82983c", "4dffc7bb-b723-4d75-a1c1-3f16480b037d"];

async function main() {
  const rows: any[] = await prisma.$queryRawUnsafe(`select id::text from itinerary where id::text like '${ITINERARY_ID_PREFIX}%'`);
  if (rows.length !== 1) throw new Error(`しおりIDの特定に失敗: ${rows.length}件`);
  const itinId = rows[0].id;

  const it = await prisma.itinerary.findUnique({ where: { id: itinId }, select: { thumbnailUrl: true } });
  const spot = await findSpotInItinerary(itinId, { spotName: "興福寺" });
  if (!spot.memo?.includes("五重塔は今、修理のため覆いの中にあります。")) {
    throw new Error("想定していたメモ文言と一致しません。中身を確かめてください");
  }

  const targets = await prisma.photo.findMany({ where: { spotId: spot.id, id: { in: TARGET_PHOTO_IDS } } });
  if (targets.length !== 2) throw new Error(`対象の写真が2枚そろいません(${targets.length}枚)。中身を確かめてください`);
  console.log("■ 削除対象(2枚):");
  for (const p of targets) {
    console.log(`  id=${p.id}\n    url=${p.url}\n    author=${p.author} / ${p.license}`);
    if (it?.thumbnailUrl === p.url) {
      console.log(`    ★表紙(thumbnailUrl)と一致しています★`);
    }
  }

  console.log(`\nしおりの表紙(thumbnailUrl): ${it?.thumbnailUrl}`);
  const thumbnailMatchesTarget = targets.some((p) => p.url === it?.thumbnailUrl);
  console.log(thumbnailMatchesTarget ? "→ 表紙が削除対象の写真と一致しています。差し替えが必要です。" : "→ 表紙は削除対象の写真と一致していません。");

  const remaining = await prisma.photo.count({ where: { spotId: spot.id, id: { notIn: TARGET_PHOTO_IDS } } });
  console.log(`\n削除後に残る興福寺の写真: ${remaining}枚`);

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。法務2のOK・企画運営の【書き込み可】のあと --commit を付けて実行してください。");
    return;
  }

  await prisma.photo.deleteMany({ where: { id: { in: TARGET_PHOTO_IDS } } });
  console.log("COMMITTED: 写真2行を削除しました");
}
main().finally(() => prisma.$disconnect());
