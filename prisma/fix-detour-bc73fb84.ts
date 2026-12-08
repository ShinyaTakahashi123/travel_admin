/**
 * 「遠回り」直し(docs/specs/20261128-detour-fix.md、しおりえ(制作補助)担当)。
 * 対象: bc73fb84「白米千枚田と見附島、能登半島の絶景を巡るドライブプラン」1日目(差17.1km)。
 *
 * もとの並び(總持寺祖院→白米千枚田→輪島塗会館→道の駅輪島ふらっと訪夢→見附島→イカの駅つくモール)は、
 * 總持寺祖院(南西)から白米千枚田(北東)へ行ったあと、輪島市街(輪島塗会館・道の駅、總持寺祖院寄り)へ
 * 戻り、そこから再び東(見附島・珠洲側)へ向かう、行ったり来たりの形になっていた。
 * 行き先・滞在は変えず、總持寺祖院→輪島塗会館→道の駅(昼食)→白米千枚田→見附島→イカの駅の順に
 * 入れ替えることで、南西→市街→北東→東という一方向の並びになる。
 *
 * 差(km)の確認(入口・帰りの点=のと里山空港を固定、企画運営2026-11-28指摘の数え方):
 *   もとの並び(空港含む)116.03km／最短(空港固定、間の6か所を並べ替え自由)98.90km／差17.13km
 *   直した並び(空港含む)98.90km(=最短と同じ。昼食11:30〜13:30・最後の出発15:00〜17:00の決まりを
 *   守ったうえで、これが最短の並びになる)
 *
 * 区間はすべてmeasure-route(car)で測り直した(2026-11-28、OSRM、PC全体のロック・控え経由):
 *   總持寺祖院→輪島塗会館: 19388.8m・1705.1秒→ceil29分+5=34分
 *   輪島塗会館→道の駅輪島ふらっと訪夢: 1131.6m・159.1秒→ceil3分+5=8分(もとは逆向きで5分)
 *   道の駅輪島ふらっと訪夢→白米千枚田: 10596m・1027.6秒→ceil18分+5=23分
 *   白米千枚田→見附島: 31519.2m・2469.6秒→ceil42分+5=47分
 *   見附島→イカの駅つくモール: 12949.5m・1205.1秒→ceil21分+5=26分(並びは変わらないが測り直し。もとは20分)
 *
 * 時刻: 總持寺祖院の始まりを、昼食(道の駅)が11:30〜13:30に収まるよう、日帰りの始まりの決まり
 *   (8:30〜9:30)の範囲内で8:45→9:30に遅らせた(滞在は延ばしていない。決まりA)。
 *   總持寺祖院 9:30(滞在65、もとのまま)→34分→輪島塗会館 11:09(滞在25、もとのまま)→8分→
 *   道の駅輪島ふらっと訪夢(昼食) 11:42(滞在55、もとのまま。11:30〜13:30の内)→23分→
 *   白米千枚田 13:00(滞在55、もとのまま)→47分→見附島 14:42(滞在55、もとのまま)→26分→
 *   イカの駅つくモール 16:03(滞在50、もとのまま、出発16:53は15:00〜17:00の内)
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す(もとの文に移動の分数が無い箇所は、
 * 今回も分数を足さず、文体をそろえた)。本文の中身(事実の説明)は変えない。
 * 説明文(description)は、順番を示す言い回しが無いため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-detour-bc73fb84.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "bc73fb84";
const DAY1_ID = "f7449e43-a82d-4d7b-a70a-e4ae62ddedb9";
const SOJI = "7ad99d09-9b0b-4e3a-955b-399ef34079ca";
const SENMAIDA = "199ea180-9fc3-4151-9d72-158cf849f0bd";
const NURIWAN = "f569beb8-5fdf-4be2-a2f8-c7b0aaf78a04";
const MICHINOEKI = "94915455-bf47-455a-a271-cf93d2ad0089";
const MITSUKE = "1f67765d-914a-4723-ae7c-db642e946cf0";
const IKA = "5892cacc-6fad-4521-ba1e-e9f64e1df151";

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
  [SOJI]:
    "のと里山空港の近くでレンタカーを借りて、車でおよそ25分、能登半島ドライブの旅は總持寺祖院(そうじじそいん)から始まります。曹洞宗の大本山の一つで、元亨元年(1321)に瑩山紹瑾禅師(けいざんじょうきんぜんじ)によって開かれました。明治31年(1898)の大火で伽藍の多くを焼失したのち本山機能は横浜の總持寺へ移りましたが、ここ祖院には歴史ある建物が今も残り、曹洞宗の聖地として大切にされています。令和6年(2024)の能登半島地震で建物の一部が被害を受け、現在も修復工事が続いていますが、拝観は限定的に再開されています。見学の際は、あらかじめ拝観の予約状況を公式サイトで確かめましょう。能登半島では道路の通行止めや規制があることもあるので、出かける前に最新の道路情報を確かめ、復旧の作業や地域の暮らしの妨げにならないよう気をつけましょう。静かに、敬意をもって見学しましょう。見学を終えたら、車で34分ほど、輪島塗会館へ向かいましょう。",
  [NURIWAN]:
    "總持寺祖院から車で34分ほど、次に訪れるのは輪島塗会館です。輪島塗は、堅牢な下地づくりと、金や銀をあしらった蒔絵・沈金の加飾を特徴とする、400年以上の歴史を持つ漆器です。会館の1階には、市内60以上の漆器店の品が集まり、椀や盆、アクセサリーなど、さまざまな輪島塗の品を見ることができます。2階の輪島塗資料展示室は、現在見学できません。能登半島地震で輪島塗の生産は大きな打撃を受けましたが、職人たちの手によって復興が続けられています。見学を終えたら、車で道の駅輪島ふらっと訪夢へ向かいましょう。",
  [MICHINOEKI]:
    "お昼は、道の駅輪島ふらっと訪夢(ほうむ)でとりましょう。輪島の食や特産品が集まる道の駅で、地元の魚介や野菜を使った食事処、売店が入っています。能登の恵みを味わいながら、ゆっくりと休憩しましょう。お腹を満たしたら、車で白米千枚田へ向かいましょう。",
  [SENMAIDA]:
    "道の駅輪島ふらっと訪夢から車でおよそ23分、次に訪れるのは白米千枚田(しろよねせんまいだ)です。日本海に面した急な斜面に、およそ1000枚もの小さな田んぼが幾重にも連なるこの棚田は、狭く不揃いな形のため農業機械が入れず、今も人の手で稲作が続けられています。令和6年(2024)の能登半島地震では、棚田の多くにひび割れなどの被害が生じましたが、地元の方々の手によって復旧作業が続けられています。今も見学できますが、実際に耕作が行われている農地なので、あぜ道には立ち入らず、決められた見学場所から景色を楽しみましょう。海と棚田が重なり合う、この土地ならではの風景をゆっくり眺めてみましょう。見学を終えたら、車で見附島へ向かいましょう。",
  [MITSUKE]:
    "白米千枚田から車でおよそ47分、次に訪れるのは見附島(みつけじま)です。弘法大師が佐渡から渡ってきた際、最初に見つけた島であることからこの名がついたと伝えられ、その姿が軍艦に似ていることから、かつて「軍艦島」の呼び名でも親しまれてきました。令和6年(2024)の能登半島地震やその後の影響で島の一部が崩れ、以前とは違う姿になっています。それでも海に浮かぶその存在感は変わらず、今も能登を代表する景観の一つとして多くの人に親しまれています。崩落のおそれがあるため、島に近づいたり渡ったりすることはできません。現在の島の様子は、公式サイトや現地の最新情報であらかじめ確かめましょう。今の見附島の姿を、静かに眺めましょう。見学を終えたら、車でイカの駅つくモールへ向かいましょう。",
  [IKA]:
    "見附島から車でおよそ26分、旅の最後に訪れるのはイカの駅つくモールです。小木港のイカ漁と、九十九湾(つくもわん)の美しい景色をテーマにした施設で、巨大な「イカキング」のモニュメントが出迎えてくれます。令和6年(2024)の能登半島地震の津波で施設は浸水する被害を受けましたが、地元の人々の手によって再開され、売店や食事処も営業を取り戻しています。九十九湾を眺めたら、車でおよそ40分ののと里山空港へ戻り、レンタカーを返しましょう。能登半島ドライブの旅を締めくくりましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: SOJI, h: 9, m: 30, stay: 65, legs: [] },
  { id: NURIWAN, h: 11, m: 9, stay: 25, legs: [{ mode: "car", min: 34 }] },
  { id: MICHINOEKI, h: 11, m: 42, stay: 55, legs: [{ mode: "car", min: 8 }] },
  { id: SENMAIDA, h: 13, m: 0, stay: 55, legs: [{ mode: "car", min: 23 }] },
  { id: MITSUKE, h: 14, m: 42, stay: 55, legs: [{ mode: "car", min: 47 }] },
  { id: IKA, h: 16, m: 3, stay: 50, legs: [{ mode: "car", min: 26 }] },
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
  const expectedIds = [SOJI, SENMAIDA, NURIWAN, MICHINOEKI, MITSUKE, IKA];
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
