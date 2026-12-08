/**
 * 案C 01-01・01-02(公開済み)の題名の書き方を直す。
 * ユーザー決定「題名の書き方を直す(おすすめ)」(企画運営の画面、2026-11-20 16:3xごろJST、relay-log origin/main 16f21482)。
 * 「【日数】」「〇〇モデルコース｜」を外し、地名と行き先だけにする(itinerary-rules 9章の新しい形)。
 * 本文・スポット・写真・URL(id)は変えない。法務・内容確認2のOKを得てから実行する。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-planc-0101-0102-title.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-planc-0101-0102-title.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const TARGETS = [
  {
    id: "0965e8b0-f98d-4b46-85dc-497be587c7ee",
    before: "【1泊2日】北海道登別・洞爺湖 モデルコース｜洞爺湖の遊覧船・有珠山ロープウェイ・登別地獄谷",
    after: "登別・洞爺湖 洞爺湖の遊覧船・有珠山ロープウェイ・登別地獄谷",
  },
  {
    id: "5cfe9548-1579-4af3-8f0a-a7851615dc34",
    before: "【日帰り】北海道登別温泉 モデルコース｜登別地獄谷・閻魔堂・登別伊達時代村",
    after: "登別温泉 登別地獄谷・閻魔堂・登別伊達時代村",
  },
];

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  for (const t of TARGETS) {
    const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: t.id }, select: { title: true, status: true } });
    if (it.status !== "published") throw new Error(`[${t.id}] statusがpublishedではありません(今: ${it.status})`);
    if (it.title !== t.before) {
      console.log(`\n[ずれ] 今のtitle(${t.id}):\n`, it.title);
      throw new Error(`[${t.id}] titleが想定と違います。書き込みを止めます`);
    }
    console.log(`[OK] ${t.id}\n  今: ${it.title}\n  直す: ${t.after}`);
  }

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  for (const t of TARGETS) {
    await prisma.itinerary.update({ where: { id: t.id }, data: { title: t.after } });
    console.log(`  COMMITTED: ${t.id} -> ${t.after}`);
  }
}
main().finally(() => prisma.$disconnect());
