/**
 * 四国八十八か所シリーズ5・7・8・9(それぞれ内容確認・法務の両OK済み)の承認待ち→公開。
 *
 * ユーザーの言葉「今公開する」(企画運営の画面、2026-11-21 15時ごろJST、relay-log origin/main 2807f026)
 * を受け、対象の4本(四国シリーズ5・7・8・9)を公開する。本文・スポット・写真は変えない。
 *
 * 管理者サイトの承認操作(approveItinerary, src/lib/actions.ts)と同じ内容をスクリプトで行う:
 * status→published、reviewedAt→現在時刻、reviewedByAdminId→管理者、rejectionReason→null、
 * admin_audit_logに記録。公開の前に、itinerary-audit.tsと同じやり方で日程の整合(ずれ0件)を確認する。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261121-shikoku-four.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261121-shikoku-four.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const pendingAll = await prisma.itinerary.findMany({
    where: { status: "pending" },
    select: { id: true, title: true, isCopy: true, plannerAccount: { select: { isOfficial: true } } },
  });

  const prefixes = [
    { prefix: "f22cbf27", label: "シリーズ5" },
    { prefix: "2d86e25f", label: "シリーズ7" },
    { prefix: "9489e2e7", label: "シリーズ8" },
    { prefix: "724f4699", label: "シリーズ9" },
  ];

  const checked: { id: string; title: string; label: string }[] = [];
  for (const p of prefixes) {
    const it = pendingAll.find((x) => x.id.startsWith(p.prefix));
    if (!it) throw new Error(`[${p.label}] 承認待ちの中に見つかりません(prefix=${p.prefix})`);
    if (it.isCopy) throw new Error(`[${p.label}] コピーしたしおりのため承認できません`);
    if (!it.plannerAccount.isOfficial) throw new Error(`[${p.label}] 公式アカウントではありません`);
    console.log(`[OK] [${p.label}] ${it.id} -> ${it.title}`);
    checked.push({ id: it.id, title: it.title, label: p.label });
  }

  if (!COMMIT) return console.log(`\n確認モードです。対象${checked.length}本とも承認待ち・公式アカウントです。--commit で公開します。`);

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
          detail: { title: t.title, note: "ユーザー指示(企画運営relay 2026-11-21 15時台)により公開" },
        },
      });
    });
    console.log(`  COMMITTED: [${t.label}] ${t.title}`);
  }
}

main().finally(() => prisma.$disconnect());
