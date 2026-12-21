/**
 * 72-01(赤目四十八滝)・57-02(八幡平)・58-01(最上川)の、承認待ち→公開。
 *
 * ユーザーの言葉「すべてOKです」(企画運営の画面、2026-12-21 09:02ごろJST。
 * 企画運営の質問「公開を待っている次の8本を、本番に公開してよいですか？」への答え)を受け、
 * 企画運営からidを指定して伝えられた、このうちの3本だけを対象にする。本文・スポット・写真は変えない。
 *
 * 管理者サイトの承認操作(approveItinerary, src/lib/actions.ts)と同じ内容をスクリプトで行う:
 * status→published、reviewedAt→現在時刻、reviewedByAdminId→管理者、rejectionReason→null、
 * admin_audit_logに記録。やり方は prisma/publish-20261125-no67.ts と同じ。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261221-three.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261221-three.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";

const TARGETS = [
  { id: "3c0d34dd-7199-41c1-866e-ff9de21df932", label: "72-01 赤目四十八滝" },
  { id: "d4e7f101-3695-42ec-8e40-10ced6f28851", label: "57-02 八幡平" },
  { id: "437ac422-0e07-4605-8e2f-c23a22955de9", label: "58-01 最上川" },
];

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const checked: { id: string; title: string; label: string }[] = [];
  for (const t of TARGETS) {
    const it = await prisma.itinerary.findUnique({
      where: { id: t.id },
      select: { id: true, title: true, status: true, isCopy: true, plannerAccount: { select: { isOfficial: true } } },
    });
    if (!it) throw new Error(`[${t.label}] しおりが見つかりません: ${t.id}`);
    if (it.status !== "pending") throw new Error(`[${t.label}] status=${it.status}、pendingではありません`);
    if (it.isCopy) throw new Error(`[${t.label}] コピーしたしおりのため承認できません`);
    if (!it.plannerAccount.isOfficial) throw new Error(`[${t.label}] 公式アカウントではありません`);
    console.log(`[OK] [${t.label}] ${it.id} -> ${it.title}`);
    checked.push({ id: it.id, title: it.title, label: t.label });
  }

  if (!COMMIT) return console.log(`\n確認モードです。対象${checked.length}本とも承認待ち・公式アカウント・コピーでないことを確認しました。--commit で公開します。`);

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
          detail: { title: t.title, note: "ユーザー指示(企画運営relay 2026-12-21 09:02ごろJST、「すべてOKです」)により公開" },
        },
      });
    });
    console.log(`  COMMITTED: [${t.label}] ${t.title}`);
  }
}

main().finally(() => prisma.$disconnect());
