/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: 8d2e4984「兼六園・ひがし茶屋街と金沢21世紀美術館、世界遺産・白川郷と五箇山をめぐる金沢
 * 3泊4日」2日目 1-2-3(長町武家屋敷跡→金沢21世紀美術館→香林坊)。
 *
 * 長町武家屋敷跡(A)と香林坊(C)は直線約303mで隣接しているが、間に金沢21世紀美術館(B、Aから約
 * 735m)をはさんで戻る並びになっていた。B・Cを入れ替え、長町武家屋敷跡→香林坊→金沢21世紀美術館→
 * 鈴木大拙館の順にした(行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-route(foot)で測り直した(2026-11-30、OSRM、PC全体のロック・控え経由。歩きは
 * +5の補いなし):
 *   長町武家屋敷跡→香林坊: 444m・6.0分→ceil6分
 *   香林坊→金沢21世紀美術館: 542m・7.2分→ceil8分
 *   金沢21世紀美術館→鈴木大拙館: 532m・7.1分→ceil8分(もとの「香林坊→鈴木大拙館15分」の代わり)
 *
 * 差(km)の確認(前の長町・次の鈴木大拙館を含む4点で): もとの並び(735+435+838=2008m、直線)→
 * 直した並び(303+435+434=1172m、直線)
 *
 * 時刻: 長町武家屋敷跡9:13(滞在60、もとのまま)→香林坊10:19(滞在60)→
 *   金沢21世紀美術館11:27(滞在75)→鈴木大拙館12:50(滞在45)→国立工芸館13:40(滞在60)→
 *   石川県立歴史博物館14:45(滞在50)→石川県立美術館15:40(滞在40、出発16:20は2日目で、
 *   決まりの15:00〜17:00の内)。4〜7番目(鈴木大拙館以降)は、区間・滞在は変えず、始まりが
 *   もとより10分早くなる(移動の合計が32分→22分に縮むため)。昼食の時刻の枠はもう無いため
 *   確かめていない。
 *
 * メモの書き出しだけを新しい並びに合わせて直す。香林坊の書き出し「美術館から歩いて」→
 * 「長町から歩いて」。金沢21世紀美術館の書き出し「長町から歩いて」→「香林坊から歩いて」。
 * 鈴木大拙館の書き出し「香林坊から歩いて」→「美術館から歩いて」。本文の中身(事実の説明)は
 * 変えない。説明文は「長町武家屋敷跡、金沢21世紀美術館や本多の森の美術館をめぐり」と列挙する
 * だけで、香林坊は登場せず2日目内部の厳密な順番も書いていないため(長町→美術館の前後関係は
 * 変わらない)、変更しない。
 *
 * 香林坊が10:19開始になり、昼食の文が開店前の時間を指すおそれがあるため(内容確認2指摘、
 * fc54731bの先斗町と同種)、「このあたりで昼食にしましょう」を「お店が開く時間になったら、
 * このあたりで昼食にしましょう」に直した(新しい事実は足していない)。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-8d2e4984-day2.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "8d2e4984";
const DAY2_ID = "9f090808-ea72-4ef2-bd5b-33ee2f5fabfb";
const NAGAMACHI = "65684646-e8cd-4950-bc1e-582dd4d6df46";
const MUSEUM21 = "7fa8f5c4-43bc-496c-a9f3-0235aced7c9d";
const KORINBO = "6cf31dd5-e250-44ef-9c06-239ee95d2d22";
const DAISETSUKAN = "45dcf5a6-f341-4811-aa29-22a12cf45265";
const KOGEIKAN = "f619828d-4299-4197-9ec8-d4eeff8170b4";
const REKISHI = "37af98d7-a442-42d9-9c20-d3d61a4d082a";
const BIJUTSUKAN = "2b515ddb-8106-4a9d-8d3f-92cddfc3b8c3";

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
  [KORINBO]:
    "長町から歩いて、金沢の繁華街・香林坊へ。長町から香林坊に抜ける鞍月用水沿いには、割烹や郷土料理の店、カフェなどが並びます。お店が開く時間になったら、このあたりで昼食にしましょう。",
  [MUSEUM21]:
    "香林坊から歩いて、金沢21世紀美術館へ。「まちに開かれた公園のような美術館」をコンセプトに2004年に開館した美術館で、まわりのどこからでも人が訪れられるよう、正面や裏側のない円形の建物になっています。休館日は公式の案内で確かめましょう。",
  [DAISETSUKAN]:
    "美術館から歩いて、鈴木大拙館へ。D.T. Suzukiとして世界で知られる、金沢生まれの仏教哲学者・鈴木大拙の考えや足跡を伝え、訪れた人が自ら思索する場となることを目的に開かれました。建築家・谷口吉生の設計で、「展示空間」「学習空間」「思索空間」の3つの空間と、3つの庭で構成されています。休館日は公式の案内で確かめましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY2: Plan = [
  { id: NAGAMACHI, h: 9, m: 13, stay: 60, legs: [] },
  { id: KORINBO, h: 10, m: 19, stay: 60, legs: [{ mode: "walk", min: 6 }] },
  { id: MUSEUM21, h: 11, m: 27, stay: 75, legs: [{ mode: "walk", min: 8 }] },
  { id: DAISETSUKAN, h: 12, m: 50, stay: 45, legs: [{ mode: "walk", min: 8 }] },
  { id: KOGEIKAN, h: 13, m: 40, stay: 60, legs: [{ mode: "walk", min: 5 }] },
  { id: REKISHI, h: 14, m: 45, stay: 50, legs: [{ mode: "walk", min: 5 }] },
  { id: BIJUTSUKAN, h: 15, m: 40, stay: 40, legs: [{ mode: "walk", min: 5 }] },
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
  const expectedIds = [NAGAMACHI, MUSEUM21, KORINBO, DAISETSUKAN, KOGEIKAN, REKISHI, BIJUTSUKAN];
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
