/**
 * docs/specs/20261215-feature-season-order.md（制作が担当する2点）
 * 1. 公開日(publishedAt)が空の3つ(winter-onsen-1paku2nichi・yukimatsuri-fuyukeshiki・
 *    hatsumode-daytrip)に、実際に公開した日を入れる。
 *    3つはいずれも prisma/publish-winter-ozu-yokote.ts の同じトランザクションで
 *    draft→published にした(2026-11-02)。その実行時刻は、以降その行が触られていない
 *    winter-onsen-1paku2nichi の現在の updatedAt に残っているはずなので、それを読み取って
 *    3つ共通の公開日時として使う(hatsumode-daytrip は後日タイトル等が変わり updatedAt が
 *    上書きされているため、自分の updatedAt は使わない)。
 * 2. 紅葉の3つ(november-3renkyu-koyo・kyoto-koyo・tokyo-daytrip-koyo)に、
 *    出す時期 displayFromMonth=9・displayToMonth=11 を入れる。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-feature-season-order.ts
 *   登録モード: npm run prod -- npx tsx prisma/fix-feature-season-order.ts --commit
 */
import { prisma } from "../src/lib/prisma";

require("../scripts/assert-db-target.cjs");

const PUBLISHED_AT_SLUGS = ["winter-onsen-1paku2nichi", "yukimatsuri-fuyukeshiki", "hatsumode-daytrip"];
const REFERENCE_SLUG = "winter-onsen-1paku2nichi"; // この updatedAt を3つ共通の公開日時として使う

const KOYO_SLUGS = ["november-3renkyu-koyo", "kyoto-koyo", "tokyo-daytrip-koyo"];
const KOYO_FROM = 9;
const KOYO_TO = 11;

async function main() {
  const commit = process.argv.includes("--commit");
  console.log(commit ? "登録モードで実行します" : "確認モードで実行します（DBには書き込みません）");

  const publishedAtFeatures = await prisma.feature.findMany({
    where: { slug: { in: PUBLISHED_AT_SLUGS } },
  });
  if (publishedAtFeatures.length !== PUBLISHED_AT_SLUGS.length) {
    throw new Error("公開日を入れる3つのうち、見つからないslugがあります");
  }

  const reference = publishedAtFeatures.find((f) => f.slug === REFERENCE_SLUG);
  if (!reference) throw new Error("基準slugが見つかりません");
  const newPublishedAt = reference.updatedAt;

  console.log(`\n■ 公開日(publishedAt)を入れる（基準: ${REFERENCE_SLUG} のupdatedAt = ${newPublishedAt.toISOString()}）`);
  for (const f of publishedAtFeatures) {
    if (f.publishedAt !== null) {
      console.log(`  ${f.slug}: publishedAtが既に入っています(${f.publishedAt.toISOString()})。想定外のため中止します`);
      throw new Error(`${f.slug}: publishedAtが空ではありません`);
    }
    console.log(`  ${f.slug}: 前=なし / 後=${newPublishedAt.toISOString()}（参考: createdAt=${f.createdAt.toISOString()}, updatedAt=${f.updatedAt.toISOString()}）`);
  }

  const koyoFeatures = await prisma.feature.findMany({ where: { slug: { in: KOYO_SLUGS } } });
  if (koyoFeatures.length !== KOYO_SLUGS.length) {
    throw new Error("紅葉の3つのうち、見つからないslugがあります");
  }

  console.log(`\n■ 出す時期(displayFromMonth/displayToMonth)を入れる（${KOYO_FROM}〜${KOYO_TO}月）`);
  for (const f of koyoFeatures) {
    if (f.displayFromMonth !== null || f.displayToMonth !== null) {
      console.log(`  ${f.slug}: 既に時期が入っています(${f.displayFromMonth}〜${f.displayToMonth})。想定外のため中止します`);
      throw new Error(`${f.slug}: displayFromMonth/displayToMonthが空ではありません`);
    }
    console.log(`  ${f.slug}: 前=なし(いつでも) / 後=${KOYO_FROM}〜${KOYO_TO}月`);
  }

  if (!commit) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  await prisma.$transaction(async (tx) => {
    for (const f of publishedAtFeatures) {
      await tx.feature.update({ where: { id: f.id }, data: { publishedAt: newPublishedAt } });
    }
    for (const f of koyoFeatures) {
      await tx.feature.update({ where: { id: f.id }, data: { displayFromMonth: KOYO_FROM, displayToMonth: KOYO_TO } });
    }
  });
  console.log(`\n書き込みました。publishedAt: ${publishedAtFeatures.length}件 / 出す時期: ${koyoFeatures.length}件`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
