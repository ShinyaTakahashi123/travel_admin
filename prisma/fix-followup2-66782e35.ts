/**
 * 別件の直し その2(docs/specs/20261208-followup-fix2.md、しおりえ(制作補助)担当)。
 * 対象: 66782e35「ミキモト真珠島」1日目。
 *
 * ミキモト真珠島の専用駐車場に車を置いて鳥羽城跡まで歩き(walk7)、鳥羽城跡から海の博物館へは
 * 車(car28)で向かう形になっているが、車に戻るための歩き(真珠島の駐車場まで)がメモ・区間の
 * どちらにも書かれていなかった。
 *
 * 法務2・内容確認2 12/8指摘: 最初の版は、戻りの歩きを真珠島のスポットの点(島の上)まで
 * 測っていたが、真珠島は歩いて渡る島で、車は島の外の駐車場にある。OSMの駐車場
 * (way 183549844、amenity=parking、ミキモトパーキング、中心およそ34.48503,136.84552)
 * まで測り直した。真珠島の公式サイトは見つからず(web-fetchで接続できたサイトはいずれも
 * 古いドメインで名前解決できなかった)、駐車場の公式の名前は確かめられなかったため、メモには
 * 名前を書かず「専用駐車場」(もとの書き出しの言い方と同じ)にした。
 *
 * 区間を測り直した(2026-12-08、measure-route、PC全体のロック・控え経由):
 *   鳥羽城跡→駐車場(徒歩): 589.2m・471.3秒=7.86分→ceil8分
 *   駐車場→海の博物館(車): 12836.8m・1361秒=22.68分→ceil23+5=28分(もとと同じ28分)
 *
 * 区間: 鳥羽城跡→海の博物館を、car28→walk8(駐車場へ戻る)+car28に直した(合計36分、
 * もとの28分の代わり)。
 *
 * 時刻: 鳥羽城跡11:03(滞在30、変更なし)→海の博物館12:09(滞在90)→相差で昼食14:13(滞在45)→
 *   石神さん15:05(滞在18)→相差海女文化資料館15:35(滞在25)→16:00出発(決まりの15:00〜17:00の内)。
 *
 * メモの書き出し・結びを新しい区間に合わせる。本文の中身(事実の説明)は変えない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-followup2-66782e35.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "66782e35";
const DAY1_ID = "933f720c-66d2-4916-b3d5-c8a4229556f3";
const SHINJUSHIMA = "61da441c-e555-4464-bb0a-5c22d97cd1b5";
const TOBAJO = "668cdbd4-7f97-4e8f-b962-bb594067d456";
const UMI_MUSEUM = "e70e9a22-d7f9-4af9-abf1-38391c6fdf03";
const LUNCH = "fec4599d-6c07-40f3-b44f-9922b8ef9e42";
const ISHIGAMI = "2056c2cf-d5fc-404c-8318-9acf38bb1307";
const AMA_MUSEUM = "bf2b8083-8506-4f8a-bbd8-cdc7efad13af";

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
  [TOBAJO]:
    "ミキモト真珠島から歩いておよそ7分、鳥羽城跡に着きます。文禄3年(1594年)、水軍の将としても知られる九鬼嘉隆によって築かれた城で、海に突き出た地形を生かし、大手門を海側に構えた「海城」として全国的にも珍しい造りだったと伝えられています。江戸時代には内藤忠重によって石垣造りの城へと改修されました。現在は本丸跡や石垣の一部が残るのみですが、鳥羽湾を見渡せる高台から、九鬼水軍が活躍した往時の海の様子をしのぶことができます。この後は、歩いておよそ8分、ミキモト真珠島の専用駐車場に戻り、車でおよそ28分、海と人々の暮らしを伝える海の博物館へ向かいましょう。",
  [UMI_MUSEUM]:
    "鳥羽城跡から歩いておよそ8分、ミキモト真珠島の専用駐車場に戻り、車でおよそ28分、鳥羽市立海の博物館に着きます。海女漁や木造船をはじめ、海にまつわる6万点を超える民俗資料を収蔵する博物館で、このうち6879点は国の重要有形民俗文化財に指定されています。国や三重県の無形民俗文化財にも指定される「海女」の漁の道具や暮らしにまつわる展示が充実しており、実際に使われていた海女小屋の再現展示なども見どころです。真珠島で見た海女さんの実演とあわせて、海女という仕事の奥深さに触れてみましょう。この後は、車でおよそ26分、相差へ向かい、昼食にしましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: SHINJUSHIMA, h: 9, m: 26, stay: 90, legs: [] },
  { id: TOBAJO, h: 11, m: 3, stay: 30, legs: [{ mode: "walk", min: 7 }] },
  { id: UMI_MUSEUM, h: 12, m: 9, stay: 90, legs: [{ mode: "walk", min: 8 }, { mode: "car", min: 28 }] },
  { id: LUNCH, h: 14, m: 13, stay: 45, legs: [{ mode: "car", min: 26 }, { mode: "walk", min: 8 }] },
  { id: ISHIGAMI, h: 15, m: 5, stay: 18, legs: [{ mode: "walk", min: 7 }] },
  { id: AMA_MUSEUM, h: 15, m: 35, stay: 25, legs: [{ mode: "walk", min: 12 }] },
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
  const expectedIds = [SHINJUSHIMA, TOBAJO, UMI_MUSEUM, LUNCH, ISHIGAMI, AMA_MUSEUM];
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
