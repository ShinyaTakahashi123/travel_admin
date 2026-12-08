/**
 * 「遠回り」直し(docs/specs/20261128-detour-fix.md、しおりえ(制作補助)担当)。
 * 対象: ceb2a9a1「輪島朝市で買い物、千年続く朝市文化にふれる能登日帰りプラン」1日目(差24.5km)。
 *
 * もとの並び(1輪島朝市→2總持寺祖院→3道の駅千枚田ポケットパーク→4白米千枚田→5輪島塗会館)は、
 * 總持寺祖院(南西)と千枚田(北東)を輪島市街の両側に行ったり来たりする形になっていた。
 * 行き先・滞在は変えず、1番目と2番目(輪島朝市・總持寺祖院)を入れ替えるだけで、
 * 總持寺祖院(南西)→輪島朝市(市街)→千枚田側(北東)の一方向の並びになり、戻りが無くなる。
 * 3〜5番目(道の駅千枚田・白米千枚田・輪島塗会館)の並びは変えない。
 *
 * 差(km)の確認:
 *   (1)一覧と同じ計算(空港・戻りの区間を含まない): もとの並び51.05km／最短(並べ替え自由)26.52km／
 *      差24.53km(報告の24.5kmと一致)
 *   (2)企画運営2026-11-28指摘により、入口(のと里山空港)・帰り(同空港)の点を固定して数え直し:
 *      もとの並び(空港を含む)74.38km／最短(空港を固定し、間の5か所を並べ替え自由)57.78km／差16.60km
 *      → 5km以上のため、直す対象のまま
 *      直した並び(空港を含む)62.74km(最短との差4.96kmまで縮小。昼食11:30〜13:30・最後の出発
 *      15:00〜17:00の決まりを守ったまま、これ以上は縮められない。(2)の最短の並び
 *      (總持寺祖院→輪島朝市→輪島塗会館→白米千枚田→道の駅千枚田)は、昼食が最後から2番目に
 *      なってしまい決まりに合わないため採用できない)
 *
 * 区間はすべてmeasure-route(car)で測り直した(2026-11-28、OSRM、PC全体のロック・控え経由):
 *   總持寺祖院→輪島朝市: 19405m・1760.1秒→ceil30分+5=35分(もとの輪島朝市→總持寺祖院と同じ35分)
 *   輪島朝市→道の駅千枚田ポケットパーク: 11886m・1118.2秒→ceil19分+5=24分(もとは總持寺祖院からの40分)
 *   白米千枚田→輪島塗会館: 10563m・1002.6秒→ceil17分+5=22分(もとは20分。並びは変わらないが測り直し)
 *   参考(DBには保存されない、メモの文のみ): のと里山空港→總持寺祖院 23013m・1904.8秒→ceil32分+5=37分、
 *     輪島塗会館→のと里山空港 16841m・1488秒→ceil25分+5=30分
 *
 * 時刻: 總持寺祖院 9:10(滞在75、もとのまま)→35分→輪島朝市 11:00(滞在90、もとのまま)→24分→
 *   道の駅千枚田ポケットパーク(昼食) 12:54(滞在60、もとのまま。11:30〜13:30の内)→3分(歩き、もとのまま)→
 *   白米千枚田 13:57(滞在60、もとのまま)→22分→輪島塗会館 15:19(滞在70、もとのまま、出発16:29は15:00〜17:00の内)
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。本文の中身(事実の説明)は変えない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-detour-ceb2a9a1.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const DESCRIPTION_FROM = "日本三大朝市の一つとされる輪島朝市。新鮮な海産物や地元の工芸品が並ぶ、千年以上続くとされる朝市文化を体験したあとは、總持寺祖院や白米千枚田、輪島塗会館も訪ね歩くプランです。";
const DESCRIPTION_TO = "總持寺祖院や白米千枚田、輪島塗会館を訪ね歩きながら、新鮮な海産物や地元の工芸品が並ぶ、日本三大朝市の一つとされる輪島朝市で、千年以上続くとされる朝市文化も体験するプランです。";

const ITINERARY_ID_PREFIX = "ceb2a9a1";
const DAY1_ID = "c3e04cfa-0484-4fae-b8cd-27ae788efaff";
const ASAICHI = "69082635-aec3-44db-bde0-21abf4e8faaa";
const SOJI = "11878f0b-345b-4e36-85f3-1dff89db40b2";
const LUNCH = "6b569a72-e931-429a-93cb-1d5cfc6a9103";
const SENMAIDA = "5a8060ae-2c1d-4808-bb10-30071e5700d5";
const NURIWAN = "be22b798-ff85-41b0-9d2f-8dce53c83b35";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk" | "car"; min: number };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null as string | null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [SOJI]:
    "のと里山空港の近くでレンタカーを借りて、車でおよそ37分、輪島の旅は總持寺祖院から始まります。曹洞宗の中心となる2つの大本山の一つで、今も全国に1万6千を超える系列の寺院があるとされています。法堂や山門など16棟の建物が、国の重要文化財に指定されています。座禅を体験できる修行の場としても知られています。能登半島地震の被害を受け、現在も復旧の工事が進められていますが、拝観は限定的に受け入れられています。拝観の際は、立ち入りが制限されている場所に入らず、能登の道路情報も出かける前に確かめておきましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。見学を終えたら、車で35分ほど、輪島朝市へ向かいましょう。",
  [ASAICHI]:
    "總持寺祖院から車で35分ほど、次に訪れるのは出張輪島朝市です。輪島の朝市は、平安時代の神社の祭礼に伴う物々交換がその起源とも伝えられ、千年以上続くとされる、日本三大朝市の一つともいわれてきました。かつては本町通りに、新鮮な海産物や地元の農産物、輪島塗などの工芸品を商う露店がずらりと並び、威勢のいい呼び込みの声が響く、輪島の顔ともいえる存在でした。令和6年(2024)の能登半島地震のあと、朝市は輪島市宅田町の商業施設に場所を移し、規模を縮めながらも営業が続けられており、本来の通りでの再建を目指した歩みも進められています。開催場所や時間は変わることがありますので、お出かけ前に公式の案内で確かめましょう。地震や大雨のあと、道路の通行止めや復旧の工事が続いているところもあるので、出かける前に道路の情報を確かめ、復旧に取り組む地域の人たちの迷惑にならないようにしましょう。輪島に息づく朝市の心意気を、応援の気持ちとともに感じてみましょう。見学を終えたら、車で24分ほど、道の駅千枚田ポケットパークへ向かいましょう。",
  [LUNCH]:
    "輪島朝市から車で24分ほど、お昼は道の駅千枚田ポケットパークで食事をとりましょう。日本海を望むレストハウスで、棚田米のおにぎりや、トビウオの出汁を使ったあごだしうどんなど、地元の食材を使った料理が楽しめます。窓の外に広がる海を眺めながら、ゆっくりと食事を楽しみましょう。お腹を満たしたら、歩いて白米千枚田へ向かいましょう。",
  [NURIWAN]:
    "白米千枚田から車で22分ほど、旅の最後に訪れるのは輪島塗会館です。輪島塗の歴史や、完成までに120を超える工程を踏む製作の様子を紹介する展示施設です。1階の売店では、椀や箸、皿など、職人の手による輪島塗の品々を見て回ることができます。開館の状況は、出かける前に公式の案内で確かめましょう。見学を終えたら、車でのと里山空港へ戻り、レンタカーを返しましょう。",
  // SENMAIDAはメモの変更なし(前後の並びが変わらないため)
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: SOJI, h: 9, m: 10, stay: 75, legs: [] },
  { id: ASAICHI, h: 11, m: 0, stay: 90, legs: [{ mode: "car", min: 35 }] },
  { id: LUNCH, h: 12, m: 54, stay: 60, legs: [{ mode: "car", min: 24 }] },
  { id: SENMAIDA, h: 13, m: 57, stay: 60, legs: [{ mode: "walk", min: 3 }] },
  { id: NURIWAN, h: 15, m: 19, stay: 70, legs: [{ mode: "car", min: 22 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;
  const itinerary = await prisma.itinerary.findUniqueOrThrow({ where: { id: itineraryId }, select: { title: true, description: true } });
  if (itinerary.description !== DESCRIPTION_FROM) throw new Error(`説明文がもとの想定と違います: ${itinerary.description}`);

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [ASAICHI, SOJI, LUNCH, SENMAIDA, NURIWAN];
  if (day.spots.map((s) => s.id).join() !== expectedIds.join()) throw new Error(`1日目の構成が想定と違います: ${day.spots.map((s) => s.id).join()}`);

  const byId = new Map(day.spots.map((s) => [s.id, s]));
  console.log("=== もとの並び ===");
  for (const s of day.spots) {
    console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${s.transitLegs.map((l) => l.transitMode + l.transitDurationMin).join("+") || "-"}`);
  }

  console.log("\n=== 直したあとの並び ===");
  let prevEnd = -1;
  for (const p of DAY1) {
    const s = byId.get(p.id)!;
    const st = p.h * 60 + p.m;
    const legMin = p.legs.reduce((a, l) => a + l.min, 0);
    console.log(
      `${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")}-${String(Math.floor((st + p.stay) / 60)).padStart(2, "0")}:${String((st + p.stay) % 60).padStart(2, "0")} ${p.legs.map((l) => l.mode + l.min).join("+") || "-"}${prevEnd < 0 ? "" : ` (前から${st - prevEnd}分・移動${legMin}分${st - prevEnd !== legMin ? " ⚠不一致" : ""})`} ${s.name}（もと orderNo=${s.orderNo} ${hm(s.visitTime)} 滞在${s.stayDurationMin}）${s.stayDurationMin !== p.stay ? " ⚠滞在が変わっている" : ""}`
    );
    prevEnd = st + p.stay;
  }

  console.log("\n=== 説明文 ===");
  console.log(`もと: ${itinerary.description}`);
  console.log(`直後: ${DESCRIPTION_TO}`);

  console.log("\n=== 直したメモ ===");
  for (const [id, m] of Object.entries(MEMO)) console.log(`■ ${byId.get(id)!.name}\n${m}\n`);

  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const [id, m] of Object.entries(MEMO)) if (m.includes(w)) console.log(`⚠ ${byId.get(id)!.name}: 「${w}」があります`);
  }

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。");
    return;
  }

  const items = DAY1.map((p) => ({
    id: p.id,
    data: { ...timeLegs(p.h, p.m, p.stay, p.legs), ...(MEMO[p.id] !== undefined ? { memo: MEMO[p.id] } : {}) },
  }));
  await prisma.$transaction(async (tx) => {
    await tx.itinerary.update({ where: { id: itineraryId }, data: { description: DESCRIPTION_TO } });
    await setDaySpotOrder(DAY1_ID, items as never, { tx });
  });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
