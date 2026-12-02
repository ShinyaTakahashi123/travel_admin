/**
 * 別件の直し(docs/specs/20261202-followup-fix.md、しおりえ(制作補助)担当)。
 * 対象: 144db66e「石巻・南三陸・気仙沼」2日目 5-6-7
 * (気仙沼の港のあたりで昼食→亀山テラス360°→リアス・アーク美術館)。
 *
 * 気仙沼市東日本大震災遺構・伝承館(D)から見て、港(昼食,北)→亀山(中間)→美術館(中間)の順は、
 * 北へ行ってから南へ戻る遠回りになっていた(昼食の時刻の枠(11:30〜13:30)が決まりにあった間は
 * 直せなかった。680aaa5eで枠を外したため、このたび並べ直す)。
 *
 * 最初はD→美術館→港(昼食)→亀山→(駅で車を返す)の順(距離はいちばん縮む)で出したが、
 * 1か所目(南三陸311メモリアル、開館9:00〜)に間に合わせるため2日目全体を20分早める案に、
 * 内容確認2・法務2から「祈念公園・中橋に開館前の8:40から入れる出典がない」と指摘を受けた
 * (12/2)。そこで、1〜4番目の時刻・区間は一切変えずに済む、D→亀山→港(昼食)→美術館→
 * (駅で車を返す)の順に変更した(距離はD→美術館→港→亀山→駅よりわずかに長いが、もとの並びより
 * 縮み、1か所目の開館前到着の心配がない)。
 *
 * 区間はすべてmeasure-route(car)で測り直した(2026-12-02、OSRM、PC全体のロック・控え経由。
 * 車は秒のまま切り上げてから+5):
 *   伝承館→亀山(駐車場): 16712.1m・1300.5秒=21.68分→ceil22+5=27分(もとの伝承館→港19分の代わり。
 *   モノレールの上り22分は変わらない)
 *   亀山(駐車場)→港: 12665.6m・947.2秒=15.79分→ceil16+5=21分(もとの港→亀山20分の代わり。
 *   モノレールの下り30分は変わらない)
 *   港→美術館: 5051m・533秒=8.9分→ceil9+5=14分(もとの亀山→美術館24分の代わり)
 *   美術館→気仙沼駅(車を返す): 5767.7m・541.3秒=9.02分→ceil10+5=15分(もとは11分。
 *   測り直しで補正)
 *
 * 移動の合計(伝承館から先、車の区間のみ、モノレールは除く): もとの並び
 * (9521+12689+15198+5768=43176m)→直した並び(16712+12666+5051+5768=40197m、
 * 2979m・約6.9%縮む)
 *
 * モノレールの時刻(法務2 12/2指摘、気仙沼観光の亀山テラスの頁
 * https://kesennuma-kanko.jp/kameyama/ : 上り毎時00・20・40分、下り毎時10・30・50分、
 * 施設8:30〜16:45、季節により変更の場合あり): 亀山は12:50着〜13:50発で、上り12:40発・
 * 下り13:50発にあわせて間に合う(どちらも最終からはるかに前で、ゆとりがある)。
 *
 * 時刻: 1〜4番目(南三陸311メモリアル09:00・中橋09:32・祈念公園09:44・伝承館11:01)は
 *   区間・時刻とも変更なし→亀山12:50(滞在60)→港(昼食)14:41(滞在45)→美術館15:40(滞在65)→
 *   16:45出発(決まりの15:00〜17:00の内)。
 *
 * あわせて、富良野市博物館と同様の別件(docs/content/20261202-followup-fix.md)ではないが、
 * 本件に曜日・時刻の記載はないため対象外。
 *
 * メモの書き出し・結びを新しい並びに合わせる。本文の中身(事実の説明)は変えない。
 * 説明文には2日目の内部の順番の記載がないため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-followup-144db66e.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "144db66e";
const DAY2_ID = "4852917f-800b-4437-b5d3-2e4bdb919961";
const MEMORIAL = "6c524368-08dd-409d-91b9-0b8e26b8e458";
const NAKABASHI = "f0fb4901-7c12-44bf-884c-3ae29684d0ad";
const PARK = "b80b7b17-d2e0-4b02-aec0-c448429f5c7e";
const DENSHOKAN = "69ae20e0-7ea4-4a8c-b149-a379469e06e3";
const LUNCH = "881f394f-2212-43c2-9d65-9847aa9d230a";
const KAMEYAMA = "90397b1d-aba5-483e-8a1a-11d480a4559c";
const MUSEUM = "3e6ef406-dcd4-4dd9-959f-f187bce081bc";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk" | "car" | "other"; min: number };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null as string | null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [DENSHOKAN]:
    "南三陸町震災復興祈念公園から、車で約39分、気仙沼市東日本大震災遺構・伝承館に着きます。津波の被害を受けた、気仙沼向洋高校の旧校舎を、当時のままの姿で保存している震災遺構です。映像や展示を見たあと、渡り廊下を通って震災遺構へ入り、1階の「破壊された校舎」や、4階の「津波到達地点」など、被害を受けた校舎を、当時のまま見学できます。屋外・屋上は、悪天候のときに閉じることがあります。慰霊の場でもあるので、静かに、敬意をもって見学しましょう。開館時間・休館日は公式で確かめましょう。この後は、車で約27分、亀山の駐車場へ向かい、モノレールの乗り継ぎを含めてあわせて約22分で、亀山テラス360°に着きます。",
  [KAMEYAMA]:
    "気仙沼市東日本大震災遺構・伝承館から、車で約27分、亀山の駐車場へ向かい、モノレールの乗り継ぎを含めてあわせて約22分で、亀山テラス360°に着きます。モノレールは決まった時刻に運行しているので、公式の案内で確かめましょう。乗るときは、係の人の案内に従いましょう。山頂をぐるりと囲むように、見える風景にあわせて4つのテラスが分かれており、視界を遮るものが一切なく、360度を見わたせます。強風や雷などの荒天時には、モノレールが運休したり、営業時間が短くなったりすることがあります。出かける前に公式で確かめましょう。見学を終えたら、モノレールの乗り継ぎを含めてあわせて約30分でふもとの駐車場へ戻り、車でおよそ21分、気仙沼の港のあたりへ向かいます。",
  [LUNCH]:
    "亀山テラス360°から、モノレールの乗り継ぎを含めてあわせて約30分でふもとの駐車場へ戻り、車でおよそ21分、気仙沼の港のあたりに着きます。気仙沼は、牡蠣の養殖で知られる港町です。気仙沼市魚市場前のこのあたりには、回転寿司など、魚介を使った料理の店が集まっています。出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。この後は、車でおよそ14分、リアス・アーク美術館へ向かいます。",
  [MUSEUM]:
    "気仙沼の港のあたりから、車でおよそ14分、リアス・アーク美術館に着きます。1階の常設展示では、東日本大震災の記録と津波の災害史を伝えており、慰霊の場でもあるので、静かに、敬意をもって見学しましょう。2階の常設展では、三陸地方の歴史・民俗資料や美術作品を見ることができます。開館時間・休館日は公式で確かめましょう。見学のあとは、車でおよそ15分、気仙沼駅の近くで車を返し、気仙沼駅から帰りましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY2: Plan = [
  { id: MEMORIAL, h: 9, m: 0, stay: 30, legs: [] },
  { id: NAKABASHI, h: 9, m: 32, stay: 10, legs: [{ mode: "walk", min: 2 }] },
  { id: PARK, h: 9, m: 44, stay: 38, legs: [{ mode: "walk", min: 2 }] },
  { id: DENSHOKAN, h: 11, m: 1, stay: 60, legs: [{ mode: "car", min: 39 }] },
  { id: KAMEYAMA, h: 12, m: 50, stay: 60, legs: [{ mode: "car", min: 27 }, { mode: "other", min: 22 }] },
  { id: LUNCH, h: 14, m: 41, stay: 45, legs: [{ mode: "other", min: 30 }, { mode: "car", min: 21 }] },
  { id: MUSEUM, h: 15, m: 40, stay: 65, legs: [{ mode: "car", min: 14 }] },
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
  const expectedIds = [MEMORIAL, NAKABASHI, PARK, DENSHOKAN, LUNCH, KAMEYAMA, MUSEUM];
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
