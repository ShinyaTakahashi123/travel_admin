/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: 8d2e4984「兼六園・ひがし茶屋街と金沢21世紀美術館、世界遺産・白川郷と五箇山をめぐる金沢
 * 3泊4日」3日目 1-2-3(和田家→明善寺郷土館→荻町城跡展望台)。
 *
 * 和田家(A、集落の北寄り)と明善寺郷土館(B、集落の南寄り)の間に、北の高台にある荻町城跡展望台(C)
 * をはさむ形で、A→B→Cと南へ行ってからCへ北上し、さらにC→荻町合掌造り集落(D、集落の中央)へ
 * 戻る、南北の行って戻りになっていた。展望台への登り口は、白川郷観光協会のお知らせ
 * (shirakawa-go.gr.jp/events/238/、シャトルバスの乗り場が「和田家合掌造り横」)と岐阜県観光連盟の
 * ページ(後述)により、和田家側にあることを確認。並びをA→C→B→Dに直し、南北の行って戻りをなくした
 * (行き先・滞在は変えない)。
 *
 * 【区間の分数(法務2提案、2026-11-30)】展望台への登り(A→C)は、OSRMの徒歩プロファイルが坂道の
 * 標高を見ないため、measure-route(foot)の値(652m・8.9分)は実際の登りより大きく短く出る
 * (もとの本文の「坂道を歩いて約30分」と矛盾)。岐阜県観光連盟の公式ページ
 * (kankou-gifu.jp/spot/detail_4861.html)の本文に「展望台へは、荻町合掌集落からゆるい傾斜の
 * 歩道を登るコース(約20分)とシャトルバス(約10分)も運行しています。」とあり、この「約20分」を
 * 登りの分数として使う(同じページの基本情報欄には「荻町集落から徒歩約30分」という別の数字もあるが、
 * 本文のコース説明に近い「約20分」を採用。法務2・内容確認2・企画運営に確認済み)。下り(C→B)は
 * measure-route(foot)の値をそのまま使う(坂を下る側もOSRMが標高を見ない点は同じだが、内容確認2・
 * 法務2とも、下りはこの値でよいとの了承)。B→Dの区間は新しい組み合わせのため測り直した。
 * このしおりの季節はspring/summer/autumn(冬なし)で、同ページの「休業日: 冬期は閉鎖」は当たらない。
 *
 *   和田家→荻町城跡展望台: 約20分(岐阜県観光連盟、公式ページの本文の値。坂道)
 *   荻町城跡展望台→明善寺郷土館: measure-route(foot) 921m・12.3分→ceil13分
 *   明善寺郷土館→荻町合掌造り集落: measure-route(foot) 167m・2.2分→ceil3分
 *
 * 差(直線距離、前の和田家・次の集落を含む4点で): もとの並び(442+779+633=1854m)→
 * 直した並び(338+779+146=1263m、A-C・B-Dを直線で近似)
 *
 * 時刻: 和田家9:30(滞在40、もとのまま)→荻町城跡展望台10:30(滞在25)→明善寺郷土館11:08(滞在35)→
 *   荻町合掌造り集落11:46(滞在65)→白川八幡神社12:56(滞在20)→合掌造り民家園13:26(滞在40)→
 *   菅沼合掌造り集落15:20(滞在70、出発16:30は3日目で、決まりの15:00〜17:00の内)。4〜6番目
 *   (集落・八幡・民家園)は、区間・滞在を変えず、始まりが14分早まる。
 *
 * 【世界遺産バスの余裕(内容確認2・法務2指摘、2026-11-30)】民家園の出発が14:06(もとは14:20)に
 * 早まるが、世界遺産バス(白川郷→菅沼)は本数が少ないため、確かな時刻表で乗れる便を確かめた。
 *
 * 公式時刻表(加越能バス「世界遺産バス」kaetsunou.co.jp/regular/sekaiisan の「運行時刻」、令和7年
 * 4月1日改正・毎日運行、法務2確認): 白川郷(荻町)発 9:15／11:45／13:50／14:45／16:00 →
 * 菅沼着 9:46／12:16／14:21／15:16／16:31。区間はmeasure-route(foot)で測り直した: 民家園→
 * 白川郷バスターミナル(OSM node 13830174871) 1068m・14.3分→ceil15分。菅沼のバス停(国道ぞい、
 * 名前のタグなし)→菅沼のスポットの点 279m・3.7分→ceil4分。
 *
 * 民家園14:06発+歩き15分→14:21バス停着。13:50発の便には間に合わず、14:45発の便(待ち24分)に
 * 乗ることになる。14:45発→菅沼バス停15:16着+歩き4分→菅沼15:20着。これに合わせ、F→G(民家園→
 * 菅沼)の区間を、もとの「bus/50」1つから、歩き15+待ち24(other)+バス31(世界遺産バス、15:16-
 * 14:45)+歩き4=74分に分け、菅沼の着く時刻を15:10から15:20に直した(滞在70分は変えない)。
 * 待ちの24分は時刻表で決まる乗り継ぎの待ちで、水増しではない。なお、もとの並び(民家園14:20発→
 * 菅沼15:10着)も、実際の時刻表(菅沼15:16着)とは数分ずれていた。メモには便の時刻を書かない
 * (「バスの本数は多くないので、時刻を公式の時刻表で確かめましょう」はそのまま)。
 *
 * メモ: 荻町城跡展望台の書き出し「集落から坂道を歩いて約30分」を「和田家のそばから坂道を歩いて
 * 約20分」に直す(「シャトルバスでも約10分で上がれます」はそのまま)。荻町合掌造り集落の書き出し
 * 「展望台から集落へ下りて」を「明善寺から」に直す。明善寺郷土館の書き出し「集落の中の明善寺へ」は
 * 特定の行き先名を書いていないため変更不要(集落の中にあることは変わらない)。本文の中身(事実の
 * 説明)は変えない。説明文には3日目の内部の順番の記載がないため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-8d2e4984-day3.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "8d2e4984";
