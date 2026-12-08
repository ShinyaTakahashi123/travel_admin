/**
 * 四国八十八か所シリーズ3・4・10・11(いずれも見直し・内容確認・法務の両OK済み)の承認待ち→公開。
 *
 * ユーザーの言葉「この21本を公開して」(企画運営の画面、2026-11-24 01:50ごろJST、
 * relay-log origin/main c09b72d8)を受け、対象のうち四国八十八か所の4本
 * (シリーズ3 ba669bf2・シリーズ4 fcd98df3・シリーズ10 af26590b・シリーズ11 db56a312)
 * を公開する。本文・スポット・写真は変えない。
 *
 * 管理者サイトの承認操作(approveItinerary, src/lib/actions.ts)と同じ内容をスクリプトで行う:
 * status→published、reviewedAt→現在時刻、reviewedByAdminId→管理者、rejectionReason→null、
 * admin_audit_logに記録。公開の前に、itinerary-audit.tsと同じやり方で日程の整合(ずれ0件)を確認する。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261124-shikoku-four.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261124-shikoku-four.ts --commit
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

  const pendingAll = await prisma.itinerary.findMany({
    where: { status: "pending" },
    select: { id: true, title: true, isCopy: true, plannerAccount: { select: { isOfficial: true } } },
  });

  const prefixes = [
    { prefix: "ba669bf2", label: "シリーズ3" },
    { prefix: "fcd98df3", label: "シリーズ4" },
    { prefix: "af26590b", label: "シリーズ10" },
    { prefix: "db56a312", label: "シリーズ11" },
  ];

  const checked: { id: string; title: string; label: string }[] = [];
  let totalMismatches = 0;
  for (const p of prefixes) {
    const it = pendingAll.find((x) => x.id.startsWith(p.prefix));
    if (!it) throw new Error(`[${p.label}] 承認待ちの中に見つかりません(prefix=${p.prefix})`);
    if (it.isCopy) throw new Error(`[${p.label}] コピーしたしおりのため承認できません`);
    if (!it.plannerAccount.isOfficial) throw new Error(`[${p.label}] 公式アカウントではありません`);
    console.log(`[OK] [${p.label}] ${it.id} -> ${it.title}`);
    totalMismatches += await auditOne(it.id, p.label);
    checked.push({ id: it.id, title: it.title, label: p.label });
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
          detail: { title: t.title, note: "ユーザー指示(企画運営relay 2026-11-24 01:50ごろJST、「この21本を公開して」)により公開" },
        },
      });
    });
    console.log(`  COMMITTED: [${t.label}] ${t.title}`);
  }
}

main().finally(() => prisma.$disconnect());
