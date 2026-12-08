/**
 * 「遠回り」直し(docs/specs/20261128-detour-fix.md、しおりえ(制作補助)担当)。
 * 対象: 8ddcabc5「高千穂神社の夜神楽と国見ヶ丘の雲海、伝統と絶景の1泊2日」2日目(差8.1km)。
 *
 * もとの並び(国見ヶ丘→秋元神社(南)→あまてらす鉄道(町)→水族館(町)→道の駅青雲橋(東、昼食)→
 * トンネルの駅(町)→高千穂の湯(町))は、南(秋元神社)・町・東(青雲橋)・町と、行ったり来たりする
 * 形になっていた。国見ヶ丘(6:00の日の出前、動かせない)と高千穂の湯(最後の湯上がり、動かさない)
 * の位置は変えず、間を国見ヶ丘→トンネルの駅→水族館→秋元神社→道の駅青雲橋(昼食)→あまてらす鉄道→
 * 高千穂の湯の順に入れ替えた(町の2か所を先に、南→東と順につなげ、戻りを減らした)。
 *
 * 差(km)の確認(宿(天岩戸のあたり)・高千穂バスセンターを固定、企画運営2026-11-28指摘の数え方):
 *   もとの並び(宿・バスセンター含む)47.39km／最短(国見ヶ丘を最初・高千穂の湯を最後に固定、
 *   間の5か所を並べ替え自由)39.94km(昼食11:30〜13:30の決まりを守ったうえでの最短)
 *
 * 国見ヶ丘のあと、いったん宿に戻って朝食・チェックアウトをすませる時間は、もとの文のまま
 * (区間として保存されていないため測り直しの対象外)。もとは「宿→秋元神社28分」で9:30着
 * だったので、朝食等にかかる時間は(07:10(国見ヶ丘の終わり)から9:30までの140分)-28分=112分と
 * みなし、新しい1番目(トンネルの駅)への区間だけ測り直して、同じ112分のあとに足した。
 *
 * 区間はすべてmeasure-route(car)で測り直した(2026-11-28、OSRM、PC全体のロック・控え経由):
 *   宿→トンネルの駅(参考。もとの「宿→秋元神社28分」の代わりに使う): 10266m・667(≒11.1分)秒
 *     →ceil12分+5=17分
 *   トンネルの駅→水族館: 5324.6m・486.6秒→ceil9分+5=14分
 *   水族館→秋元神社: 14151.3m・1111.6秒→ceil19分+5=24分
 *   秋元神社→道の駅青雲橋: 17457.2m・1301.4秒→ceil22分+5=27分
 *   道の駅青雲橋→あまてらす鉄道: 10651.3m・573秒→ceil10分+5=15分
 *   あまてらす鉄道→高千穂の湯: 1835.5m・183.8秒→ceil4分+5=9分
 *
 * 時刻: 国見ヶ丘6:00(滞在70、もとのまま。日の出前の決まった時刻)→(宿に戻り朝食・支度、112分)→
 *   トンネルの駅9:19(滞在30、もとのまま)→水族館10:03(滞在50)→秋元神社11:17(滞在55)→
 *   道の駅青雲橋(昼食)12:39(滞在60。11:30〜13:30の内)→あまてらす鉄道13:54(滞在75)→
 *   高千穂の湯15:18(滞在70、出発16:28は最終日の15:00〜17:00の内)
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。本文の中身(事実の説明)は変えない。
 * 「朝食をすませたら、宿から車でおよそ〇分です」の書き出しは、新しい1番目(トンネルの駅)へ移した。
 * 説明文は、2日目の順番を示す言い回しが無いため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-detour-8ddcabc5.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "8ddcabc5";
const DAY2_ID = "81dd78ef-27d5-40fe-bd1c-b1a4b3ae6d6d";
const KUNIMI = "a60f4bbc-0cd6-41c9-9144-42f84fc648a7";
const AKIMOTO = "54c2a9aa-ad46-4553-9aa2-a4bee1b3c5e4";
const AMATERASU = "2de1bc0a-f1c9-4f11-ad1d-c1c140d26666";
const AQUARIUM = "ce96d191-fcb9-4b9e-a493-691c9d7fd969";
const SEIUNBASHI = "2ce47b13-f551-4ae0-ba1a-87dfd2a704ab";
const TUNNEL = "af51cd59-5eec-46b4-a30a-ff77b7623959";
const YU = "308f5c0b-5a92-4e33-b38b-569ef2e18779";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "car"; min: number };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null as string | null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [TUNNEL]:
    "朝食をすませたら、宿から車でおよそ17分です。トンネルの駅は、未完成に終わった九州横断鉄道のトンネルを使って、焼酎を樽で貯蔵している観光物産館です。お酒は20歳から。車を運転する人は飲まないようにしましょう。休みの日は公式の案内で確かめましょう。続いては、車でおよそ14分の高千穂峡淡水魚水族館へ向かいましょう。",
  [AQUARIUM]:
    "トンネルの駅からは、車でおよそ14分です。高千穂峡淡水魚水族館は、近くの玉垂の滝から引いた湧水を使った小さな水族館で、五ヶ瀬川水系に生きるヤマメやドンコなどの淡水魚のほか、チョウザメといった珍しい魚まで、およそ100種類もの魚を間近で見ることができます。ゆったりと泳ぐ魚たちを眺めながら、旅の疲れをひと休みさせるのにちょうどよい規模です。続いては、車でおよそ24分の秋元神社へ向かいましょう。",
  [AKIMOTO]:
    "水族館から車でおよそ24分です。山道が続くため、引き続き安全運転を心がけましょう。秋元神社は、山あいにひっそりと立つ神社で、拝殿は鬼門の方角を封じるように建てられています。本殿の裏には、穴の空いた大岩があり、古くからこの地が神聖な場所とされてきたことをうかがわせます。奥には「太子ヶ窟(たいしがいわや)」と呼ばれる洞窟もあり、これこそが天照大御神の隠れた本当の天岩戸ではないかという説も伝えられています。山からの湧き水は「稀にみる名水」と呼ばれ、澄んだ空気とともに、人里離れた静けさを味わうことができます。静かに、敬意をもってお参りください。続いては、車でおよそ27分の道の駅青雲橋へ向かいましょう。",
  [SEIUNBASHI]:
    "秋元神社からは、車でおよそ27分です。到着したら、まずは展望デッキから青雲橋を眺めてみましょう。柵から身を乗り出さないようにしましょう。青雲橋は、日之影川に架かる橋長410m、水面からの高さ137mのアーチ橋で、国道に架かる道路橋としては東洋一の高さとされています。天空に浮かぶような橋の姿は、遥か下から見上げると、その大きさに圧倒されます。ひと通り眺めたら、道の駅内の食事処で昼食をとりましょう。続いては、車でおよそ15分の高千穂あまてらす鉄道へ向かいましょう。",
  [AMATERASU]:
    "道の駅青雲橋からは、車でおよそ15分です。高千穂あまてらす鉄道は、かつて運行していた旧国鉄高千穂線の線路を活用した観光施設で、オープンエアのグランド・スーパーカートに乗って、高さ105mの高千穂鉄橋の上を渡ることができます。眼下に広がる山あいの田園風景や、五ヶ瀬川の渓谷を、ゆっくりと走るカートから眺める時間は格別です。運転士による演出や、トンネル内の飾りつけも見どころの一つです。乗車中は係員の案内に従い、身を乗り出したり物を落としたりしないよう気をつけましょう。受付を済ませたら、駅舎内には売店もあります。天候によっては運休となることもあるので、あらかじめ確認しておくと安心です。続いては、車でおよそ9分の高千穂の湯へ向かいましょう。",
  [YU]:
    "高千穂あまてらす鉄道からは、車でおよそ9分です。高千穂の湯は、高台に立つ日帰り温泉施設で、内湯や露天風呂、サウナなどを備えています。露天風呂からは、高千穂の町並みや周囲の山々を見渡すことができ、2日間歩き回った体をゆっくりとほぐすことができます。浴場では、ほかの方が写らないよう撮影は控え、長湯を避けて水分をとりながら楽しみましょう。湯上がりには、休憩スペースでひと息ついて、旅の余韻に浸ってみましょう。高千穂神社の夜神楽と国見ヶ丘の雲海、伝統と絶景を巡った1泊2日も、ここで締めくくりです。帰りは、高千穂バスセンターまで車でおよそ5分です。そこから延岡方面へのバスや、レンタカーの返却をすませましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY2: Plan = [
  { id: KUNIMI, h: 6, m: 0, stay: 70, legs: [] },
  { id: TUNNEL, h: 9, m: 19, stay: 30, legs: [{ mode: "car", min: 17 }] },
  { id: AQUARIUM, h: 10, m: 3, stay: 50, legs: [{ mode: "car", min: 14 }] },
  { id: AKIMOTO, h: 11, m: 17, stay: 55, legs: [{ mode: "car", min: 24 }] },
  { id: SEIUNBASHI, h: 12, m: 39, stay: 60, legs: [{ mode: "car", min: 27 }] },
  { id: AMATERASU, h: 13, m: 54, stay: 75, legs: [{ mode: "car", min: 15 }] },
  { id: YU, h: 15, m: 18, stay: 70, legs: [{ mode: "car", min: 9 }] },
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
  const expectedIds = [KUNIMI, AKIMOTO, AMATERASU, AQUARIUM, SEIUNBASHI, TUNNEL, YU];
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
