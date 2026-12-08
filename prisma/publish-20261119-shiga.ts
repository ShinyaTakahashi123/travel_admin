/**
 * 滋賀の1泊2日(内容確認2・法務2済み、PlaceMaster済み)の承認待ち→公開。特集への追加はしない。
 *
 * ユーザーの言葉「滋賀を公開して」(企画運営の画面、2026-11-19 01:01 JST)
 * を受け、企画運営からidを指定して伝えられた1本だけを対象にする。本文・スポット・写真は変えない。
 * 公開の前に、本番の中身が下書き(sha256 3dd5bb40…)と同じことを readBackAndCompare で確かめる。
 *
 * 管理者サイトの承認操作(approveItinerary, src/lib/actions.ts)と同じ内容をスクリプトで行う:
 * status→published、reviewedAt→現在時刻、reviewedByAdminId→管理者、rejectionReason→null、
 * admin_audit_logに記録。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261119-shiga.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261119-shiga.ts --commit
 */
import { readFileSync } from "node:fs";
import { prisma } from "../src/lib/prisma";
import { validateDraftShape } from "./lib/draft-schema";
import { sha256OfFile } from "./lib/draft-checker";
import { readBackAndCompare } from "./lib/draft-register-lib";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";
const TARGET_ID = "0783f69e-734f-46a3-b70b-02cfca173602";
const DRAFT = "prisma/drafts/20261118-shiga-1night.json";
const DRAFT_SHA = "3dd5bb406ac4731562da4ed1cf100d1947e482875242db4a6b6847ea9565d3b6";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const sha = sha256OfFile(DRAFT);
  if (sha !== DRAFT_SHA) throw new Error(`下書きのsha256が違います: ${sha}`);
  const draft = validateDraftShape(JSON.parse(readFileSync(DRAFT, "utf8")));

  const admin = await prisma.admin.findUnique({ where: { id: ADMIN_ID } });
  if (!admin) throw new Error("管理者アカウントが見つかりません: " + ADMIN_ID);

  const it = await prisma.itinerary.findUnique({
    where: { id: TARGET_ID },
    select: { id: true, title: true, status: true, isCopy: true, plannerAccount: { select: { isOfficial: true } } },
  });
  if (!it) throw new Error("しおりが見つかりません: " + TARGET_ID);
  if (it.status !== "pending") throw new Error(`status=${it.status}、pendingではありません`);
  if (it.isCopy) throw new Error("コピーしたしおりのため承認できません");
  console.log(`[OK] ${it.id} -> ${it.title} (status=${it.status}, isOfficial=${it.plannerAccount.isOfficial})`);

  const diffs = await readBackAndCompare(TARGET_ID, draft);
  if (diffs.length > 0) {
    diffs.forEach((d) => console.log("  差: " + d));
    throw new Error(`本番の中身が下書きと ${diffs.length}件 違います。公開しません`);
  }
  console.log(`[OK] 本番の中身は下書き ${DRAFT_SHA.slice(0, 8)} と同じです(差 0件)`);

  if (!COMMIT) return console.log("\n確認モードです。--commit で公開します。");

  await prisma.$transaction(async (tx) => {
    await tx.itinerary.update({
      where: { id: TARGET_ID },
      data: { status: "published", reviewedAt: new Date(), reviewedByAdminId: ADMIN_ID, rejectionReason: null },
    });
    await tx.adminAuditLog.create({
      data: {
        adminId: ADMIN_ID,
        action: "approve",
        targetType: "itinerary",
        targetId: TARGET_ID,
        detail: { title: it.title, note: "ユーザー指示(企画運営relay 2026-11-19 01:01)により公開" },
      },
    });
  });
  console.log(`  COMMITTED: ${it.title}`);
}

main().finally(() => prisma.$disconnect());