const DAY3_ID = "e6c60a26-183a-45c5-b9b0-de4ff7233c64";
const WADAKE = "7453aab4-68d3-4b2c-b8a7-925cb93b8148";
const MYOZENJI = "959a8319-688d-4f3a-b94f-eb020b086b68";
const TENBODAI = "bb53fc4e-3b78-4743-8da2-1650c1e42ab9";
const SHURAKU = "e384d665-37b9-4d05-b8a0-c36957fdc647";
const HACHIMAN = "2f1cb941-688b-4805-9929-83e8f9368a5f";
const MINKAEN = "7c4238df-2724-46e4-bba1-fe259100595f";
const SUGANUMA = "155df849-d0be-4ea5-8902-768cf40249fe";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk" | "bus" | "other"; min: number; line?: string | null };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: l.line ?? null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [TENBODAI]:
    "和田家のそばから坂道を歩いて約20分、荻町城跡展望台へ。眼下に広がる合掌造り集落の眺めが格別な、撮影の名所です。シャトルバスでも約10分で上がれます。坂道では足元に気をつけましょう。",
  [SHURAKU]:
    "明善寺から、荻町合掌造り集落を歩きます。1995年に世界文化遺産に登録された集落で、今も合掌造りの家々で人々の暮らしが続いています。このあたりで昼食にしましょう。今も人が暮らす集落です。家の敷地に入ったり、住民の方や家の中を撮ったりしないようにしましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY3: Plan = [
  { id: WADAKE, h: 9, m: 30, stay: 40, legs: [] },
  { id: TENBODAI, h: 10, m: 30, stay: 25, legs: [{ mode: "walk", min: 20 }] },
  { id: MYOZENJI, h: 11, m: 8, stay: 35, legs: [{ mode: "walk", min: 13 }] },
  { id: SHURAKU, h: 11, m: 46, stay: 65, legs: [{ mode: "walk", min: 3 }] },
  { id: HACHIMAN, h: 12, m: 56, stay: 20, legs: [{ mode: "walk", min: 5 }] },
  { id: MINKAEN, h: 13, m: 26, stay: 40, legs: [{ mode: "walk", min: 10 }] },
  {
    id: SUGANUMA,
    h: 15,
    m: 20,
    stay: 70,
    legs: [
      { mode: "walk", min: 15 },
      { mode: "other", min: 24 },
      { mode: "bus", min: 31, line: "世界遺産バス" },
      { mode: "walk", min: 4 },
    ],
  },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY3_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [WADAKE, MYOZENJI, TENBODAI, SHURAKU, HACHIMAN, MINKAEN, SUGANUMA];
  if (day.spots.map((s) => s.id).join() !== expectedIds.join()) throw new Error(`3日目の構成が想定と違います: ${day.spots.map((s) => s.id).join()}`);

  const byId = new Map(day.spots.map((s) => [s.id, s]));
  console.log("=== もとの並び ===");
  for (const s of day.spots) {
    console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${s.transitLegs.map((l) => l.transitMode + l.transitDurationMin).join("+") || "-"}`);
  }

  console.log("\n=== 直したあとの並び ===");
  let prevEnd = -1;
  for (const p of DAY3) {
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

  const items = DAY3.map((p) => ({
    id: p.id,
    data: { ...timeLegs(p.h, p.m, p.stay, p.legs), ...(MEMO[p.id] !== undefined ? { memo: MEMO[p.id] } : {}) },
  }));
  await prisma.$transaction(async (tx) => {
    await setDaySpotOrder(DAY3_ID, items as never, { tx });
  });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
