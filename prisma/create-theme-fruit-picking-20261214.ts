/**
 * テーマ「味覚狩り」(fruit-picking) を本番に作る
 * (2026-12-14 企画運営の依頼。ユーザー「いちご狩りのテーマを作って」(20時台)。制作補助2)
 *  - 条件はタグ「味覚狩り」だけ(既存の castle と同じ形。目的タグは使わない)
 *  - image_url /themes/theme-fruit-picking.svg、seasons winter・spring、display_order はいちばん後ろ、status published
 *  - 紹介文(INTRO)は法務のOKの文。OKが届くまで空のままにし、空なら --commit しない
 *
 * 使い方: npm run prod -- npx tsx prisma/create-theme-fruit-picking-20261214.ts          (確認モード。書き込まない)
 *         npm run prod -- npx tsx prisma/create-theme-fruit-picking-20261214.ts --commit (書き込む)
 */
import { prisma } from "../src/lib/prisma";
import { themeWhereInputFromIds } from "../src/lib/theme-query";

const COMMIT = process.argv.includes("--commit");

const NAME = "味覚狩り";
const SLUG = "fruit-picking";
const IMAGE = "/themes/theme-fruit-picking.svg";
const SEASONS = ["winter", "spring"];
const TAG_NAME = "味覚狩り";
// 法務 OK 52da06b4 の文(1字も変えない)
const INTRO =
  "季節の果物を、農園で自分の手でとる旅。いちご狩りを中心に、近くの名所とあわせて回るモデルコースを集めました。受付の期間や予約のしかたは農園ごとに違い、年によっても変わるので、出かける前に農園の案内で確かめましょう。観光農園の外の畑には入らないようにしましょう。";

async function main() {
  console.log(COMMIT ? "【書き込みモード】" : "【確認モード】書き込みません");

  const dup = await prisma.theme.findMany({ where: { OR: [{ slug: SLUG }, { name: NAME }] }, select: { slug: true, name: true } });
  if (dup.length > 0) throw new Error(`同じ slug・名前のテーマがもうある: ${JSON.stringify(dup)}`);

  const tag = await prisma.tag.findUniqueOrThrow({ where: { name: TAG_NAME } });
  const last = await prisma.theme.aggregate({ _max: { displayOrder: true } });
  const order = (last._max.displayOrder ?? -1) + 1;

  const its = await prisma.itinerary.findMany({
    where: { ...themeWhereInputFromIds([tag.id], []), isCopy: false },
    select: { id: true, title: true },
    orderBy: { title: "asc" },
  });
  console.log(`\n作るテーマ: name=${NAME} slug=${SLUG} image_url=${IMAGE} seasons=${SEASONS.join(",")} display_order=${order} status=published`);
  console.log(`条件: タグ「${TAG_NAME}」(${tag.id})、目的タグなし`);
  console.log(`紹介文: ${INTRO || "（まだ空。法務のOKの文を待つ）"}${INTRO ? `（${[...INTRO].length}字）` : ""}`);
  console.log(`\nこのテーマに出る公開中のしおり（コピーでないもの）: ${its.length}本`);
  for (const i of its) console.log(`  ${i.id.slice(0, 8)} ${i.title}`);
  if (its.length < 3) throw new Error("3本に足りない");

  if (!COMMIT) return;
  if (!INTRO) throw new Error("紹介文が空なので書き込みません");

  const t = await prisma.theme.create({
    data: {
      name: NAME,
      slug: SLUG,
      intro: INTRO,
      imageUrl: IMAGE,
      seasons: SEASONS,
      displayOrder: order,
      status: "published",
      tags: { create: [{ tagId: tag.id }] },
    },
    include: { tags: { include: { tag: true } }, purposeTags: true },
  });
  const ok =
    t.name === NAME && t.slug === SLUG && t.intro === INTRO && t.imageUrl === IMAGE &&
    JSON.stringify(t.seasons) === JSON.stringify(SEASONS) && t.status === "published" &&
    t.tags.length === 1 && t.tags[0].tag.name === TAG_NAME && t.purposeTags.length === 0;
  console.log(`\n→ 作った: id ${t.id} display_order=${t.displayOrder} tags=${t.tags.map((x) => x.tag.name)} 目的タグ=${t.purposeTags.length}`);
  console.log(ok ? "→ 読み戻し一致" : "→ ⚠ 読み戻しが一致しない");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
