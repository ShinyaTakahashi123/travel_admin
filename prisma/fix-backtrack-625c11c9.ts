/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: 625c11c9「酒蔵と源氏物語の里を巡る、伏見・宇治ゆったり旅」1日目 4-5-6
 * (竜馬通り商店街→月桂冠大倉記念館→寺田屋)。
 *
 * 竜馬通り商店街(A)と寺田屋(C)は直線でも実測でもごく近く(foot 110m)、次の十石舟(D)の乗船場は
 * 「月桂冠大倉記念館の裏」そのもの(月桂冠(B)から徒歩1分)にあるが、もとの並びはA→B→C→Dと、
 * BとCのあいだを行って戻る形になっていた。B・Cを入れ替え、竜馬通り商店街→寺田屋→月桂冠大倉記念館→
 * 十石舟の順にした(行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-route(foot)で測り直した(2026-12-02、OSRM、PC全体のロック・控え経由。
 * 歩きは+5の補いなし):
 *   竜馬通り商店街→寺田屋: 110m・1.5分→ceil2分
 *   寺田屋→月桂冠大倉記念館: 443m・5.9分→ceil6分(もとの「月桂冠→寺田屋」5分とほぼ同じ区間)
 *   月桂冠大倉記念館→十石舟: 43m・0.6分→ceil1分(もとの「寺田屋→十石舟」10分の代わり。
 *   measure-route(foot)で測ると寺田屋→十石舟も487m・6.5分→ceil7分で、もとの10分とは3分差が
 *   あったが、今回の並べ替えでこの区間自体を使わなくなった)
 *
 * 【同じ1日目で見つかった決まり違反(法務2指摘、2026-12-02)】並べ替えとは別に、測り直す決まりに
 * 沿って確認したところ、2つの区間に直しが必要だった。
 *   1. 御香宮神社→伏見桃山陵: もとの本文・区間は「歩き20分」だが、measure-route(foot)で測ると
 *      1705m・22.8分→ceil23分。3分足りなかったため23分に直す。
 *   2. 伏見桃山陵→竜馬通り商店街: もとの本文・区間は「歩き34分」(foot 2537m・33.8分)で、決まりの
 *      「歩き25分まで」を超える。京阪(伏見桃山駅→中書島駅)も検討したが、陵から駅までの徒歩だけで
 *      20分を超え、乗り換えを含めても歩きとほとんど変わらないため、タクシーにした(measure-route
 *      (car) 2469m・6.5分→ceil7分+5=12分)。メモには、電車でも歩くのと変わらないことを理由として
 *      書き、会社名は書かない。
 *
 * 【十石舟の乗る時刻(2026-12-02)】公式に準ずる案内(京都観光Navi ja.kyoto.travel、国土交通省の
 * 多言語解説)によれば、運航は10:00〜16:20、20分おき(最終16:20発)。月桂冠大倉記念館からの到着が
 * 14:53ごろになるため、次の発は15:00(待ち7分、前例4124d576の「5分以上」を満たす)。月桂冠→十石舟の
 * 区間を、歩き1分+待ち7分(other)=8分とし、乗船(視察開始)の時刻を15:00、滞在60分(もとのまま、
 * 本文の「往復約55分」に対して5分の余裕を含む)とした。
 *
 * 【季節(企画運営の指示、2026-12-02)】itinerary-rules.mdの季節の決まり(冬に主な施設が閉まる・日が
 * 限られるなら季節から冬を外す)により、季節からwinterを外す(["spring","summer","autumn","winter"]
 * →["spring","summer","autumn"])。十石舟の運航期間(例年3月下旬〜12月上旬、京都観光Naviでは
 * 2026年3/20〜12/6)が根拠。メモ・説明文に新しい注意書きは足さない。
 *
 * 移動の合計(竜馬通り商店街〜長建寺の4区間): もとの並び(7+5+10+5=27分、489+443+487+(長建寺まで
 * 変更なし)=1419m)→直した並び(2+6+9+5=22分、110+443+43+(長建寺まで変更なし)=596m、5分・
 * 823m縮む。うち十石舟の9分には待ち7分を含む)
 *
 * 時刻: 城南宮10:57(滞在30、もとのまま)→御香宮神社11:52(滞在20、もとのまま)→伏見桃山陵12:35
 *   (滞在19、区間が23分になり3分後ろへ)→竜馬通り商店街13:06(滞在35、区間がタクシー12分になり
 *   19分前へ)→寺田屋13:43(滞在25)→月桂冠大倉記念館14:14(滞在38)→十石舟15:00(滞在60)→
 *   長建寺16:05(滞在15、出発16:20は1日目で、決まりの15:00〜17:00の内)。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。伏見桃山陵の書き出し「御香宮神社から歩いて約
 * 20分。」→「御香宮神社から歩いて約23分。」、結び「歩いておよそ34分、竜馬通り商店街のあたりへ」→
 * 「電車でも歩くのと変わらないため、タクシーでおよそ12分、竜馬通り商店街のあたりへ」。竜馬通り
 * 商店街の書き出し「伏見桃山陵から歩いておよそ34分」→「伏見桃山陵から、電車でも歩くのと変わらない
 * ため、タクシーでおよそ12分」、結び「歩いておよそ7分、月桂冠大倉記念館へ」→「歩いておよそ2分、
 * 寺田屋へ」。寺田屋の書き出し「記念館から歩いておよそ5分の」→「竜馬通り商店街から歩いておよそ2分
 * の」(結びは、もとから「この後は」の文が無いため変更なし)。月桂冠大倉記念館の書き出し「竜馬通り
 * 商店街のあたりから歩いておよそ7分。」→「寺田屋から歩いておよそ6分。」。十石舟の書き出し「寺田屋
 * から歩いておよそ10分、月桂冠大倉記念館の裏の乗船場へ。」→「月桂冠大倉記念館から歩いてすぐ、裏の
 * 乗船場へ。」(待ち時間は文に書かない)。本文の中身(事実の説明)は変えない。説明文の「月桂冠大倉
 * 記念館や寺田屋を訪ね」は、「や」で並べているだけで厳密な順番を書いていないため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-625c11c9.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "625c11c9";
const DAY1_ID = "f1a9b7e0-6d7c-4434-8163-9c2ceb67ceb7";
const JONANGU = "1e491e77-e80d-4354-be3a-a969428c8f3d";
const GOKONOMIYA = "0c391b3b-4549-4ae2-9130-94d360486240";
const MOMOYAMARYO = "7edec7e0-5c42-45fa-a491-f389485d1b92";
const RYOMA = "855fa3eb-f2bf-4855-be73-a59ff54d789e";
const GEKKEIKAN = "6ff06c2f-d6e3-4db8-92c6-4abee189a2d9";
const TERADAYA = "f80ca22b-1106-42c3-a4a6-607483fb5926";
const JUKKOKU = "d33e4590-420c-427c-9fc3-9d7d5bfe98ab";
const CHOKENJI = "6f776f84-1cc0-40e3-808d-980a58d1a217";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "train" | "walk" | "taxi" | "other"; min: number; line?: string | null };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: l.line ?? null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [MOMOYAMARYO]:
    "御香宮神社から歩いて約23分。明治45年（1912年）に崩御した明治天皇の陵で、その年のうちに陵墓の工事が終わりました。陵の形は上円下方墳で、場所は旧伏見城の本丸跡にあたります。東側には昭憲皇太后の桃山東陵があります。参拝できる時間は宮内庁の案内で確かめ、歩きやすい靴で出かけましょう。お墓のまわりでは、静かに過ごしましょう。この後は、電車でも歩くのと変わらないため、タクシーでおよそ12分、竜馬通り商店街のあたりへ向かい、昼食にしましょう。",
  [RYOMA]:
    "伏見桃山陵から、電車でも歩くのと変わらないため、タクシーでおよそ12分、坂本龍馬ゆかりの竜馬通り商店街のあたりに着きます。寺田屋のすぐそばに続くアーケードの商店街で、カフェや居酒屋など食事処が点在しています。ここで昼食にしましょう。腹ごしらえをしたら、歩いておよそ2分、寺田屋へ向かいましょう。",
  [TERADAYA]:
    "竜馬通り商店街から歩いておよそ2分の、伏見の船宿です。文久2年（1862年）、薩摩藩の急進派の藩士たちがここに集まり、鎮圧に向かった藩士たちとの乱闘になった「寺田屋騒動」の舞台として知られます。慶応2年（1866年）には、泊まっていた坂本龍馬が伏見奉行所の捕り方に襲われましたが、難を逃れました。寺田屋は鳥羽伏見の戦い（1868年）で焼け、今の建物はその後に再建されたものです。見学できる時間は公式の案内で確かめましょう。",
  [GEKKEIKAN]:
    "寺田屋から歩いておよそ6分。寛永14年（1637年）創業の月桂冠が、明治42年（1909年）に建てられた酒蔵を生かして開いている記念館です。米の洗い場の板石を使った土間や、米松の梁による天井など、昔ながらの酒蔵の風情が残ります。展示室では創業からの歴史を史料で紹介し、京都市の有形民俗文化財に指定された酒造用具も並びます。見学の最後には、きき酒処で試飲も楽しめます。お酒は20歳から。",
  [JUKKOKU]:
    "月桂冠大倉記念館から歩いてすぐ、裏の乗船場へ。十石舟は、酒蔵や古い町並みが連なる川を進み、三栖閘門まで往復する遊覧船です（往復約55分）。途中で舟を降りて、昭和4年（1929年）につくられた三栖閘門を見学してから戻ります。港町伏見は豊臣秀吉がその基礎をつくったとされ、かつては水運で栄えました。運航は例年3月〜12月ごろ（8月は一部の期間のみ）で、運休の日もあります。出航の時間とあわせて公式の案内で確かめ、予約してから出かけましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: JONANGU, h: 10, m: 57, stay: 30, legs: [] },
  { id: GOKONOMIYA, h: 11, m: 52, stay: 20, legs: [{ mode: "train", min: 25, line: "近鉄京都線" }] },
  { id: MOMOYAMARYO, h: 12, m: 35, stay: 19, legs: [{ mode: "walk", min: 23 }] },
  { id: RYOMA, h: 13, m: 6, stay: 35, legs: [{ mode: "taxi", min: 12 }] },
  { id: TERADAYA, h: 13, m: 43, stay: 25, legs: [{ mode: "walk", min: 2 }] },
  { id: GEKKEIKAN, h: 14, m: 14, stay: 38, legs: [{ mode: "walk", min: 6 }] },
  { id: JUKKOKU, h: 15, m: 0, stay: 60, legs: [{ mode: "walk", min: 1 }, { mode: "other", min: 7 }] },
  { id: CHOKENJI, h: 16, m: 5, stay: 15, legs: [{ mode: "walk", min: 5 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const itinerary = await prisma.itinerary.findUniqueOrThrow({ where: { id: itineraryId }, select: { seasons: true } });
  const SEASONS_FROM = ["spring", "summer", "autumn", "winter"];
  const SEASONS_TO = ["spring", "summer", "autumn"];
  if (JSON.stringify(itinerary.seasons) !== JSON.stringify(SEASONS_FROM)) throw new Error(`季節がもとの想定と違います: ${itinerary.seasons}`);

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [JONANGU, GOKONOMIYA, MOMOYAMARYO, RYOMA, GEKKEIKAN, TERADAYA, JUKKOKU, CHOKENJI];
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

  console.log("\n=== 季節 ===");
  console.log(`もと: ${itinerary.seasons}`);
  console.log(`直後: ${SEASONS_TO}`);

  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const [id, m] of Object.entries(MEMO)) if (m.includes(w)) console.log(`⚠ ${byId.get(id)!.name}: 「${w}」があります`);
  }
  for (const w of ["タクシー会社", "個人タクシー"]) {
    for (const [id, m] of Object.entries(MEMO)) if (m.includes(w)) console.log(`⚠ ${byId.get(id)!.name}: メモに「${w}」が含まれています(会社名を書かない決まり)`);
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
    await tx.itinerary.update({ where: { id: itineraryId }, data: { seasons: SEASONS_TO } });
  });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
