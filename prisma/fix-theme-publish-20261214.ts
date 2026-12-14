/**
 * テーマ「お遍路」(henro)・「酒蔵めぐり」(sake-brewery) の紹介文を法務OKの文にし、下書きから公開にする
 * (2026-12-14 企画運営の伝達。ユーザー「１と２を公開して」(19時台)・「テーマの絵を反映して」(19:58)。制作補助2)
 *  - henro の紹介文: 法務 OK adf0cb1e
 *  - sake-brewery の紹介文: 法務 OK 440d80f3・84aa92b2
 *  - image_url・ほかの列・ほかのテーマは変えない
 *
 * 使い方: npm run prod -- npx tsx prisma/fix-theme-publish-20261214.ts          (確認モード。書き込まない)
 *         npm run prod -- npx tsx prisma/fix-theme-publish-20261214.ts --commit (書き込む)
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const FIXES = [
  {
    slug: "henro",
    image: "/themes/theme-henro.svg",
    intro:
      "四国に点在する八十八か所の霊場をめぐる、祈りと歩みの旅。いくつかの札所ずつ区切って回るモデルコースをまとめました。札所はお参りの場なので、静かに過ごしましょう。このページは、四国八十八ヶ所霊場会の公式の案内ではありません。",
  },
  {
    slug: "sake-brewery",
    image: "/themes/theme-sake-brewery.svg",
    intro:
      "酒蔵の見学や、酒どころの町並みを楽しむ旅。全国の酒どころのモデルコースを集めました。お酒は20歳になってから。飲酒運転は法律で禁止されています。車・バイク・自転車を運転する方は試飲をひかえ、お土産に買って帰りましょう。",
  },
];

async function main() {
  console.log(COMMIT ? "【書き込みモード】" : "【確認モード】書き込みません");
  for (const f of FIXES) {
    const t = await prisma.theme.findUniqueOrThrow({ where: { slug: f.slug } });
    console.log(`\n${f.slug} (${t.name}, id ${t.id})`);
    console.log(`  image_url: ${t.imageUrl}${t.imageUrl === f.image ? "（予定どおり）" : " ⚠ 予定と違う: " + f.image}`);
    console.log(`  status 前: ${t.status} → 後: published`);
    console.log(`  intro 前: ${t.intro}`);
    console.log(`  intro 後: ${f.intro}`);
    if (t.imageUrl !== f.image) throw new Error(`${f.slug}: image_url が予定と違うので止めます`);
    if (COMMIT) {
      await prisma.theme.update({ where: { id: t.id }, data: { intro: f.intro, status: "published" } });
      const b = await prisma.theme.findUniqueOrThrow({ where: { id: t.id } });
      const ok = b.intro === f.intro && b.status === "published" && b.imageUrl === f.image;
      console.log(ok ? "  → 書き込み・読み戻し一致" : "  → ⚠ 読み戻しが一致しない");
    }
  }
  const all = await prisma.theme.findMany({ orderBy: { displayOrder: "asc" }, select: { slug: true, status: true } });
  console.log("\nテーマの一覧: " + all.map((x) => `${x.slug}=${x.status}`).join(", "));
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
