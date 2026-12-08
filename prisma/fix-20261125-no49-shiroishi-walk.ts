/**
 * 公開中 No49 船岡・白石(cd4c9aac)の2日目の最後のスポット(延命寺)のメモ:
 * 「白石駅まで歩いて約6分」→「約10分」(延命寺→白石駅 node5822682261 は 690m、ceil(690/75)=10分)。
 * 依頼: 企画運営・内容確認1(2026-11-25)。地域17 の法務・内容確認1 の OK のあとに書き込む。
 * 時刻・滞在・座標・ほかのスポットは変えない。メモの「約6分」が1か所だけあることを確かめてから直す。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-no49-shiroishi-walk.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-no49-shiroishi-walk.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ID_PREFIX = "cd4c9aac";
const BEFORE = "白石駅まで歩いて約6分";
const AFTER = "白石駅まで歩いて約10分";

function hm(d: Date | null) {
  return d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "null";
}

async function main() {
  const rows = await prisma.$queryRaw<{ id: string }[]>`SELECT id::text AS id FROM itinerary WHERE id::text LIKE ${ID_PREFIX + "%"}`;
  if (rows.length !== 1) throw new Error(`id ${ID_PREFIX} の行が ${rows.length} 件`);
  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: rows[0].id } });
  console.log("itinerary:", it.id, it.title, it.status);
  const days = await prisma.day.findMany({
    where: { itineraryId: it.id },
    orderBy: { dayNumber: "asc" },
    include: { spots: { orderBy: { orderNo: "asc" } } },
  });
  const day2 = days.find((d) => d.dayNumber === 2);
  if (!day2) throw new Error("2日目がない");
  for (const s of day2.spots) console.log(`  [${s.orderNo}] ${hm(s.visitTime)} ${s.stayDurationMin}分 ${s.name}`);
  const last = day2.spots[day2.spots.length - 1];
  console.log("\n最後のスポット:", last.id, last.name);
  console.log("memo(前):", last.memo);
  const memo = last.memo ?? "";
  const count = memo.split(BEFORE).length - 1;
  if (count !== 1) throw new Error(`「${BEFORE}」が ${count} 件(1件のはず)`);
  // ほかのスポットに同じ文がないことも確かめる
  const others = days.flatMap((d) => d.spots).filter((s) => s.id !== last.id && (s.memo ?? "").includes("約6分"));
  console.log("ほかのスポットで「約6分」を含むもの:", others.map((s) => s.name));
  const next = memo.replace(BEFORE, AFTER);
  console.log("memo(後):", next);
  if (!COMMIT) {
    console.log("\n確認モード: 書き込みません(1件: spot", last.id, ")");
    return;
  }
  const r = await prisma.spot.updateMany({ where: { id: last.id, memo }, data: { memo: next } });
  if (r.count !== 1) throw new Error(`更新が ${r.count} 件`);
  const after = await prisma.spot.findUniqueOrThrow({ where: { id: last.id } });
  console.log("\n書き込みました。読み戻し:", after.memo === next ? "一致" : "不一致", hm(after.visitTime), after.stayDurationMin, after.lat, after.lng);
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
