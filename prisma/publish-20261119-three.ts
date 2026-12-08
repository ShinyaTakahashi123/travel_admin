/**
 * 群馬・大分・長野の1泊2日3本(それぞれ内容確認・法務の両OK済み)の承認待ち→公開。
 *
 * ユーザーの言葉「3本とも公開する」(企画運営の画面、2026-11-19 12:52 JST)
 * を受け、企画運営からidを指定して伝えられた3本だけを対象にする。本文・スポット・写真は変えない。
 * 公開の前に、本番の中身が各下書き(sha256)と同じことを readBackAndCompare で確かめる。
 * やり方は 2026-11-19 の滋賀(0783f69e)公開時(prisma/publish-20261119-shiga.ts)と同じ。
 *
 * 管理者サイトの承認操作(approveItinerary, src/lib/actions.ts)と同じ内容をスクリプトで行う:
 * status→published、reviewedAt→現在時刻、reviewedByAdminId→管理者、rejectionReason→null、
 * admin_audit_logに記録。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261119-three.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261119-three.ts --commit
 */
import { readFileSync } from "node:fs";
import { prisma } from "../src/lib/prisma";
import { validateDraftShape } from "./lib/draft-schema";
import { sha256OfFile } from "./lib/draft-checker";
import { readBackAndCompare } from "./lib/draft-register-lib";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";

const TARGETS = [
  {
    id: "3ebf1220-f175-435c-a823-bb58775d8364",
    draft: "prisma/drafts/20261118-gunma-shima-onsen-v9-ce95e529.json",
    sha: "ce95e5298c5429257b54a101afcfa69c420ea65cfca5c8c20b652a78fed73687",
    label: "群馬",
  },
  {
    id: "a5d3b5a7-14f2-402e-a3b8-784fd824fc59",
    draft: "prisma/drafts/20261119-oita-1night.json",
    sha: "932048d6366317b8f8f58a14fd58676970b93119ebd74c5aea7b45ae4ccb4492",
    label: "大分",
  },
  {
    id: "544d7b56-ea2f-4a06-b47a-56c787c367bc",
    draft: "prisma/drafts/20261118-nagano-zenkoji-shibuonsen.json",
    sha: "48970fcf38d7602c33c9aea3425ff17da3800ee02865935452df05f0ea866612",
    label: "長野",
  },
];

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const admin = await prisma.admin.findUnique({ where: { id: ADMIN_ID } });
  if (!admin) throw new Error("管理者アカウントが見つかりません: " + ADMIN_ID);

  const checked: { id: string; title: string; label: string }[] = [];
  for (const t of TARGETS) {
    const sha = sha256OfFile(t.draft);
    if (sha !== t.sha) throw new Error(`[${t.label}] 下書きのsha256が違います: ${sha}`);
    const draft = validateDraftShape(JSON.parse(readFileSync(t.draft, "utf8")));

    const it = await prisma.itinerary.findUnique({
      where: { id: t.id },
      select: { id: true, title: true, status: true, isCopy: true, plannerAccount: { select: { isOfficial: true } } },
    });
    if (!it) throw new Error(`[${t.label}] しおりが見つかりません: ${t.id}`);
    if (it.status !== "pending") throw new Error(`[${t.label}] status=${it.status}、pendingではありません`);
    if (it.isCopy) throw new Error(`[${t.label}] コピーしたしおりのため承認できません`);
    console.log(`[OK] [${t.label}] ${it.id} -> ${it.title} (status=${it.status}, isOfficial=${it.plannerAccount.isOfficial})`);

    const diffs = await readBackAndCompare(t.id, draft);
    if (diffs.length > 0) {
      diffs.forEach((d) => console.log("  差: " + d));
      throw new Error(`[${t.label}] 本番の中身が下書きと ${diffs.length}件 違います。公開しません`);
    }
    console.log(`[OK] [${t.label}] 本番の中身は下書き ${t.sha.slice(0, 8)} と同じです(差 0件)`);
    checked.push({ id: it.id, title: it.title, label: t.label });
  }

  if (!COMMIT) return console.log(`\n確認モードです。対象${checked.length}本とも承認待ちで、下書きと一致しています。--commit で公開します。`);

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
          detail: { title: t.title, note: "ユーザー指示(企画運営relay 2026-11-19 12:52)により公開" },
        },
      });
    });
    console.log(`  COMMITTED: [${t.label}] ${t.title}`);
  }
}

main().finally(() => prisma.$disconnect());
