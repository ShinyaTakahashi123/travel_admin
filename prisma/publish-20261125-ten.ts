/**
 * ユーザーの言葉「この10本を公開して」(企画運営relay 2026-11-25 11:3xごろJST)を受けての公開。
 * 対象はこの10本のうち、案C以外の5本(那須・伊豆長岡・館山・明日香・うきは、いずれも
 * 承認待ち15本の見直し済み)。案Cの5本(赤穂・坂越、柳川・大川・八女、清里と神代桜、
 * 神代桜とわに塚の桜、白州と尾白川渓谷)は別途publish-plan-c.tsで公開する。
 * つくば(625bdb23)・村上(7a436512)はこの指示の対象外。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261125-ten.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261125-ten.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";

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

  const targets = [
    { id: "df7271d1-8bcb-4e05-a142-bb33e425fce1", label: "#10那須" },
    { id: "0ba3c742-ad3f-41e9-b5a9-164713022713", label: "#11伊豆長岡" },
    { id: "57126c5e-52ef-4b79-b3ff-1216c57bb7d8", label: "#12館山" },
    { id: "14a5c98b-444e-4431-8997-f4694aa19afe", label: "#13明日香" },
    { id: "21141835-bf8c-4fd1-ac60-65d389545d30", label: "#14うきは" },
  ];

  const checked: { id: string; title: string; label: string }[] = [];
  let totalMismatches = 0;
  for (const t of targets) {
    const it = await prisma.itinerary.findUnique({
      where: { id: t.id },
      select: { id: true, title: true, status: true, isCopy: true, plannerAccount: { select: { isOfficial: true } } },
    });
    if (!it) throw new Error(`[${t.label}] 見つかりません(id=${t.id})`);
    if (it.status !== "pending") throw new Error(`[${t.label}] status=${it.status}で、承認待ちではありません。公開を止めます`);
    if (it.isCopy) throw new Error(`[${t.label}] コピーしたしおりのため承認できません`);
    if (!it.plannerAccount.isOfficial) throw new Error(`[${t.label}] 公式アカウントではありません`);
    console.log(`[OK] [${t.label}] ${it.id} -> ${it.title}`);
    totalMismatches += await auditOne(it.id, t.label);
    checked.push({ id: it.id, title: it.title, label: t.label });
  }
  if (totalMismatches > 0) throw new Error(`時刻のずれが${totalMismatches}件あります。公開を止めます`);

  if (!COMMIT) return console.log(`\n確認モードです。対象${checked.length}本とも承認待ち・公式アカウント・時刻のずれなしです。--commit で公開します。`);

  for (const t of checked) {
    await prisma.$transaction(
      async (tx) => {
        await tx.itinerary.update({
          where: { id: t.id },
          data: { status: "published", reviewedAt: new Date(), reviewedByAdminId: ADMIN_ID, rejectionReason: null },
        });
        await tx.adminAuditLog.create({
          data: {
            adminId: ADMIN_ID,
            action: "approve",
            targetType: "itinerary",
            targetId: t.id,
            detail: { title: t.title, note: "ユーザー指示(企画運営relay 2026-11-25 11:3xごろJST、「この10本を公開して」)により公開" },
          },
        });
      },
      { timeout: 15000 },
    );
    console.log(`  COMMITTED: [${t.label}] ${t.title}`);
  }
}

main().finally(() => prisma.$disconnect());
