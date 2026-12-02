/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: 5b3004dc「明神池と穂高神社奥宮、上高地の静寂を歩く1泊2日」2日目 3-4-5
 * (清水川→ウェストン碑→上高地ビジターセンター)。
 *
 * 清水川(A)と上高地ビジターセンター(C)は直線約69mで隣接しているが、間にウェストン碑(B、Aから
 * 約1.3km)をはさんで戻る並びになっていた。BとCを入れ替え、清水川→ビジターセンター→ウェストン碑
 * の順にした(行き先・滞在は変えない)。ウェストン碑が最後になるため、「旅の締めくくりに」の一文と
 * 旅のまとめ・バスターミナルへの帰りの文を、ビジターセンターからウェストン碑へ移した。
 *
 * 区間はすべてmeasure-route(foot)で測り直した(2026-11-29、OSRM、PC全体のロック・控え経由。歩きは
 * +5の補いなし):
 *   清水川→上高地ビジターセンター: 68.9m・55秒→ceil1分
 *   上高地ビジターセンター→ウェストン碑: 1300.5m・1040秒→ceil18分
 *   ウェストン碑→上高地バスターミナル(帰りの文、DBには保存しない。法務2指摘2026-11-29で、
 *   OSM node 2293340109「上高地」(highway=bus_stop、36.2462826,137.6352483)の乗り場に
 *   差し替え): 1630m・21.7分→ceil22分(もとの文は「ビジターセンターから徒歩5分」)
 *
 * 差(km)の確認(前の河童橋を含む4点で): もとの並び2.41km→直した並び1.35km(1.06km縮む)
 *
 * 時刻: 清水川13:32(滞在70、もとのまま)→上高地ビジターセンター14:43(滞在50)→
 *   ウェストン碑15:51(滞在20、出発16:11は最終日の15:00〜17:00の内)。昼食の時刻の枠はもう無い。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。「旅の締めくくりに」「静けさと祈り…これで
 * 終わりです」「帰りは…バスターミナルから」の各一文は、新しい最後(ウェストン碑)へ移した。本文の
 * 中身(事実の説明)は変えない。説明文は2日目の順番を書いていないため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-5b3004dc.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "5b3004dc";
const DAY2_ID = "758c8dbc-bad2-4cc0-b73f-123c9615c72b";
const TOKUSAWA = "ad366c9c-ecfc-4020-9448-519e83acd6f6";
const KAPPABASHI = "488cafa7-f358-45bf-ac5c-61f6cedf8adb";
const SHIMIZU = "9de4bfdd-60ae-4e36-b6a6-b1e5ff003887";
const WESTON = "f708e440-2797-498c-b096-8751d6abc430";
const VC = "163becc7-107f-41bf-89d5-21ab472e275f";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk"; min: number };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null as string | null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [SHIMIZU]:
    "河童橋からすぐ、清水川に着きます。六百山から流れ出す清らかな水が、梓川に注ぎ込む支流です。河童橋周辺のにぎわいから少し離れ、澄んだ流れのほとりで静かなひとときを過ごせます。この後は、歩いてすぐ、上高地ビジターセンターへ向かいましょう。",
  [VC]:
    "清水川から歩いてすぐ、上高地ビジターセンターに着きます。環境省が運営する施設で、上高地の自然や歴史に関する展示のほか、天気や花の開花情報などの発信、ガイドウォークの受付も行っています。上高地は特別名勝・特別天然記念物にも指定された、貴重な自然が残る場所です。これまで歩いてきた明神池や穂高神社奥宮、徳沢や河童橋、そして穂高の山々の記憶を振り返りながら、展示をゆっくり見て回ってみましょう。国立公園の豊かな自然を未来へ残すためにも、決められた道を歩くなど、自然保護に協力しましょう。この後は、歩いておよそ18分、ウェストン碑へ向かいましょう。",
  [WESTON]:
    "上高地ビジターセンターから歩いておよそ18分、旅の締めくくりに訪れるのはウェストン碑です。イギリス人宣教師ウォルター・ウェストンは、明治時代にたびたび日本アルプスを訪れ、その魅力を『日本アルプスの登山と探検』という本で世界に紹介しました。日本の近代登山の父とも呼ばれる人物で、この碑は、日本山岳会がウェストンの喜寿を祝って昭和12年(1937)に建てたレリーフです。毎年6月には「ウェストン祭」も開かれています。梓川のほとりに静かにたたずむ碑を訪ね、日本アルプスを愛した先人に思いをはせてみましょう。静けさと祈り、そして雄大な自然に包まれた上高地の旅は、これで終わりです。なお、上高地は冬季は閉鎖されるため、出かける前に最新情報を確かめましょう。帰りは、歩いておよそ22分の上高地バスターミナルから、バスと電車(新島々駅で乗り換え)で松本駅へ向かいましょう。帰りのバスの時刻は、公式の案内で確かめましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY2: Plan = [
  { id: TOKUSAWA, h: 9, m: 18, stay: 70, legs: [] },
  { id: KAPPABASHI, h: 12, m: 4, stay: 85, legs: [{ mode: "walk", min: 96 }] },
  { id: SHIMIZU, h: 13, m: 32, stay: 70, legs: [{ mode: "walk", min: 3 }] },
  { id: VC, h: 14, m: 43, stay: 50, legs: [{ mode: "walk", min: 1 }] },
  { id: WESTON, h: 15, m: 51, stay: 20, legs: [{ mode: "walk", min: 18 }] },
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
  const expectedIds = [TOKUSAWA, KAPPABASHI, SHIMIZU, WESTON, VC];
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
