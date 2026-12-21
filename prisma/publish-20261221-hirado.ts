/**
 * 60-01(長崎・平戸と生月、大バエ灯台・川内峠)の、承認待ち→公開。
 *
 * ユーザーの言葉「すべてお願いします」(企画運営の画面、2026-12-21 15:08ごろJST。
 * 企画運営の質問「長崎(平戸・生月)のしおりを、本番に公開してよいですか？」への答え)を受け、
 * 企画運営からidを指定して伝えられた1本を対象にする。本文・スポット・写真は変えない。
 * 法務2による登録後の照合(差0)は済み。
 *
 * 管理者サイトの承認操作(approveItinerary, src/lib/actions.ts)と同じ内容をスクリプトで行う:
 * status→published、reviewedAt→現在時刻、reviewedByAdminId→管理者、rejectionReason→null、
 * admin_audit_logに記録。やり方は prisma/publish-20261125-no67.ts と同じ。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261221-hirado.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261221-hirado.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";
const ITINERARY_ID = "a579a0cd-cfb0-4e8b-9d05-5b0c42a067bb";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUnique({
    where: { id: ITINERARY_ID },
    select: { id: true, title: true, status: true, isCopy: true, plannerAccount: { select: { isOfficial: true } } },
  });
  if (!it) throw new Error("見つかりません。公開を止めます");
  if (it.status !== "pending") throw new Error(`statusが承認待ちではありません(今は${it.status})。公開を止めます`);
  if (it.isCopy) throw new Error("コピーしたしおりのため公開できません");
  if (!it.plannerAccount.isOfficial) throw new Error("公式アカウントではありません");
  console.log(`[OK] ${it.id} -> ${it.title}`);

  if (!COMMIT) return console.log("\n確認モードです。対象1本・承認待ち・公式アカウントです。--commit で公開します。");

  await prisma.$transaction(async (tx) => {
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
        detail: { title: it.title, note: "ユーザー指示(企画運営relay 2026-12-21 15:08ごろJST、「すべてお願いします」)により公開" },
      },
    });
  });
  console.log("\n公開しました。");
}
main().finally(() => prisma.$disconnect());
