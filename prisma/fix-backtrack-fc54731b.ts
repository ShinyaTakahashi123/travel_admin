/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: fc54731b「歴史と食を巡る、大人のための京都名所めぐり」4日目 2-3-4
 * (河原町商店街→鴨川→先斗町)。
 *
 * 河原町商店街(A)と先斗町(C)は直線約156mで隣接しているが、間に鴨川(B、Aから約750m)をはさんで
 * 戻る並びになっていた。BとCを入れ替え、河原町商店街→先斗町→鴨川→平安神宮の順にした
 * (行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-route(foot)で測り直した(2026-11-29〜30、OSRM、PC全体のロック・控え経由。
 * 歩きは+5の補いなし):
 *   河原町商店街→先斗町: 202m・2.7分→ceil3分
 *   先斗町→鴨川: 632m・8.4分→ceil9分
 *   鴨川→平安神宮: 1841m・24.5分→ceil25分(foot。法務2・内容確認2の指摘で訂正。もとの
 *   「先斗町→平安神宮 地下鉄10分」は出発点が変わるため使えない。地下鉄にする場合は駅までの徒歩・
 *   待ち時間・乗車・駅からの徒歩を別々に測る必要があり、徒歩25分の決まりの範囲内に収まるため
 *   歩きにした)
 *
 * 差(km)の確認(前の新京極商店街・次の平安神宮を含まない4点で): もとの並び3.09km→直した並び
 * 2.22km(0.87km縮む)
 *
 * 時刻: 新京極商店街9:00(滞在45、もとのまま)→河原町商店街9:50(滞在45)→先斗町10:38(滞在75)→
 *   鴨川12:02(滞在45)→平安神宮13:12(滞在51)→京都市京セラ美術館14:08(滞在45、出発14:53は
 *   3泊4日の最終日の14:30〜15:00の内)。昼食の時刻の枠はもう無いため確かめていない。
 *
 * メモは、先斗町の書き出し「鴨川のほとりから、先斗町へ向かいましょう。」を
 * 「河原町商店街から、先斗町へ向かいましょう。」に直した(このしおりの4日目はもともと
 * 分数を書かない文体のため、分数は足していない)。また、先斗町が10:38開始になり「この時間に、
 * 情緒ある路地の食事処で昼食をとりましょう。」が開店前の時間を指すおそれがあるため(内容確認2指摘)、
 * 時刻を指さない「ここで、情緒ある路地の食事処で昼食をとりましょう。」に直した(店の名・開店時刻など
 * 新しい事実は足していない)。鴨川の書き出しは「続いて立ち寄るのは」で行き先の名を書いておらず、
 * 地下鉄の言葉も無いため変更不要。平安神宮の書き出しも「続いて向かうのは」で手段を書いていないため
 * 変更不要。本文の中身(事実の説明、年号のかっこを含む)は変えない。説明文は「錦市場・先斗町」を
 * 並べているだけで4日目の内部の順番は書いていないため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-fc54731b.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "fc54731b";
const DAY4_ID = "b5d6fb8f-b267-445f-9ecc-0ca4cbd50d59";
const SHINKYOGOKU = "9d57dd9c-785a-4d15-8992-e52d80f66680";
const KAWARAMACHI = "3dd74eb8-8b5c-45d4-a37f-45db16d4f14b";
const KAMOGAWA = "fa2ffd5a-e2e4-4107-932b-dbd40b40b36b";
const PONTOCHO = "d6542e97-1cb9-43fa-aa77-24858d62ebfe";
const HEIAN = "b77decae-aa7b-4e45-be3f-6b7b37663eeb";
const KYOCERA = "9ec1eaff-e40d-42bb-bee6-32afd2193e9d";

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
  [PONTOCHO]:
    "河原町商店街から、先斗町へ向かいましょう。鴨川沿いに広がる情緒あふれる飲食店街です。正徳2年（1712年）ごろ、高瀬川を行き来する船の船頭や旅人を相手にした茶屋が始まりと伝えられています。「先斗町」という珍しい読み方は、ポルトガル語で「先端」を意味する言葉に由来するとも、鴨川と高瀬川に挟まれた様子を鼓に見立てた音にちなむとも伝えられています。ここで、情緒ある路地の食事処で昼食をとりましょう。夜には、また違った表情を見せる一角です。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY4: Plan = [
  { id: SHINKYOGOKU, h: 9, m: 0, stay: 45, legs: [] },
  { id: KAWARAMACHI, h: 9, m: 50, stay: 45, legs: [{ mode: "walk", min: 5 }] },
  { id: PONTOCHO, h: 10, m: 38, stay: 75, legs: [{ mode: "walk", min: 3 }] },
  { id: KAMOGAWA, h: 12, m: 2, stay: 45, legs: [{ mode: "walk", min: 9 }] },
  { id: HEIAN, h: 13, m: 12, stay: 51, legs: [{ mode: "walk", min: 25 }] },
  { id: KYOCERA, h: 14, m: 8, stay: 45, legs: [{ mode: "walk", min: 5 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY4_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [SHINKYOGOKU, KAWARAMACHI, KAMOGAWA, PONTOCHO, HEIAN, KYOCERA];
  if (day.spots.map((s) => s.id).join() !== expectedIds.join()) throw new Error(`4日目の構成が想定と違います: ${day.spots.map((s) => s.id).join()}`);

  const byId = new Map(day.spots.map((s) => [s.id, s]));
  console.log("=== もとの並び ===");
  for (const s of day.spots) {
    console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${s.transitLegs.map((l) => l.transitMode + l.transitDurationMin).join("+") || "-"}`);
  }

  console.log("\n=== 直したあとの並び ===");
  let prevEnd = -1;
  for (const p of DAY4) {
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

  const items = DAY4.map((p) => ({
    id: p.id,
    data: { ...timeLegs(p.h, p.m, p.stay, p.legs), ...(MEMO[p.id] !== undefined ? { memo: MEMO[p.id] } : {}) },
  }));
  await prisma.$transaction(async (tx) => {
    await setDaySpotOrder(DAY4_ID, items as never, { tx });
  });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
