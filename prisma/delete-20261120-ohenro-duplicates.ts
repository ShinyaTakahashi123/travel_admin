/**
 * 四国八十八か所の承認待ちのうち、重なる古い短い版3本を削除(status="deleted")。
 * docs/specs/20261120-shikoku88-review.md
 *
 * ユーザーの言葉「消してよくて」(企画運営relay 2026-11-20 03:33ごろ)を受けた、
 * 企画運営からの伝達(2026-11-20)。対象の3本は、残る11本（1〜88番が順に1回ずつ）と
 * 札所が重なる、お寺だけの古い短い版。
 *
 * 管理者サイトの削除操作(deleteItineraryAsAdmin, src/lib/actions.ts)と同じ内容を
 * スクリプトで行う: status→deleted、限定公開リンク関連をnullに、admin_audit_logに記録。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/delete-20261120-ohenro-duplicates.ts
 *   本登録     : npm run prod -- npx tsx prisma/delete-20261120-ohenro-duplicates.ts --commit
 *
 * 実行結果(2026-11-20、本番、--commit): 3本とも status=deleted に変更済み。確認済み。
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";

const TARGETS = [
  { id: "34eb33a1", label: "22〜26番" },
  { id: "14e1c69b", label: "38〜39番" },
  { id: "8f2be8d8", label: "72〜77番" },
];

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const admin = await prisma.admin.findUnique({ where: { id: ADMIN_ID } });
  if (!admin) throw new Error("管理者アカウントが見つかりません: " + ADMIN_ID);

  const pendingAll = await prisma.itinerary.findMany({
    where: { status: "pending" },
    select: { id: true, title: true, status: true, isCopy: true, _count: { select: { days: true } } },
  });

  const checked: { id: string; title: string; label: string }[] = [];
  for (const t of TARGETS) {
    const matches = pendingAll.filter((p) => p.id.startsWith(t.id));
    if (matches.length !== 1) throw new Error(`[${t.label}] id前方一致 ${t.id} の該当が${matches.length}件です(1件のはず)`);
    const it = matches[0];
    console.log(`[OK] [${t.label}] ${it.id} -> ${it.title} (status=${it.status}, days=${it._count.days})`);
    checked.push({ id: it.id, title: it.title, label: t.label });
  }

  if (!COMMIT) return console.log(`\n確認モードです。対象${checked.length}本とも pending です。--commit で status=deleted にします。`);

  for (const t of checked) {
    await prisma.$transaction(async (tx) => {
      const updated = await tx.itinerary.update({
        where: { id: t.id },
        data: { status: "deleted", sharedLinkTokenHash: null, sharedLinkCreatedAt: null, sharedLinkConsentAt: null },
        select: { title: true },
      });
      await tx.adminAuditLog.create({
        data: {
          adminId: ADMIN_ID,
          action: "delete",
          targetType: "itinerary",
          targetId: t.id,
          detail: { title: updated.title, note: "ユーザー指示(企画運営relay 2026-11-20 03:33)により、重なる古い短い版を削除" },
        },
      });
    });
    console.log(`  COMMITTED: [${t.label}] ${t.title} (${t.id})`);
  }
}

main().finally(() => prisma.$disconnect());
