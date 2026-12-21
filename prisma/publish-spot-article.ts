/**
 * スポット一覧(案B)試作用(docs/specs/20261221-spot-list-b.md)。PlaceMasterArticleの
 * status(draft/pending/published)を変える、制作のスクリプト(管理者の画面は作らない。
 * セキュリティ2026-12-22指摘2: 手順書の「管理者が別途publishedに変える」はDBを手で
 * 書きかえる前提になっていたため、このスクリプトに置き換えた)。
 *
 * 公開(publish)のときは、公開した日時(publishedAt)もあわせて記録する。取り下げ
 * (unpublish)のときはpublishedAtを変えずに残す(いつ最初に公開したかが分かるように)。
 *
 * 実行方法:
 *   確認モード: npx tsx prisma/publish-spot-article.ts <記事のID> <publish|unpublish|pending>
 *   登録     : 上のコマンドに --commit を付ける
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const args = process.argv.slice(2).filter((a) => a !== "--commit");
const [articleId, actionArg] = args;

const VALID_ACTIONS = ["publish", "unpublish", "pending"] as const;
type ActionArg = (typeof VALID_ACTIONS)[number];

function isValidAction(v: string | undefined): v is ActionArg {
  return Boolean(v) && (VALID_ACTIONS as readonly string[]).includes(v!);
}

function statusFor(action: ActionArg): string {
  if (action === "publish") return "published";
  if (action === "pending") return "pending";
  return "draft";
}

async function main() {
  if (!articleId || !isValidAction(actionArg)) {
    console.error(
      "使い方: npx tsx prisma/publish-spot-article.ts <記事のID> <publish|unpublish|pending> [--commit]"
    );
    process.exit(1);
  }

  const article = await prisma.placeMasterArticle.findUnique({
    where: { id: articleId },
    select: { id: true, title: true, status: true, publishedAt: true, placeMaster: { select: { name: true } } },
  });
  if (!article) throw new Error(`記事が見つかりません: ${articleId}`);

  const newStatus = statusFor(actionArg);
  console.log(
    `[確認OK] ${article.placeMaster.name}「${article.title}」: status ${article.status} → ${newStatus}`
  );
  if (actionArg === "publish" && !article.publishedAt) {
    console.log("  公開日時(publishedAt)を今の日時で記録します");
  }

  console.log(COMMIT ? "登録モードで実行します" : "確認モードで実行します（DBには書き込みません）");
  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  await prisma.placeMasterArticle.update({
    where: { id: articleId },
    data: {
      status: newStatus,
      // 最初に公開したときだけpublishedAtを立てる(取り下げ・再公開で上書きしない)
      publishedAt: actionArg === "publish" && !article.publishedAt ? new Date() : undefined,
    },
  });
  console.log(`[登録] ${article.placeMaster.name}「${article.title}」: status = ${newStatus}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
