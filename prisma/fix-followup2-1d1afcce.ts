/**
 * 別件の直し その2(docs/specs/20261208-followup-fix2.md、しおりえ(制作補助)担当)。
 * 対象: 1d1afcce「仙台城跡と瑞鳳殿」1日目。瑞鳳殿・仙台朝市・大崎八幡宮に、車で行くときの
 * 駐車の文がなかった(仙台城跡・仙台市博物館・定禅寺通りには既にある)。
 *
 * itinerary-rules.md(駐車場の決まり): 公式に「駐車場あり」とあるときは名前どおりに
 * 「駐車場があります」と書き、公式ページを出典に付ける(台数・料金・無料は書かない)。
 * 公式の案内が見つからないときは「車で行くときは、停められる場所を公式の案内で
 * 確かめましょう。」と書く。文の位置は、メモの最後(お参りの一文があるときはその前)。
 *
 * - 瑞鳳殿: 公式(https://zuihoden.com/info/ 、2026-12-08 web-fetchで確認)「瑞鳳殿正面入口
 *   左手に第一駐車場(無料)がございます。」→名前(第一駐車場)を使い、「車は瑞鳳殿正面入口
 *   左手の第一駐車場に止めましょう。」(無料は書かない)。お参りの一文の前に入れる。
 * - 仙台朝市: 公式(sendaiasaichi.com/access、2026-12-08 web-fetchで確認)には、朝市自体の
 *   駐車場はなく、周辺の有料駐車場(新仙台駅前ビル駐車場・和光パーキング)の案内のみだった。
 *   朝市そのものの公式の案内に駐車場の記載がないため、決まりの文(「車で行くときは、停め
 *   られる場所を公式の案内で確かめましょう。」)にした。お参りの一文はないので、メモの最後
 *   (結びの後)に入れる。内容確認2・法務2 12/8指摘: 最初の版は「見学を終えたら、車で定禅寺
 *   通りへ向かいましょう。」の後ろに入れていたため、定禅寺通りの駐車の話に読めた。瑞鳳殿・
 *   大崎八幡宮と同じ並びにそろえ、「活気を感じましょう。」の直後(結びの前)に移した。
 * - 大崎八幡宮: 公式サイトはある(https://www.oosaki-hachiman.or.jp/ 、「oosaki」のつづり。
 *   法務2 12/8確認)が、交通案内(/traffic/)・境内案内(/keidai/)のどちらにも駐車場の記載が
 *   ない。決まりの文にした。お参りの一文の前に入れる。
 *
 * 並び・時刻・区間は変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-followup2-1d1afcce.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "1d1afcce";
const ZUIHODEN = "ac5d2c0b-6ea3-494e-aabc-fb53b7f94c69";
const ASAICHI = "19f769b5-e68b-4d0e-a5df-908a80303d8e";
const OSAKI_HACHIMANGU = "1187e42d-7d4d-4361-a563-7e3594edcee5";

const EDITS: { id: string; name: string; from: string; to: string }[] = [
  {
    id: ZUIHODEN,
    name: "瑞鳳殿",
    from: "杉木立に包まれた石段を上ると、極彩色の彫刻や金具で飾られた御殿が姿を現します。政宗公と家臣たちが眠る場所ですので、静かに拝観しましょう。",
    to: "杉木立に包まれた石段を上ると、極彩色の彫刻や金具で飾られた御殿が姿を現します。車は瑞鳳殿正面入口左手の第一駐車場に止めましょう。政宗公と家臣たちが眠る場所ですので、静かに拝観しましょう。",
  },
  {
    id: ASAICHI,
    name: "仙台朝市",
    from: "威勢の良い呼び声が響く、杜の都の台所の活気を感じましょう。見学を終えたら、車で定禅寺通りへ向かいましょう。",
    to: "威勢の良い呼び声が響く、杜の都の台所の活気を感じましょう。車で行くときは、停められる場所を公式の案内で確かめましょう。見学を終えたら、車で定禅寺通りへ向かいましょう。",
  },
  {
    id: OSAKI_HACHIMANGU,
    name: "大崎八幡宮",
    from: "絢爛たる雰囲気を今に伝えています。今も祈りが続く聖地ですので、境内では静かに、敬意をもってお参りしましょう。",
    to: "絢爛たる雰囲気を今に伝えています。車で行くときは、停められる場所を公式の案内で確かめましょう。今も祈りが続く聖地ですので、境内では静かに、敬意をもってお参りしましょう。",
  },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);

  const results: { id: string; name: string; before: string; after: string }[] = [];
  for (const e of EDITS) {
    const spot = await prisma.spot.findUniqueOrThrow({ where: { id: e.id } });
    if (spot.name !== e.name) throw new Error(`想定と違うスポットです: ${spot.name}`);
    const memo = spot.memo ?? "";
    if (!memo.includes(e.from)) throw new Error(`${e.name}: もとの文がメモの中に見つかりません(本番がすでに変わっている可能性があります)`);
    results.push({ id: e.id, name: e.name, before: memo, after: memo.replace(e.from, e.to) });
  }

  for (const r of results) {
    console.log(`=== ${r.name} もとのメモ ===`);
    console.log(r.before);
    console.log(`\n=== ${r.name} 直したメモ ===`);
    console.log(r.after);
    for (const w of ["ください", "おすすめ", "よいでしょう"]) {
      if (r.after.includes(w)) console.log(`⚠ ${r.name}: 「${w}」があります`);
    }
    console.log();
  }

  if (!COMMIT) {
    console.log("確認モードです。--commit で書き込みます。");
    return;
  }

  await prisma.$transaction(results.map((r) => prisma.spot.update({ where: { id: r.id }, data: { memo: r.after } })));
  console.log("書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
