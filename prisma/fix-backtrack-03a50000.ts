/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: 03a50000「寒霞渓、日本三大渓谷美を望むロープウェイの定番日帰りプラン」1日目 6-7-8
 * (土渕海峡→エンジェルロード→迷路のまち)。
 *
 * 【経緯】この3か所は、車を土渕海峡(A)に置いたまま、A→エンジェルロード(B、遠い)→迷路のまち(C、
 * Aに近い)→歩いてAへ戻る、という輪になっていた(結びの文「帰りは、歩いておよそ3分、土渕海峡に
 * とめた車に戻り」)。measure-route(foot)で測ると、もとの輪(A→B→C→A、1155+1042+189=2386m)と
 * B・Cを入れ替えた輪(A→C→B→A、189+1042+1155=2386m)は距離がまったく同じで(閉じた輪はどちら
 * 回りでも長さが変わらない)、単純な入れ替えでは直せない。
 *
 * 【直し方(法務2提案、2026-12-02)】前のオリーブ公園(E)から、車のままエンジェルロード(B)へ先に
 * 行き、そこから車で土渕海峡(A)へ、土渕海峡で車をとめて歩いて迷路のまち(C)へ、という順にすれば、
 * 車を動かすことで輪そのものがなくなる。エンジェルロードの近くにも駐車場があること(土渕海峡と
 * 共用・近接という観光サイトの記載が複数あり)を確認。
 *
 * 区間はすべてmeasure-route(car/foot)で測り直した(2026-12-02、OSRM、PC全体のロック・控え経由):
 *   道の駅オリーブ公園→エンジェルロード: car 10905m・12.4分→ceil13分+5=18分
 *   エンジェルロード→土渕海峡: car 1053m・1.1分→ceil2分+5=7分
 *   土渕海峡→迷路のまち: foot 189m・2.5分→ceil3分(もとの区間のまま)
 *
 * 時刻: 道の駅オリーブ公園13:34(滞在60、もとのまま)→エンジェルロード14:52(滞在46、もとの着く
 *   時刻と同じ)→土渕海峡15:45(滞在15)→迷路のまち16:03(滞在35、出発16:38は1日目で、決まりの
 *   15:00〜17:00の内)。エンジェルロードの訪問はもとより約30分早まるが、本文にもとから「渡れる
 *   時間は潮の満ち引きによって日々変わるため、訪れる前に公式サイトの潮見表で確かめておきましょう」
 *   とあり、新しい事実は足していない。歩きは2386m(32分)から189m(3分、帰りの3分を含めても6分)に
 *   縮む。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。オリーブ公園の結び「車でおよそ18分、土庄の
 * 土渕海峡へ」→「車でおよそ18分、エンジェルロードへ」。エンジェルロードの書き出し「土渕海峡から
 * 歩いておよそ15分」→「道の駅 小豆島オリーブ公園から車でおよそ18分」、結び「歩いておよそ14分、
 * 迷路のまちへ」→「車でおよそ7分、土渕海峡へ」。土渕海峡の書き出し「道の駅 小豆島オリーブ公園から
 * 車でおよそ18分」→「エンジェルロードから車でおよそ7分」、結び「歩いておよそ15分、エンジェルロード
 * へ」→「歩いておよそ3分、迷路のまちへ」。迷路のまちの書き出し「エンジェルロードから歩いておよそ
 * 14分」→「土渕海峡から歩いておよそ3分」(結びの帰りの文はそのまま使える)。本文の中身(事実の
 * 説明)・駐車場の台数などの新しい事実は足さない。説明文・題は並びを書いていないため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-03a50000.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "03a50000";
