/**
 * 承認待ち15本の見直しのうち、見直し・両担当OK済みの4本(#1近江八幡・#2日田・#3津和野・#5杵築)の
 * 承認待ち→公開。
 *
 * ユーザーの言葉「この16本を公開して」(企画運営の画面、2026-11-24 05:4xごろJST)を受け、
 * 対象のうちこの4本を公開する。本文・スポット・写真は変えない。
 *
 * 管理者サイトの承認操作(approveItinerary, src/lib/actions.ts)と同じ内容をスクリプトで行う:
 * status→published、reviewedAt→現在時刻、reviewedByAdminId→管理者、rejectionReason→null、
 * admin_audit_logに記録。公開の前に、itinerary-audit.tsと同じやり方で日程の整合(ずれ0件)を確認する。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261124-pending15-four.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261124-pending15-four.ts --commit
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
      const legs = s.transitLegs;
      const legSum = legs.reduce((sum, l) => sum + (l.transitDurationMin ?? 0), 0);
      const arriveMin = s.visitTime ? minutesOf(s.visitTime) : null;
      if (prevDepartMin !== null && legs.length > 0 && arriveMin !== null) {
        const expected: number = prevDepartMin + legSum;
        if (expected !== arriveMin) {
          const eh = String(Math.floor(expected / 60)).padStart(2, "0");
          const em = String(expected % 60).padStart(2, "0");
          console.log(`  [ずれ][${label}] Day${d.dayNumber} ${s.name}: 期待=${eh}:${em} 実際=${hm(s.visitTime!)}`);
          mismatches++;
        }
      }
      if (arriveMin !== null && s.stayDurationMin !== null) {
        prevDepartMin = arriveMin + s.stayDurationMin;
      } else {
        prevDepartMin = null;
      }
    }
  }
  console.log(`[audit][${label}] ずれ: ${mismatches}件`);
  return mismatches;
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const targets = [
    { id: "c11e9dff-0397-486c-b42e-49c3d3b6924c", label: "#1近江八幡" },
    { id: "597de6fa-205e-48ac-b805-558c50b5a069", label: "#2日田" },
    { id: "cf2d028e-098e-46e2-937e-5eea3f98805a", label: "#3津和野" },
    { id: "40405b21-488b-47e3-bd3c-2398d67e4a23", label: "#5杵築" },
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
    await prisma.$transaction(async (tx) => {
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
          detail: { title: t.title, note: "ユーザー指示(企画運営relay 2026-11-24 05:4xごろJST、「この16本を公開して」)により公開" },
        },
      });
    });
    console.log(`  COMMITTED: [${t.label}] ${t.title}`);
  }
}

main().finally(() => prisma.$disconnect());
