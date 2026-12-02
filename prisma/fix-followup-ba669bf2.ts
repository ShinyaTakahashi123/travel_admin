/**
 * 別件の直し(docs/specs/20261202-followup-fix.md、しおりえ(制作補助)担当)。
 * 対象: ba669bf2「四国八十八か所 3」2日目 2-3-4
 * (金剛頂寺→御田八幡宮→道の駅キラメッセ室戸のあたりで昼食)。
 *
 * 金剛頂寺(A)と昼食の場所(C、道の駅キラメッセ室戸のあたり)は直線1186mしか離れていないが、
 * 間に離れた御田八幡宮(B、直線2.7kmほど)をはさんで北へ行ってから南へ戻る並びになっていた
 * (昼食の時刻の枠(11:30〜13:30)が決まりにあった間は直せなかった。680aaa5eで枠を外したため、
 * このたび並べ直す)。B・Cを入れ替え、金剛頂寺→昼食→御田八幡宮→モネの庭の順にした
 * (行き先・滞在は変えない。札所の番号順(25番津照寺→26番金剛頂寺→…→27番神峯寺)は変わらない。
 * 御田八幡宮・昼食はいずれも札所ではない)。
 *
 * 区間はすべてmeasure-route(car)で測り直した(2026-12-02、OSRM、PC全体のロック・控え経由。
 * 車は+5分の補いあり、秒のまま切り上げてから+5。内容確認2・法務2 12/2指摘:
 * 小数1桁に丸めてからceilすると1分少なく出る区間があったため、秒のまま切り上げに直した):
 *   金剛頂寺→昼食: 4802m・470.7秒=7.8分→ceil8+5=13分(もとの金剛頂寺→御田八幡宮16分の代わり)
 *   昼食→御田八幡宮: 3202m・165.4秒=2.8分→ceil3+5=8分(もとの御田八幡宮→昼食8分と同じ区間)
 *   御田八幡宮→モネの庭: 18153m・882.9秒=14.7分→ceil15+5=20分(もとの昼食→モネの庭22分の代わり)
 *   入れ替えと関係ない区間(測り直して確認。もとの分のまま、変更なし): モネの庭→神峯寺
 *   13206m・1262.5秒=21.04分→ceil22+5=27分(もとの27分のまま)、神峯寺→伊尾木洞
 *   10246m・1105.6秒=18.4分→ceil19+5=24分(もとの24分のまま)、伊尾木洞→野良時計
 *   4509m・362.5秒=6.04分→ceil7+5=12分(もとの12分のまま)
 *
 * 移動の合計(金剛頂寺から先、入れ替えの3区間): もとの並び(8004+3202+20978=32184m)→
 * 直した並び(4802+3202+18153=26157m、6027m・約19%縮む)
 *
 * 時刻: 金剛頂寺09:55(滞在45、もとのまま)→昼食10:53(滞在40)→御田八幡宮11:41(滞在39)→
 *   モネの庭12:40(滞在70)→神峯寺14:17(滞在50)→伊尾木洞15:31(滞在30)→野良時計16:13
 *   (滞在25、出発16:38は決まりの15:00〜17:00の内)。1番目(津照寺)と2番目(金剛頂寺)の到着は
 *   区間・時刻とも変更なし。
 *
 * メモの書き出し・結びを新しい並びに合わせる。本文の中身(事実の説明)は変えない。
 * 説明文には2日目の内部の順番の記載がないため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-followup-ba669bf2.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "ba669bf2";
const DAY2_ID = "d990e60c-d709-477b-a8c2-22fb3c476442";
const TSUSHOJI = "74af13a8-97ad-41ae-ae8f-afc694b09b0f";
const KONGOCHOJI = "c8af6ead-a932-45d7-8e73-b4877216e2d9";
const ODA = "a64bc8d0-1309-4ae7-b31c-503d7fc99628";
const LUNCH = "2b319c6e-2896-4498-8055-fc033f68d6a6";
const MONET = "7bf35b06-9a45-4c7e-b694-43290122e92b";
const KOUMINEJI = "733625f1-9ec6-4572-9090-ede6f45b675a";
const IOKIDO = "ca2d225c-e74c-4c25-98b0-df1a36528cc3";
const NORADOKEI = "e809b94f-5a02-40a1-a349-98cf267eb41e";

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
  [KONGOCHOJI]:
    "津照寺から車で約15分。大同2年(807年)、弘法大師が平城天皇の勅願を受けて、薬師如来像を自ら彫って開いたと伝わる寺です。地元では、24番最御崎寺の「東寺」に対して「西寺」とも呼ばれています。創建のころは女人禁制とされ、女性は数キロ離れた行当岬から本堂を遥拝していたと伝わります。飢えに苦しむ人々のために大師が炊いた米が尽きることなく増え続けたという「一粒万倍の釜」の言い伝えも残ります。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、車でおよそ13分、道の駅キラメッセ室戸のあたりで昼食にしましょう。",
  [LUNCH]:
    "金剛頂寺から車でおよそ13分。道の駅キラメッセ室戸のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、車でおよそ8分、御田八幡宮へ向かいましょう。",
  [ODA]:
    "道の駅キラメッセ室戸のあたりから車でおよそ8分。室戸市吉良川町の鎮守・御田八幡宮です。この一帯には、1997年に国の重要伝統的建造物群保存地区に選定された町並みが残り、土佐漆喰の白壁に水切り瓦を施した、炭の集散地として栄えた時代の建物が今も立ち並びます。参道前には、保存地区の拠点「吉良川まちなみ館」があり、町並みの歴史を紹介しています。あわせて周辺を歩いてみましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、車でおよそ20分、モネの庭へ向かいましょう。",
  [MONET]:
    "御田八幡宮から車でおよそ20分。フランス・ジヴェルニーにある「モネの庭」財団の指導のもと、モネの精神とともに再現し、平成12年(2000年)に開園した庭園です。水の庭・花の庭・ボルディゲラの庭の3つに分かれており、水の庭には睡蓮の咲く池と太鼓橋があります。本家ジヴェルニーの庭では、睡蓮や橋が、モネが親しんだ浮世絵の色使いに合わせてデザインされたとされます。例年、冬は休園しています。開いている時期や休園日は、公式の案内で確かめましょう。この後は、車でおよそ27分、神峯寺へ向かいましょう。",
  [KOUMINEJI]:
    "モネの庭から車でおよそ27分。神功皇后が戦勝を祈願して天照大神を祀ったのが始まりと伝わる神社に、天平2年(730年)、聖武天皇の勅を受けた行基が十一面観音像を彫って本尊とし、神仏を合わせて祀ったとされます。大同4年(809年)ごろ、弘法大師が伽藍を建て「観音堂」と名づけたと伝わります。明治初めの神仏分離で一時廃寺となり、本尊は26番金剛頂寺に預けられましたが、明治中期に霊場として復興し、大正元年(1912年)に正式な認可を得ました。駐車場から山門まで坂道を上り、山門から本堂まではさらに石段が続きます。急な石段が続くので、歩きやすい靴で、ゆっくり上りましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、車でおよそ24分、伊尾木洞へ向かいましょう。",
  [IOKIDO]:
    "神峯寺から車で約24分。安芸市伊尾木にある洞窟です。暖地性のシダ植物が群生する「伊尾木洞シダ群落」として、国の天然記念物に指定されています。洞内には川が流れているので、濡れてもよい靴で歩きましょう。この後は、車でおよそ12分、野良時計へ向かいましょう。",
  [NORADOKEI]:
    "伊尾木洞から車でおよそ12分。安芸市土居にある、明治時代に地元の地主が手作りで設置したと伝わる時計台です。今も個人の住居の敷地内にあるため、中には入らず、道から眺めましょう。この夜は、安芸市内の宿に泊まりましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY2: Plan = [
  { id: TSUSHOJI, h: 9, m: 0, stay: 40, legs: [] },
  { id: KONGOCHOJI, h: 9, m: 55, stay: 45, legs: [{ mode: "car", min: 15 }] },
  { id: LUNCH, h: 10, m: 53, stay: 40, legs: [{ mode: "car", min: 13 }] },
  { id: ODA, h: 11, m: 41, stay: 39, legs: [{ mode: "car", min: 8 }] },
  { id: MONET, h: 12, m: 40, stay: 70, legs: [{ mode: "car", min: 20 }] },
  { id: KOUMINEJI, h: 14, m: 17, stay: 50, legs: [{ mode: "car", min: 27 }] },
  { id: IOKIDO, h: 15, m: 31, stay: 30, legs: [{ mode: "car", min: 24 }] },
  { id: NORADOKEI, h: 16, m: 13, stay: 25, legs: [{ mode: "car", min: 12 }] },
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
  const expectedIds = [TSUSHOJI, KONGOCHOJI, ODA, LUNCH, MONET, KOUMINEJI, IOKIDO, NORADOKEI];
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
