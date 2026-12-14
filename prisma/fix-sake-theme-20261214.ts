/**
 * 酒蔵めぐりのテーマ(sake-brewery)を公開する前の直し(2026-12-14 企画運営の決定。制作補助2)
 *  1) 625c11c9 月桂冠大倉記念館のメモに、運転する人は試飲しない一言を足す
 *  2) 87e30105 白鶴酒造資料館のメモに、運転する人は試飲しない一言を足す
 *  3) a54e45e0 から目的タグ「酒蔵・ワイナリー巡り」を外す(お酒の場所がなくなったため)
 *  4) 625c11c9 の説明文の「お酒は20歳から。」を9/28の形にする
 *
 * 使い方: npm run prod -- npx tsx prisma/fix-sake-theme-20261214.ts          (確認モード。書き込まない)
 *         npm run prod -- npx tsx prisma/fix-sake-theme-20261214.ts --commit (書き込む)
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const MEMO_FIXES = [
  {
    itineraryPrefix: "625c11c9",
    spotName: "月桂冠大倉記念館",
    from: "見学の最後には、きき酒処で試飲も楽しめます。お酒は20歳から。",
    to: "見学の最後には、きき酒処で試飲も楽しめます。お酒は20歳になってから。車を運転する方は試飲をひかえ、お土産に買って帰りましょう。",
  },
  {
    itineraryPrefix: "87e30105",
    spotName: "白鶴酒造資料館",
    from: "見学のあとは、試飲もできます。",
    to: "見学のあとは、試飲もできます。車を運転する方は試飲をひかえ、お土産に買って帰りましょう。",
  },
];
const TAG_REMOVE = { itineraryPrefix: "a54e45e0", purposeTagName: "酒蔵・ワイナリー巡り" };
// 法務の記録 6d3a48d2・企画運営の追加の指示(12/14): 625c11c9 の説明文も9/28の形にする
const DESC_FIX = {
  itineraryPrefix: "625c11c9",
  from: "お酒は20歳から。",
  to: "お酒は20歳になってから。車を運転する方は試飲をひかえましょう。",
};

async function findItinerary(prefix: string) {
  const rows: { id: string }[] = await prisma.$queryRawUnsafe(
    `select id::text as id from itinerary where id::text like $1 and status = 'published'`,
    prefix + "%"
  );
  if (rows.length !== 1) throw new Error(`itinerary ${prefix}: ${rows.length} 件`);
  return rows[0].id;
}

async function main() {
  console.log(COMMIT ? "【書き込みモード】" : "【確認モード】書き込みません");

  for (const f of MEMO_FIXES) {
    const itineraryId = await findItinerary(f.itineraryPrefix);
    const spots = await prisma.spot.findMany({ where: { name: f.spotName, day: { itineraryId } } });
    if (spots.length !== 1) throw new Error(`${f.itineraryPrefix} ${f.spotName}: ${spots.length} 件`);
    const s = spots[0];
    const memo = s.memo ?? "";
    if (memo.includes(f.to)) {
      console.log(`\n${f.itineraryPrefix} ${f.spotName}: 直し済み(変更なし)`);
      continue;
    }
    if (memo.split(f.from).length - 1 !== 1) throw new Error(`${f.itineraryPrefix} ${f.spotName}: 直す前の文が1回だけ見つからない`);
    const next = memo.replace(f.from, f.to);
    console.log(`\n${f.itineraryPrefix} ${f.spotName} (spot ${s.id})\n  前: ${memo}\n  後: ${next}`);
    if (COMMIT) {
      await prisma.spot.update({ where: { id: s.id }, data: { memo: next } });
      const back = await prisma.spot.findUniqueOrThrow({ where: { id: s.id } });
      console.log(back.memo === next ? "  → 書き込み・読み戻し一致" : "  → ⚠ 読み戻しが一致しない");
    }
  }

  {
    const id = await findItinerary(DESC_FIX.itineraryPrefix);
    const it = await prisma.itinerary.findUniqueOrThrow({ where: { id } });
    const desc = it.description ?? "";
    if (desc.includes(DESC_FIX.to)) {
      console.log(`\n${DESC_FIX.itineraryPrefix} 説明文: 直し済み(変更なし)`);
    } else {
      if (desc.split(DESC_FIX.from).length - 1 !== 1) throw new Error(`${DESC_FIX.itineraryPrefix} 説明文: 直す前の文が1回だけ見つからない`);
      const next = desc.replace(DESC_FIX.from, DESC_FIX.to);
      console.log(`\n${DESC_FIX.itineraryPrefix} 説明文\n  前: ${desc}\n  後: ${next}`);
      if (COMMIT) {
        await prisma.itinerary.update({ where: { id }, data: { description: next } });
        const back = await prisma.itinerary.findUniqueOrThrow({ where: { id } });
        console.log(back.description === next ? "  → 書き込み・読み戻し一致" : "  → ⚠ 読み戻しが一致しない");
      }
    }
  }

  const itineraryId = await findItinerary(TAG_REMOVE.itineraryPrefix);
  const tag = await prisma.purposeTag.findUniqueOrThrow({ where: { name: TAG_REMOVE.purposeTagName } });
  const before = await prisma.itineraryPurposeTag.findMany({ where: { itineraryId }, include: { purposeTag: true } });
  console.log(`\n${TAG_REMOVE.itineraryPrefix} 目的タグ 前: ${before.map((t) => t.purposeTag.name).join(" / ")}`);
  const has = before.some((t) => t.purposeTagId === tag.id);
  console.log(`  後: ${before.filter((t) => t.purposeTagId !== tag.id).map((t) => t.purposeTag.name).join(" / ")}${has ? "" : "（もう外れている）"}`);
  if (COMMIT && has) {
    await prisma.itineraryPurposeTag.delete({ where: { itineraryId_purposeTagId: { itineraryId, purposeTagId: tag.id } } });
    const after = await prisma.itineraryPurposeTag.findMany({ where: { itineraryId }, include: { purposeTag: true } });
    console.log(`  → 書き込み後: ${after.map((t) => t.purposeTag.name).join(" / ")}`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
