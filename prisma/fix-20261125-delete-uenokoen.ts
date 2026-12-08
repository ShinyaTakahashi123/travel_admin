/**
 * ユーザーの指示(企画運営relay 2026-11-25 08:5xごろJST)「上野公園散歩削除して」を受けての削除。
 * 対象は a425b8fb-b399-4aab-91c6-312fb9aa849e(上野公園散歩、承認待ち)の1本だけ。
 * 中身がテスト用の仮の文字だけ(#9として見つかったが、しおりの内容として直せる実体がなく、
 * 企画運営に無修正で報告済み)であることを企画運営がユーザーに説明したうえでの指示。
 *
 * 管理者サイトの削除操作(deleteItineraryAsAdmin, src/lib/actions.ts)と同じ内容をスクリプトで行う:
 * status→deleted、限定公開リンクの3項目をnullに、admin_audit_logに記録。
 * DBから行(スポット・日など)を消すことはしない。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-delete-uenokoen.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-delete-uenokoen.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";
const ITINERARY_ID = "a425b8fb-b399-4aab-91c6-312fb9aa849e";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUnique({
    where: { id: ITINERARY_ID },
    select: { id: true, title: true, status: true },
  });
  if (!it) throw new Error(`しおりが見つかりません(id=${ITINERARY_ID})。書き込みを止めます`);
  console.log(`[確認] ${it.id} title=${it.title} status=${it.status}`);
  if (it.status !== "pending") throw new Error(`statusが承認待ちではありません(今は${it.status})。書き込みを止めます`);

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。対象1本・status=pendingを確認しました。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    const updated = await tx.itinerary.update({
      where: { id: ITINERARY_ID },
      data: { status: "deleted", sharedLinkTokenHash: null, sharedLinkCreatedAt: null, sharedLinkConsentAt: null },
      select: { title: true },
    });
    await tx.adminAuditLog.create({
      data: {
        adminId: ADMIN_ID,
        action: "delete",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: { title: updated.title, note: "ユーザー指示(企画運営relay 2026-11-25 08:5xごろJST、「上野公園散歩削除して」)により削除" },
      },
    });
  });
  console.log("\n削除しました(status=deleted)。");
}
main().finally(() => prisma.$disconnect());
