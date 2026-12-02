/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: 7b5c9cec「高田城址公園と春日山城跡 林泉寺・うみがたり・岩の原葡萄園」1日目 5-6-7
 * (上越市立水族博物館うみがたり→御館公園(御館跡)→直江津屋台会館)。
 *
 * うみがたり(A)と直江津屋台会館(C)は直線でも実測でも近い(foot 444m・5.9分)が、間に御館公園(B、
 * Aから986m)をはさんで戻る並びになっていた。B・Cを入れ替え、うみがたり→直江津屋台会館→
 * 御館公園→(直江津駅)の順にした(行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-route(foot)で測り直した(2026-12-02、OSRM、PC全体のロック・控え経由。
 * 歩きは+5の補いなし):
 *   うみがたり→直江津屋台会館: 444m・5.9分→ceil6分
 *   直江津屋台会館→御館公園: 1064m・14.2分→ceil15分(もとの「御館公園→直江津屋台会館」15分と
 *   同じ区間)
 *   御館公園→直江津駅(帰りの文、DBには保存しない): 1013m・13.5分→ceil14分(もとの
 *   「直江津屋台会館→直江津駅」15分の代わり)
 *
 * 移動の合計(前のA・次の駅を含む): もとの並び(14+15+15=44分、986+1064+1087=3137m)→
 * 直した並び(6+15+14=35分、444+1064+1013=2521m、9分・616m縮む)
 *
 * 時刻: うみがたり14:16(滞在55、もとのまま)→直江津屋台会館15:17(滞在25)→御館公園15:57
 *   (滞在30、出発16:27は1日目で、決まりの15:00〜17:00の内)。昼食の時刻の枠はもう無いため
 *   確かめていない。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。うみがたりの結び「歩いて約14分、御館公園へ」→
 * 「歩いて約6分、直江津屋台会館へ」。直江津屋台会館の書き出し「御館公園から、歩いて約15分」→
 * 「うみがたりから、歩いて約6分」、結び(もとは日全体の締めの帰りの文)を外し「この後は、歩いて
 * 約15分、御館公園へ向かいます。」に差し替え。御館公園の書き出し「うみがたりから、歩いて約14分」→
 * 「直江津屋台会館から、歩いて約15分」、結びに、直江津屋台会館から移した日全体の締めの帰りの文
 * (「見学が終わったら、歩いて約14分、直江津駅へ向かい、妙高はねうまラインで高田駅へ向かいます。
 * 電車の時刻は、公式の時刻表で確かめましょう。この夜は、高田の宿に泊まりましょう。」、分数は
 * 測り直した14分に直す)を移す。本文の中身(事実の説明)は変えない。説明文には1日目の内部の順番の
 * 記載がないため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-7b5c9cec.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "7b5c9cec";
const DAY1_ID = "d6a2cc3a-47f9-4867-83ac-d94fc8ea6eaa";
const RINSENJI = "99d33349-ed6a-4b37-8537-324dac88aac8";
const KASUGAYAMA_SHRINE = "d9530a62-4561-4df5-a52d-f3d8bbc41157";
const HONMARU = "3fe6f54f-ce90-4d34-8f04-fe824dc94546";
const SHOPPING = "5859555c-8d78-47cf-86cc-0aa570f2512d";
const UMIGATARI = "83c2ec6b-d6e9-4104-98b5-3faae186ab76";
const ODATE = "7191ec3c-8174-4ad2-aa47-4ddd2dc5ce5b";
const YATAI = "007cdadb-12d0-46ae-bacf-bbe2ae1d286c";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk" | "taxi"; min: number };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null as string | null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [UMIGATARI]:
    "直江津ショッピングセンターのあたりから、歩いて約9分、上越市立水族博物館うみがたりに着きます。2018年(平成30年)6月にリニューアルオープンした水族館で、日本海の生きものを中心に飼育・展示しています。日本海・上越沖の海中地形を再現した大水槽には、コブダイやホシエイなど、日本海の多くの生きものがくらしています。マゼランペンギンの飼育数は国内でも多いとされ、春から夏にかけてはひなの成長を間近で見られることもあります。この後は、歩いて約6分、直江津屋台会館へ向かいます。",
  [YATAI]:
    "うみがたりから、歩いて約6分、直江津屋台会館に着きます。直江津祇園祭を彩る屋台を保管する建物で、19の町内のうち18台の屋台が収められています。この後は、歩いて約15分、御館公園へ向かいます。",
  [ODATE]:
    "直江津屋台会館から、歩いて約15分、御館公園に着きます。上杉謙信公が、関東管領だった上杉憲政のために築いた居館の跡で、春日山城下に設けられ、後には謙信公自身も政庁として使っていました。謙信公ののち、上杉景勝と上杉景虎が家督を争った「御館の乱」の舞台になった場所です。見学が終わったら、歩いて約14分、直江津駅へ向かい、妙高はねうまラインで高田駅へ向かいます。電車の時刻は、公式の時刻表で確かめましょう。この夜は、高田の宿に泊まりましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: RINSENJI, h: 10, m: 45, stay: 45, legs: [] },
  { id: KASUGAYAMA_SHRINE, h: 11, m: 44, stay: 35, legs: [{ mode: "walk", min: 14 }] },
  { id: HONMARU, h: 12, m: 27, stay: 35, legs: [{ mode: "walk", min: 8 }] },
  { id: SHOPPING, h: 13, m: 22, stay: 45, legs: [{ mode: "walk", min: 9 }, { mode: "taxi", min: 11 }] },
  { id: UMIGATARI, h: 14, m: 16, stay: 55, legs: [{ mode: "walk", min: 9 }] },
  { id: YATAI, h: 15, m: 17, stay: 25, legs: [{ mode: "walk", min: 6 }] },
  { id: ODATE, h: 15, m: 57, stay: 30, legs: [{ mode: "walk", min: 15 }] },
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
  const expectedIds = [RINSENJI, KASUGAYAMA_SHRINE, HONMARU, SHOPPING, UMIGATARI, ODATE, YATAI];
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
