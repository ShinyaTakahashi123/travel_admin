/**
 * ユーザーの言葉「この11本を公開して」(企画運営relay 2026-11-25 09:00ごろJST)を受けての公開。
 * 対象は次の11本のうち、No67(7b5c9cec、高田城址公園と春日山城跡 1泊2日)を除いた10本。
 * No67は、公開前点検(wt-plan-c-run/check-draft.ts)で座標のDMS?疑いの⚠が出たため、
 * 企画運営の指示により今回は対象から外し、下書きを直したうえで3人の再OKを待つ(2026-11-25)。
 *
 * 案C 7本(becc4e1d・ba822eb9・90ffc286・20af30e7・123ceee5・8e0fa3d9・0fea3666)
 * +見直し済み3本(212c78fa内子・f3aebd60竹田・30eed95e関宿伊賀上野)。本文・スポット・写真は変えない。
 *
 * 管理者サイトの承認操作(approveItinerary, src/lib/actions.ts)と同じ内容をスクリプトで行う
 * (publish-20261124-pending15-four.tsと同じやり方)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261125-eleven.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261125-eleven.ts --commit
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
    { id: "0fea3666-d216-4afb-a7b9-0194f5225737", label: "佐久島" },
    { id: "becc4e1d-e484-4861-aea1-748c6e8385d8", label: "高田城址公園" },
    { id: "ba822eb9-513c-47ec-ae6a-d847dc801399", label: "春日山城跡と五智" },
    { id: "90ffc286-854b-44bd-9b75-aed9ceefb5a6", label: "赤穂" },
    { id: "20af30e7-1013-4d6e-90bb-28d40f7b2e9b", label: "花巻温泉郷と江刺" },
    { id: "123ceee5-90b4-4e6c-b52a-b150ae5c1308", label: "花巻" },
    { id: "8e0fa3d9-9051-45a4-b53a-c3ebcfb22c87", label: "江刺" },
    { id: "212c78fa-7224-4b15-9a65-dc3846057584", label: "内子" },
    { id: "f3aebd60-a063-428c-9965-905dc72e5e8c", label: "竹田" },
    { id: "30eed95e-f07a-4b4d-baab-e760aaff0394", label: "関宿・伊賀上野" },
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
          detail: { title: t.title, note: "ユーザー指示(企画運営relay 2026-11-25 09:00ごろJST、「この11本を公開して」)により公開。No67は対象外" },
        },
      });
    });
    console.log(`  COMMITTED: [${t.label}] ${t.title}`);
  }
}

main().finally(() => prisma.$disconnect());