const DAY1_ID = "4fbe038c-a821-4f55-8889-3853588d0954";
const KANKAKEI = "5b3cc001-a879-4972-baa0-ac8d0ca896b9";
const MARUKIN = "3b6c5a12-f228-4cdf-b999-ff29b4eb9e68";
const MISAKI = "cacba44a-d3c1-483a-8523-269469030c7d";
const NIJUSHI = "04792cb8-1448-4a83-a8f4-93fc37ef8356";
const OLIVE = "f467fd32-dd87-4cbe-a6f3-6ba353cf37e9";
const DOBUCHI = "cc9dd91a-af8d-4451-9a45-433315511da8";
const ANGEL = "364758e8-765c-4fa4-8700-3256fc7b28aa";
const MEIRO = "7cac4872-f50a-4dd4-a6d3-3c4506024dfb";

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
  [OLIVE]:
    "二十四の瞳映画村から車でおよそ10分、道の駅 小豆島オリーブ公園に着きます。日本のオリーブ発祥の地として知られる小豆島の公園で、丘の上には、姉妹提携を結ぶギリシャ・ミロス島との友好の証として平成4年(1992)に建てられた、真っ白なギリシャ風車がシンボルとしてそびえています。園内には数多くのオリーブの木が植えられ、瀬戸内海を見渡す景色とあわせて、地中海を思わせる雰囲気を楽しめます。オリーブ製品を扱う売店やカフェもあるので、小豆島ならではのオリーブグッズを探しながら、ゆっくりと園内を散策できます。この後は、車でおよそ18分、エンジェルロードへ向かいましょう。",
  [ANGEL]:
    "道の駅 小豆島オリーブ公園から車でおよそ18分、エンジェルロードに着きます。干潮の時間帯にだけ、海の中から砂の道が現れて向かいの島へ渡れるようになる景勝地です。大切な人と手をつないで渡ると願いが叶うとも言われ、「恋人の聖地」としても親しまれています。渡れる時間は潮の満ち引きによって日々変わるため、訪れる前に公式サイトの潮見表で確かめておきましょう。潮が満ちてくると道はまた海に沈んでしまうので、渡ったら時間に気をつけて、早めに戻るようにしましょう。砂の道の両側に広がる穏やかな瀬戸内海の景色を眺めながら、ゆっくりと歩けます。この後は、車でおよそ7分、土渕海峡へ向かいましょう。",
  [DOBUCHI]:
    "エンジェルロードから車でおよそ7分、土庄町の土渕海峡に着きます。小豆島と前島の間にある海峡で、1996年に「世界で一番狭い海峡」としてギネスの認定を受けています。土庄町の商工観光課では、海峡を渡った証しの「世界一狭い海峡横断証明書」を発行しています。いちばん狭い所に架かる永代橋を歩いて、海峡を渡れます。この後は、車をとめたまま、歩いておよそ3分、迷路のまちへ向かいましょう。",
  [MEIRO]:
    "土渕海峡から歩いておよそ3分、迷路のまちに着きます。海賊の侵入や戦乱に備えて、路地を迷路のように入り組ませたと伝えられる町並みです。細い路地の中には、妖怪美術館をはじめとするアートの施設があります。地図を片手に、ときには地図を見ずに、細い路地を歩けます。住まいの路地なので、家の敷地には入らず、静かに歩きましょう。寒霞渓の絶景から醤油の町、映画の舞台、オリーブの丘、海峡と砂の道、そして迷路のまちまで、小豆島をめぐる今日の旅を、ここで締めくくりましょう。帰りは、歩いておよそ3分、土渕海峡にとめた車に戻り、土庄港へ向かってフェリーに乗りましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: KANKAKEI, h: 9, m: 0, stay: 90, legs: [] },
  { id: MARUKIN, h: 10, m: 48, stay: 45, legs: [{ mode: "car", min: 18 }] },
  { id: MISAKI, h: 11, m: 41, stay: 30, legs: [{ mode: "car", min: 8 }] },
  { id: NIJUSHI, h: 12, m: 14, stay: 70, legs: [{ mode: "car", min: 3 }] },
  { id: OLIVE, h: 13, m: 34, stay: 60, legs: [{ mode: "car", min: 10 }] },
  { id: ANGEL, h: 14, m: 52, stay: 46, legs: [{ mode: "car", min: 18 }] },
  { id: DOBUCHI, h: 15, m: 45, stay: 15, legs: [{ mode: "car", min: 7 }] },
  { id: MEIRO, h: 16, m: 3, stay: 35, legs: [{ mode: "walk", min: 3 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [KANKAKEI, MARUKIN, MISAKI, NIJUSHI, OLIVE, DOBUCHI, ANGEL, MEIRO];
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
