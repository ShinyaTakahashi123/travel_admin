/**
 * category="water" の見直し(続き)。企画運営relay 2026-11-25 11:5xごろJST、
 * ユーザー指示「水辺の種類の追加の5件も直して」。内容確認2が挙げた、先の86件からは
 * 外れていた5件(「そのまま(water)」105件の中から見つかったそろえ漏れ)。
 * categoryだけを直し、ほかの列は変えない。
 */
import { prisma } from "../src/lib/prisma";
import * as fs from "fs";
import * as path from "path";

const COMMIT = process.argv.includes("--commit");

const TARGETS: { id: string; newCategory: string }[] = [
  { id: "38f3b6b9-e1da-4ddc-83ef-3f6ea5961545", newCategory: "onsen" }, // 上湯・川原湯共同浴場
  { id: "c4fb030f-19ae-4317-aef6-431f6a591452", newCategory: "townscape" }, // 小野川沿いの町並み
  { id: "308b2326-e68b-4546-be9b-057332242ef4", newCategory: "park" }, // 山中湖花の都公園
  { id: "f08f0233-df6e-4521-8e09-c4a4c2ff3e46", newCategory: "museum" }, // 田沢湖クニマス未来館
  { id: "212a86f9-447e-4a4e-9ca9-c614b7470b51", newCategory: "view" }, // 由良川橋梁
];

const BACKUP_PATH = path.join(__dirname, "..", "..", "docs", "content", "20261125-placemaster-water-category-backup-5.json");

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");
  console.log(`対象: ${TARGETS.length}件`);
  if (TARGETS.length !== 5) throw new Error(`対象は5件のはずですが${TARGETS.length}件です。止めます`);

  const ids = TARGETS.map((t) => t.id);
  const rows = await prisma.placeMaster.findMany({
    where: { id: { in: ids } },
    select: { id: true, name: true, category: true },
  });
  if (rows.length !== TARGETS.length) {
    throw new Error(`対象${TARGETS.length}件に対し、実際に見つかったのは${rows.length}件でした。止めます`);
  }
  const byId = new Map(rows.map((r) => [r.id, r]));
  for (const t of TARGETS) {
    const r = byId.get(t.id);
    if (!r) throw new Error(`id=${t.id}が見つかりません。止めます`);
    if (r.category !== "water") throw new Error(`id=${t.id}(${r.name})は今category=${r.category}でwaterではありません。止めます`);
    console.log(`[対象] ${t.id} ${r.name}: water -> ${t.newCategory}`);
  }
  console.log(`[OK] 対象${TARGETS.length}件すべて今category=water、新しい値は表のとおりです`);

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  const backup = {
    note: "category=water → 各直す案への変更前の記録(企画運営relay 2026-11-25、ユーザー指示「水辺の種類の追加の5件も直して」。5件分)",
    at: new Date().toISOString(),
    items: TARGETS.map((t) => ({ id: t.id, name: byId.get(t.id)!.name, categoryBefore: "water", categoryAfter: t.newCategory })),
  };
  fs.writeFileSync(BACKUP_PATH, JSON.stringify(backup, null, 2) + "\n", "utf-8");
  console.log(`[記録] ${BACKUP_PATH} に書き込み前の値を保存しました`);

  await prisma.$transaction(
    async (tx) => {
      for (const t of TARGETS) {
        await tx.placeMaster.update({ where: { id: t.id }, data: { category: t.newCategory } });
      }
    },
    { timeout: 15000 },
  );
  console.log(`\n書き込みました(${TARGETS.length}件)。`);
}
main().finally(() => prisma.$disconnect());
