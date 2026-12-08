/**
 * ユーザーの言葉「この8本を公開して」(企画運営relay 2026-11-25 17:0xごろJST)のうち、
 * つくば(625bdb23)を公開する。案Cの7本はpublish-plan-c.tsで別途公開。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261125-tsukuba.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261125-tsukuba.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";
const ITINERARY_ID = "625bdb23-f36e-489d-afd9-e3c8f85041e7";

function hm(d: Date) {
  return `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
}
function minutesOf(d: Date) {
  return d.getUTCHours() * 60 + d.getUTCMinutes();
}

async function auditOne(itineraryId: string, label: string) {
  const days = await prisma.day.findMany({
    where: { itineraryId },
    orderBy: { dayNumber: "asc" },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  let mismatches = 0;
  for (const d of days) {
    let prevDepartMin: number | null = null;
    for (const s of d.spots) {
      const legSum = s.transitLegs.reduce((sum, l) => sum + (l.transitDurationMin ?? 0), 0);
      const arriveMin = s.visitTime ? minutesOf(s.visitTime) : null;
      if (prevDepartMin !== null && s.transitLegs.length > 0 && arriveMin !== null) {
        const expected: number = prevDepartMin + legSum;
        if (expected !== arriveMin) {
          console.log(`  [ずれ][${label}] Day${d.dayNumber} ${s.name}: 期待=${String(Math.floor(expected / 60)).padStart(2, "0")}:${String(expected % 60).padStart(2, "0")} 実際=${hm(s.visitTime!)}`);
          mismatches++;
        }
      }
      prevDepartMin = arriveMin !== null && s.stayDurationMin !== null ? arriveMin + s.stayDurationMin : null;
    }
  }
  console.log(`[audit][${label}] ずれ: ${mismatches}件`);
  return mismatches;
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUnique({
    where: { id: ITINERARY_ID },
    select: { id: true, title: true, status: true, isCopy: true, plannerAccount: { select: { isOfficial: true } } },
  });
  if (!it) throw new Error("見つかりません");
  if (it.status !== "pending") throw new Error(`status=${it.status}で、承認待ちではありません。公開を止めます`);
  if (it.isCopy) throw new Error("コピーしたしおりのため承認できません");
  if (!it.plannerAccount.isOfficial) throw new Error("公式アカウントではありません");
  console.log(`[OK] ${it.id} -> ${it.title}`);

  const mismatches = await auditOne(it.id, "つくば");
  if (mismatches > 0) throw new Error(`時刻のずれが${mismatches}件あります。公開を止めます`);

  if (!COMMIT) return console.log("\n確認モードです。承認待ち・公式アカウント・時刻のずれなしです。--commit で公開します。");

  await prisma.$transaction(
    async (tx) => {
      await tx.itinerary.update({
        where: { id: ITINERARY_ID },
        data: { status: "published", reviewedAt: new Date(), reviewedByAdminId: ADMIN_ID, rejectionReason: null },
      });
      await tx.adminAuditLog.create({
        data: {
          adminId: ADMIN_ID,
          action: "approve",
          targetType: "itinerary",
          targetId: ITINERARY_ID,
          detail: { title: it.title, note: "ユーザー指示(企画運営relay 2026-11-25 17:0xごろJST、「この8本を公開して」)により公開" },
        },
      });
    },
    { timeout: 15000 },
  );
  console.log(`  COMMITTED: ${it.title}`);
}
main().finally(() => prisma.$disconnect());
