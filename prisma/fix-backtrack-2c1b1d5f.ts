/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: 2c1b1d5f「武田神社と舞鶴城公園、武田信玄ゆかりの甲府を巡る定番日帰りプラン」1日目 6-7-8
 * (恵林寺→甘草屋敷→放光寺)。
 *
 * 恵林寺(A)と放光寺(C)は直線約0.54kmで近いが、間に甘草屋敷(B、Aから約3.1km)をはさんで戻る
 * 並びになっていた。BとCを入れ替え、恵林寺→放光寺→甘草屋敷の順にした(行き先・滞在は変えない。
 * 甘草屋敷が最後になるため、甲府駅前への帰りの文も甘草屋敷へ移した)。
 *
 * 区間はすべてmeasure-route(car)で測り直した(2026-11-29、OSRM、PC全体のロック・控え経由):
 *   恵林寺→放光寺: 748.3m・89.2秒→ceil2分+5=7分
 *   放光寺→甘草屋敷: 4531.9m・519.8秒→ceil9分+5=14分
 *   甘草屋敷→甲府駅前(帰りの文、DBには保存しない): 19340.4m・1595.6秒→ceil27分+5=32分(もとの
 *   「放光寺→甲府駅前30分」の代わり)
 *
 * 差(km)の確認(前の舞鶴城公園・甲府駅前(昼食)を含む5点で): もとの並び21.65km→直した並び
 * 18.98km(2.67km縮む)
 *
 * 甘草屋敷の開館時間の訂正(法務2・内容確認2指摘2026-11-29): 甲州市教育委員会の公式パンフレット
 * (city.koshu.yamanashi.jp/docs/2024070300011/file_contents/kanzou.pdf)によれば、甘草屋敷は
 * 「開館時間：午前9時〜午後4時30分」。直した並びのまま1番目(武田神社)を9:30開始にすると、
 * 甘草屋敷の出発が16:31になり閉館(16:30)を1分過ぎてしまうため、1番目の始まりを日帰りの始まりの
 * 決まり(8:30〜9:30)の範囲内で9:20に早め、1日全体を10分前倒しした(滞在・区間の長さは変えない)。
 *
 * 時刻(10分前倒し後): 武田神社9:20(滞在50)→信玄ミュージアム10:13(滞在35)→大泉寺11:00(滞在30)→
 *   舞鶴城公園11:40(滞在50)→甲府駅前(昼食)12:34(滞在65)→恵林寺14:04(滞在65、もとのまま)→
 *   放光寺15:16(滞在25)→甘草屋敷15:55(滞在26、出発16:21は開館時間(〜16:30)の内、
 *   日帰りの15:00〜17:00の内)。昼食の時刻の枠はもう無いため確かめていない。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。「甲府の旅の最後に訪れるのは」の一文を
 * 甘草屋敷へ移した。本文の中身(事実の説明)は変えない。説明文は「恵林寺、祈願所だった放光寺まで」
 * の順のままで新しい並びと合っているため変更しない。1番目の書き出しに着く時刻の文は無いため、
 * 時刻を前倒ししたことによるメモの変更は無い。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-2c1b1d5f.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "2c1b1d5f";
const DAY1_ID = "93b04c6c-4414-4a75-9469-44a6edd18fad";
const TAKEDA = "1c71a3cd-29ee-4e18-9188-b7ee4bb9a47f";
const SHINGEN_MUSEUM = "8014b924-b642-4324-94e7-6ab28f261596";
const DAISENJI = "fb86431c-19cd-449d-837f-9cf3197d656d";
const MAIZURU = "0b64980a-3eba-429b-8993-f8afe1c729c9";
const LUNCH = "738afd1c-1a73-4fd9-a2ee-7a35b166b23d";
const ERINJI = "11882b76-c6d3-4e08-a3a8-29462dbe8472";
const KANZO = "b059aae5-4592-40c0-89bd-d177e0c3a336";
const HOKOJI = "66c2d09b-4e50-468d-afc1-eacdb97a92cf";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "car" | "walk" | "taxi"; min: number };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null as string | null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [ERINJI]:
    "甲府駅前から車でおよそ25分、次に訪れるのは恵林寺です。元徳2年(1330)、夢窓国師によって開かれた臨済宗の古刹で、のちに武田信玄が菩提寺と定めました。天正10年(1582)、織田軍の焼き討ちで伽藍を失いましたが、のちに再建されました。国の重要文化財・四脚門や、夢窓国師の作と伝わる庭園、歩くとうぐいすの鳴き声のような音が響く「うぐいす廊下」も見どころです。信玄公の墓所もありますが、ふだんは非公開となっています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。見学を終えたら、車で放光寺へ向かいましょう。",
  [HOKOJI]:
    "恵林寺から車でおよそ7分、次に訪れるのは放光寺です。寿永3年(1184)、安田義定によって開かれた真言宗の寺で、戦国時代には武田信玄の祈願所となりました。武田勝頼が奉納したと伝わる大般若経は、天正10年(1582)の武田氏滅亡の際、織田軍によって多くが失われました。「花の寺」としても親しまれ、梅や桜、牡丹、紅葉など、四季折々の花木が境内を彩ります。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。見学を終えたら、車で甘草屋敷へ向かいましょう。",
  [KANZO]:
    "放光寺から車でおよそ14分、甲府の旅の最後に訪れるのは甘草屋敷です。正式には旧高野家住宅といい、江戸時代、漢方薬の原料となる甘草を栽培し、幕府に納めていた家です。兜のような形の急な茅葺き屋根が特徴の「兜造り」という建築様式で、国の重要文化財に指定されています。蔵や庭には、季節の花々も植えられています。見学を終えたら、車でおよそ32分、甲府駅前のレンタカー営業所へ戻り、返却してから帰りましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
// 1〜6番目(武田神社〜恵林寺)は、区間・滞在は変えず、始まりを10分前倒し(甘草屋敷の開館時間対策)
const DAY1: Plan = [
  { id: TAKEDA, h: 9, m: 20, stay: 50, legs: [] },
  { id: SHINGEN_MUSEUM, h: 10, m: 13, stay: 35, legs: [{ mode: "walk", min: 3 }] },
  { id: DAISENJI, h: 11, m: 0, stay: 30, legs: [{ mode: "walk", min: 12 }] },
  { id: MAIZURU, h: 11, m: 40, stay: 50, legs: [{ mode: "taxi", min: 10 }] },
  { id: LUNCH, h: 12, m: 34, stay: 65, legs: [{ mode: "walk", min: 4 }] },
  { id: ERINJI, h: 14, m: 4, stay: 65, legs: [{ mode: "car", min: 25 }] },
  { id: HOKOJI, h: 15, m: 16, stay: 25, legs: [{ mode: "car", min: 7 }] },
  { id: KANZO, h: 15, m: 55, stay: 26, legs: [{ mode: "car", min: 14 }] },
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
  const expectedIds = [TAKEDA, SHINGEN_MUSEUM, DAISENJI, MAIZURU, LUNCH, ERINJI, KANZO, HOKOJI];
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
