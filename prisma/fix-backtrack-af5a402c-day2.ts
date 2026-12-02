/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: af5a402c「仙台市博物館と牛たん通り、歴史とグルメを楽しむ1泊2日」2日目 3-4-5
 * (東北大学史料館→仙台朝市→SS30展望フロア)。
 *
 * 仙台朝市(B)とSS30展望フロアの次に訪れる牛たん通り・すし通り(D)は直線約183mで隣接し、
 * 東北大学史料館(A)とSS30(C)も直線約537mで近いが、A→B→C→Dの並びでは、B・Dが近いにも
 * かかわらず間にCをはさんで戻る形になっていた。B・Cを入れ替え、史料館→SS30→仙台朝市→
 * 牛たん通りの順にした(行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-route(foot)で測り直した(2026-12-01、OSRM、PC全体のロック・控え経由。
 * 歩きは+5の補いなし):
 *   東北大学史料館→SS30展望フロア: 728m・9.7分→ceil10分
 *   SS30展望フロア→仙台朝市: 369m・4.9分→ceil5分(もとの「仙台朝市→SS30」5分と同じ区間)
 *   仙台朝市→牛たん通り・すし通り: 254m・3.4分→ceil4分
 *
 * 移動の合計(前のA・次のDを含む): もとの並び(14+5+8=27分、1015+369+623=2007m)→
 * 直した並び(10+5+4=19分、728+369+254=1351m、8分・656m縮む)
 *
 * 時刻: せんだいメディアテーク9:30(滞在70、もとのまま)→定禅寺通り10:47(滞在30)→
 *   東北大学史料館11:37(滞在35)→SS30展望フロア12:22(滞在35)→仙台朝市13:02(滞在60)→
 *   牛たん通り・すし通り14:06(滞在50)→榴岡公園15:19(滞在65、出発16:24は1泊2日の最終日
 *   (2泊以上ではない)で、決まりの15:00〜17:00の内)。昼食の時刻の枠はもう無いため確かめていない
 *   (仙台朝市の昼食は13:02〜になるが、市場の食堂のため問題ない)。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。SS30展望フロアの書き出し「仙台朝市から
 * 歩いておよそ5分」→「東北大学史料館から歩いておよそ10分」、結び「歩いておよそ8分、牛たん通り・
 * すし通りへ」→「歩いておよそ5分、仙台朝市へ」。仙台朝市の書き出し「東北大学史料館から歩いて
 * およそ14分」→「SS30から歩いておよそ5分」、結び「歩いておよそ5分、SS30の展望フロアへ」→
 * 「歩いておよそ4分、仙台駅3階の牛たん通り・すし通りへ」。本文の中身(事実の説明)は変えない。
 * 説明文には2日目の内部の順番の記載がないため変更しない。
 *
 * 【牛たん通り→榴岡公園(法務2指摘、2026-12-02)】この区間は並びの入れ替えでは触れていないが、
 * 測り直す決まりに沿って確認したところ、もとの「歩き26分」はmeasure-route(foot)で1953m・26.1分→
 * ceil27分となり、決まりの「歩き25分まで」を超えていた。JR仙石線(仙台駅→榴ケ岡駅、ひと駅)に替える。
 * 牛たん通り→仙台駅の仙石線のりば(JR仙台駅の構内、概算)はmeasure-route(foot) 309m・4.2分→
 * ceil5分。榴ケ岡駅→榴岡公園は552m・7.4分→ceil8分。
 *
 * 乗車時間・待ちは、法務2がJR東日本の公式時刻表(仙石線・仙台駅・下り、平日
 * timetables.jreast.co.jp/2612/timetable-v/264d1.html、土休日
 * timetables.jreast.co.jp/2612/timetable-v/264d2.html)で確認: 仙台→榴ケ岡は2分。仙台駅の発車は
 * 平日・土休日とも14:49・15:09・15:22。牛たん通りを14:56に出て歩き5分で15:01にホームへ、
 * 15:09発に乗り(待ち8分)、15:11に榴ケ岡着、歩き8分で15:19に榴岡公園着。
 * 区間は歩き5+待ち8(other)+電車2+歩き8=23分(もとの26分より3分短縮。25分の決まりも満たす)。
 * メモには、歩くと25分を超えるため電車にする旨だけを書き、電車の時刻は書かない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-af5a402c-day2.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "af5a402c";
const DAY2_ID = "cef5bd37-6f35-40d3-81b4-e379e4dc1d43";
const MEDIATHEQUE = "64255c90-2aff-4406-95fd-1ed1ad4646a0";
const JOZENJI = "6f76a6fd-0ac3-4ac2-90eb-2ee8b1ab1043";
const SHIRYOKAN = "3b69fd08-86bb-4d55-8e52-749a95d4f317";
const ASAICHI = "4d8e8f66-fa4f-43c5-a593-e9d6d23ede2a";
const SS30 = "a81107c0-d39d-454b-98ad-72cdebf68532";
const GYUTAN = "8623d44b-2337-46e3-ba60-7b5bf05b64ef";
const TSUTSUJIGAOKA = "3fef4965-17f8-494e-a86c-af15150617dd";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk" | "other" | "train"; min: number };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null as string | null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [SS30]:
    "東北大学史料館から歩いておよそ10分、仙台駅の西側にそびえる超高層ビル、SS30(住友生命仙台中央ビル)に着きます。平成元年(1989)に完成した、高さおよそ143mのオフィスビルで、東北地方で高さ100mを超える高層建築のさきがけとされています。30階には、南側に面した展望フロアがあり、だれでも気軽に立ち寄って、青葉山や広瀬川、杜の都と呼ばれる仙台の街並みを見渡すことができます。少し高いところから、仙台の街を一望しましょう。この後は、歩いておよそ5分、仙台朝市へ向かいましょう。",
  [ASAICHI]:
    "SS30から歩いておよそ5分、仙台駅のほど近く、地元で「仙台の台所」として親しまれる仙台朝市に着きます。戦後の闇市を起源とする商店街で、鮮魚店や青果店、惣菜店など、およそ100mの通りに個性豊かな店が軒を連ねています。観光客向けというより、地元の人々の暮らしに根ざした市場ならではの活気があり、旬の魚介や東北の野菜、乾物などを眺めて歩くだけでも楽しい時間になります。市場内の食堂やお店で昼食にしましょう。掘り出し物を探しながら、仙台の食文化を肌で感じましょう。この後は、歩いておよそ4分、仙台駅3階の牛たん通り・すし通りへ向かいましょう。",
  [GYUTAN]:
    "仙台朝市から歩いておよそ4分、JR仙台駅3階にある牛たん通り・すし通りに着きます。仙台名物・牛たん焼きの専門店が軒を連ねる「牛たん通り」と、新鮮な寿司を味わえる「すし通り」からなる飲食街で、仙台城をモチーフにした外観にリニューアルされています。厚切りの牛たんを炭火で焼き上げ、麦飯とテールスープを添えて出す仙台風の牛たん焼きは、戦後の仙台で生まれたとされる名物料理です。数ある店の中から好みの一軒を選んで、小腹を満たすのにもぴったりです。この後は、歩くと25分を超えるため、JR仙石線でひと駅、榴岡公園へ向かいましょう。",
  [TSUTSUJIGAOKA]:
    "牛たん通り・すし通りから、JR仙石線でひと駅、榴岡公園に着きます。江戸時代には歌枕としても知られた桜の名所で、今も春には多くの花見客でにぎわう、仙台市民に親しまれた公園です。園内には、明治7年(1874)に建てられた旧陸軍兵舎を利用した仙台市歴史民俗資料館があり、現存する宮城県内最古の洋風木造建築とされ、仙台市の有形文化財に指定されています。「仙台地方の農具と農家のくらし」「仙台町場のくらし」「旧歩兵第四連隊関連」など、仙台の暮らしと歴史を伝える展示を見学できます。休館日は公式サイトで確かめてから訪れましょう。公園の散策とあわせて、ゆっくりと楽しみましょう。杜の都・仙台の歴史と文化をめぐった2日目の旅も、ここで終わりです。帰りは、JR仙台駅から帰りましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY2: Plan = [
  { id: MEDIATHEQUE, h: 9, m: 30, stay: 70, legs: [] },
  { id: JOZENJI, h: 10, m: 47, stay: 30, legs: [{ mode: "walk", min: 7 }] },
  { id: SHIRYOKAN, h: 11, m: 37, stay: 35, legs: [{ mode: "walk", min: 20 }] },
  { id: SS30, h: 12, m: 22, stay: 35, legs: [{ mode: "walk", min: 10 }] },
  { id: ASAICHI, h: 13, m: 2, stay: 60, legs: [{ mode: "walk", min: 5 }] },
  { id: GYUTAN, h: 14, m: 6, stay: 50, legs: [{ mode: "walk", min: 4 }] },
  {
    id: TSUTSUJIGAOKA,
    h: 15,
    m: 19,
    stay: 65,
    legs: [
      { mode: "walk", min: 5 },
      { mode: "other", min: 8 },
      { mode: "train", min: 2 },
      { mode: "walk", min: 8 },
    ],
  },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY2_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [MEDIATHEQUE, JOZENJI, SHIRYOKAN, ASAICHI, SS30, GYUTAN, TSUTSUJIGAOKA];
  if (day.spots.map((s) => s.id).join() !== expectedIds.join()) throw new Error(`2日目の構成が想定と違います: ${day.spots.map((s) => s.id).join()}`);

  const byId = new Map(day.spots.map((s) => [s.id, s]));
  console.log("=== もとの並び ===");
  for (const s of day.spots) {
    console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${s.transitLegs.map((l) => l.transitMode + l.transitDurationMin).join("+") || "-"}`);
  }

  console.log("\n=== 直したあとの並び ===");
  let prevEnd = -1;
  for (const p of DAY2) {
    const s = byId.get(p.id)!;
    const st = p.h * 60 + p.m;
    const legMin = p.legs.reduce((a, l) => a + l.min, 0);
    console.log(
      `${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")}-${String(Math.floor((st + p.stay) / 60)).padStart(2, "0")}:${String((st + p.stay) % 60).padStart(2, "0")} ${p.legs.map((l) => l.mode + l.min).join("+") || "-"}${prevEnd < 0 ? "" : ` (前から${st - prevEnd}分・移動${legMin}分${st - prevEnd !== legMin ? " ⚠不一致" : ""})`} ${s.name}（もと orderNo=${s.orderNo} ${hm(s.visitTime)} 滞在${s.stayDurationMin}）${s.stayDurationMin !== p.stay ? " ⚠滞在が変わっている" : ""}`
    );
    prevEnd = st + p.stay;
  }

  console.log("\n=== 直したメモ ===");
  for (const [id, m] of Object.entries(MEMO)) console.log(`■ ${byId.get(id)!.name}\n${m}\n`);

  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const [id, m] of Object.entries(MEMO)) if (m.includes(w)) console.log(`⚠ ${byId.get(id)!.name}: 「${w}」があります`);
  }

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。");
    return;
  }

  const items = DAY2.map((p) => ({
    id: p.id,
    data: { ...timeLegs(p.h, p.m, p.stay, p.legs), ...(MEMO[p.id] !== undefined ? { memo: MEMO[p.id] } : {}) },
  }));
  await prisma.$transaction(async (tx) => {
    await setDaySpotOrder(DAY2_ID, items as never, { tx });
  });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
