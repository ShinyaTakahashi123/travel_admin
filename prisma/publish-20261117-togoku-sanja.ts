/**
 * 東国三社(鹿島神宮・香取神宮・息栖神社・佐原、7d6aacfb)の承認待ち→公開。
 *
 * ユーザーの言葉「初詣の3本を公開して」(企画運営の画面、2026-11-17 08:58ごろJST)を受け、
 * 企画運営からidを指定して伝えられたこの1本だけを対象にする。本文・スポット・写真は変えない。
 *
 * 管理者サイトの承認操作(approveItinerary, src/lib/actions.ts)と同じ内容をスクリプトで行う:
 * status→published、reviewedAt→現在時刻、reviewedByAdminId→管理者、rejectionReason→null、
 * admin_audit_logに記録。対象は公式プランナーのしおりのため、承認メールの送信対象外。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261117-togoku-sanja.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261117-togoku-sanja.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";

const TARGET = { id: "7d6aacfb-606a-485e-98ea-0bdcda28670a", label: "東国三社" };

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const admin = await prisma.admin.findUnique({ where: { id: ADMIN_ID } });
  if (!admin) throw new Error("管理者アカウントが見つかりません: " + ADMIN_ID);

  const it = await prisma.itinerary.findUnique({
    where: { id: TARGET.id },
    select: { id: true, title: true, status: true, isCopy: true, plannerAccount: { select: { isOfficial: true } } },
  });
  if (!it) throw new Error(`見つかりません: ${TARGET.id}`);
  if (it.status !== "pending") throw new Error(`status=${it.status}、pendingではありません。--commitは行いません。`);
  if (it.isCopy) throw new Error("コピーしたしおりのため承認できません。");
  console.log(`[OK] ${TARGET.label} ${TARGET.id} -> ${it.title} (status=${it.status}, isOfficial=${it.plannerAccount.isOfficial})`);

  if (!COMMIT) return console.log("\n確認モードです。--commit で公開します。");

  await prisma.$transaction(async (tx) => {
    await tx.itinerary.update({
      where: { id: TARGET.id },
      data: { status: "published", reviewedAt: new Date(), reviewedByAdminId: ADMIN_ID, rejectionReason: null },
    });
    await tx.adminAuditLog.create({
      data: {
        adminId: ADMIN_ID,
        action: "approve",
        targetType: "itinerary",
        targetId: TARGET.id,
        detail: { title: it.title, note: "ユーザー指示(企画運営relay 2026-11-17 08:58ごろ「初詣の3本を公開して」)により公開" },
      },
    });
  });
  console.log(`  COMMITTED: ${TARGET.label} ${it.title}`);
  console.log("\n公開しました。");
}

main().finally(() => prisma.$disconnect());
