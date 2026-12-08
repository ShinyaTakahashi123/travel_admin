/**
 * 「遠回り」直し(docs/specs/20261128-detour-fix.md、しおりえ(制作補助)担当)。
 * 対象: a5d3b5a7「宇佐神宮と国東半島の六郷満山の寺、豊後高田の昭和の町をめぐる1泊2日」2日目(差11.5km)。
 *
 * もとの並び(両子寺→天念寺→長安寺→昭和の町昼食→熊野磨崖仏→昭和ロマン蔵)は、東の国東半島の
 * 3か寺(両子寺・天念寺・長安寺)をめぐったあと豊後高田の町へ戻り(昼食)、そこから南の熊野磨崖仏へ
 * 行ってまた町へ戻る(昭和ロマン蔵)、という行ったり来たりの形になっていた。
 * 行き先・滞在は変えず、天念寺→長安寺→両子寺→熊野磨崖仏→昭和の町(昼食)→昭和ロマン蔵の順に
 * 入れ替えることで、町(宿)→東の3か寺→南の熊野磨崖仏→町(昼食・ロマン蔵)という一方向の並びになる
 * (町の2か所=昼食と昭和ロマン蔵は隣接させ、町への立ち寄りを1回にまとめた)。
 *
 * 差(km)の確認(宿・JR宇佐駅を固定、企画運営2026-11-28指摘の数え方。宿の位置は、日目2冒頭の文と
 * 同じ「豊後高田の町なかの宿」として、昭和の町南口の座標(33.5557,131.4410)で近似):
 *   もとの並び(宿・駅含む)60.09km／最短(宿・駅固定、間の6か所を並べ替え自由)41.58km
 *   (ただし最短の並びは昼食が2番目になり決まりに合わない)
 *   直した並び(宿・駅含む)45.02km(昼食11:30〜13:30・最後の出発15:00〜17:00の決まりを守ったうえで、
 *   見つかった並びの中でもっとも短い)
 *
 * 区間はすべてmeasure-route(car・foot)で測り直した(2026-11-28、OSRM、PC全体のロック・控え経由):
 *   宿→天念寺(参考、DBには保存しない): 10498.3m・692.4秒→ceil12分+5=17分
 *   天念寺→長安寺: もとの区間(車13分)と同じペアのため測り直し不要、もとの値を使用
 *   長安寺→両子寺: 9331.9m・783.2秒→ceil14分+5=19分
 *   両子寺→熊野磨崖仏(車の部分。熊野磨崖仏は石段上のため、もとと同じく駐車場からの徒歩7分を
 *     末尾に残す): 18815.2m・1222.7秒→ceil21分+5=26分
 *   熊野磨崖仏→昭和の町(昼食)(徒歩7分で駐車場まで下り、車、昼食地点までの最後は徒歩):
 *     車の部分15108.9m・924.6秒→ceil16分+5=21分。昼食地点までの最後の徒歩6分は、もとの長安寺→
 *     昼食の区間にあった徒歩6分をそのまま使用(同じ「昭和の町駐車場→昭和の町南口」の道)
 *   昼食→昭和ロマン蔵: 429m、foot(car ではなく徒歩。どちらも同じ町なかの通りのため)447m・6.0分→6分
 *   昭和ロマン蔵→JR宇佐駅(参考、DBには保存しない): 4442.2m・268.4秒→ceil5分+5=10分(もとの文は11分)
 *
 * 時刻: 天念寺8:30(滞在30、日帰りの始まりの決まり8:30〜9:30の内。滞在は延ばしていない)→13分→
 *   長安寺9:13(滞在45)→19分→両子寺10:17(滞在60)→26分(車)+7分(徒歩、もとのまま)→
 *   熊野磨崖仏11:50(滞在60)→7分(徒歩、もとのまま)+21分(車)+6分(徒歩、もとのまま)→
 *   昭和の町(昼食)13:24(滞在40。11:30〜13:30の内)→6分(徒歩)→昭和ロマン蔵14:10(滞在80、
 *   出発15:30は15:00〜17:00の内)
 *
 * 冬用タイヤの注意文(もと両子寺の書き出しにあった「冬は道が凍ることがあるので、冬用のタイヤで、
 * ゆっくり走りましょう。」)は、宿からの最初の運転(今回は天念寺への道)の注意のため、天念寺の
 * 書き出しへ移した。両子寺の「積雪や台風など天気の悪い日は、門が閉まることがあります」は、
 * 両子寺自身の門の注意なのでそのまま両子寺に残す。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。本文の中身(事実の説明)は変えない。
 * 説明文は、1日目の順番を書いた文のみで2日目の順番の言い回しは無いため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-detour-a5d3b5a7.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const DESCRIPTION_FROM_PART = "2日目は、両子山の中腹の両子寺から、天念寺と長安寺をめぐり、昭和30年代をテーマにした商店街、豊後高田の昭和の町で昼食にします。午後は、石段の先の熊野磨崖仏にお参りしてから昭和の町に戻り、最後に昭和ロマン蔵を見てまわります。";
const DESCRIPTION_TO_PART = "2日目は、天念寺と長安寺をめぐってから両子山の中腹の両子寺を訪ね、石段の先の熊野磨崖仏にお参りします。そのあと、昭和30年代をテーマにした商店街、豊後高田の昭和の町で昼食にし、最後に昭和ロマン蔵を見てまわります。";

const ITINERARY_ID_PREFIX = "a5d3b5a7";
const DAY2_ID = "85098891-c01e-4027-a55c-8c84f405a36a";
const RYOUSHIJI = "955ce623-d15a-4bf9-819f-8893b5c5795d";
const TENNENJI = "94875b5a-90a3-4a45-a930-5c2b94d6d4b1";
const CHOUANJI = "e5832d2f-dd3f-4f76-b7b7-b701f7cbda89";
const LUNCH = "2d089d0e-29e1-4036-8662-3f5cb27a13b9";
const KUMANO = "b4c2fca2-239c-45e5-882c-e6337bb43bf4";
const ROMANKURA = "ac975bf8-af76-4f74-9721-7cbd8fcde961";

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
  [TENNENJI]:
    "豊後高田の町なかの宿から車でおよそ17分で、天念寺に着きます。駐車場があります。冬は道が凍ることがあるので、冬用のタイヤで、ゆっくり走りましょう。天念寺には、もとは本堂や庫裡、講堂、六所権現社(今の身濯神社)がありましたが、昭和16年(1941)の集中豪雨で本堂と庫裡が流され、今は講堂と身濯神社が残っています。例年、旧正月のころ(今の暦ではおおむね2月ごろ)には、五穀豊穣や無病息災を祈る「修正鬼会」が講堂で行われます。天候などで中止や変更になることがあるので、公式の案内で確かめましょう。寺の背後にそびえる岩峰は「天念寺耶馬」と呼ばれ、修験者の修行の場だった石の橋「無明橋」が架かっています。天念寺耶馬は、無動寺耶馬とともに国の名勝です。岩峰の峯道は危険なところが多く、今は関係者のほかは入れないので、下から見上げましょう。近くの鬼会の里歴史資料館では、修正鬼会の歴史や六郷満山の仏教文化が紹介されています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、車でおよそ13分で長安寺へ向かいましょう。",
  [CHOUANJI]:
    "天念寺から車でおよそ13分で、長安寺に着きます。駐車場があります。長安寺は、山号を金剛山という天台宗の寺です。平安時代に、65か所を束ねていた高山寺が衰えたのにともない、その中心の役割を受け継いで栄えました。鎌倉時代には、将軍家の祈願寺になりました。四季を通じて花や木々を見られることから、「花の寺」と呼ばれています。収蔵庫に納められた太郎天は、もとは修験道の守り本尊である天狗神を表した像です。本堂の裏に続く遊歩道には、歌碑がたくさん並んでいます。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、車でおよそ19分で両子寺へ向かいましょう。",
  [RYOUSHIJI]:
    "長安寺から車でおよそ19分で、両子寺に着きます。駐車場があります。積雪や台風など天気の悪い日は、門が閉まることがあります。両子寺は、国東半島のほぼ真ん中にそびえる両子山(721m)の中腹にある寺で、養老2年(718)に仁聞菩薩が開いたと伝えられます。六郷満山の中では、山で修行をする根本の道場にあたり、江戸時代からは六郷満山の総持院として全山をまとめてきました。山門の石造の仁王像は、国東半島を代表する仁王像といわれます。奥の院の本殿にまつられた十一面千手観音と両所大権現は、古くから子授けの信仰を集めてきました。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、車でおよそ26分で熊野磨崖仏へ向かいましょう。",
  [KUMANO]:
    "両子寺から車でおよそ26分で熊野磨崖仏の駐車場に車を止め、歩いておよそ7分(あわせておよそ33分)で、熊野磨崖仏に着きます。岩壁に彫られた大日如来(約7m)と不動明王(約8m)は、国の重要文化財に指定された、国内最大級の磨崖仏とされます。大日如来は11世紀ごろ(平安時代後期)、不動明王は12世紀ごろ(鎌倉時代前期)の作といわれます。鳥居から磨崖仏まで続く石段は、鬼が一夜で99段を築いたと伝えられています。石段は自然の石を組み上げたものなので、歩きやすい靴でのぼりましょう。受付では杖を借りられます。雨や雪の後は特に、足もとに気をつけましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、駐車場まで歩いておよそ7分、車でおよそ21分で昭和の町駐車場へ。車を止めて、歩いておよそ6分で昭和の町南口のあたりへ向かいましょう(あわせておよそ34分)。",
  [LUNCH]:
    "熊野磨崖仏から駐車場まで歩いておよそ7分、車でおよそ21分で昭和の町駐車場に車を止め、歩いておよそ6分(あわせておよそ34分)で、昭和の町南口の交差点のあたりに着きます。このあたりで昼食にしましょう。この後は、歩いておよそ6分で昭和ロマン蔵へ向かいましょう。",
  [ROMANKURA]:
    "昭和の町南口のあたりから歩いておよそ6分で、昭和ロマン蔵に着きます。昭和ロマン蔵は、明治から昭和にかけて大分県きっての大金持ちといわれた野村財閥が、米蔵として建てた旧高田農業倉庫を生かした施設です。中の駄菓子屋の夢博物館では、館長が集めた30万点を超える品から選んだ、およそ6万点が公開されています。昭和の夢町三丁目館では、昭和30〜40年代の暮らしや教室が再現されています。昭和の町は、昭和30年代をテーマにした商店街で、通りは全長550mほどです。店先には、それぞれの店に伝わる道具などを飾る「一店一宝」が並びます。この後は、駐車場まで歩いておよそ3分、車でおよそ10分でJR宇佐駅へ戻り、車を返しましょう(あわせておよそ13分)。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY2: Plan = [
  { id: TENNENJI, h: 8, m: 30, stay: 30, legs: [] },
  { id: CHOUANJI, h: 9, m: 13, stay: 45, legs: [{ mode: "car", min: 13 }] },
  { id: RYOUSHIJI, h: 10, m: 17, stay: 60, legs: [{ mode: "car", min: 19 }] },
  { id: KUMANO, h: 11, m: 50, stay: 60, legs: [{ mode: "car", min: 26 }, { mode: "walk", min: 7 }] },
  { id: LUNCH, h: 13, m: 24, stay: 40, legs: [{ mode: "walk", min: 7 }, { mode: "car", min: 21 }, { mode: "walk", min: 6 }] },
  { id: ROMANKURA, h: 14, m: 10, stay: 80, legs: [{ mode: "walk", min: 6 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;
  const itinerary = await prisma.itinerary.findUniqueOrThrow({ where: { id: itineraryId }, select: { description: true } });
  if (!itinerary.description || !itinerary.description.includes(DESCRIPTION_FROM_PART)) throw new Error(`説明文の該当箇所が見つかりません: ${itinerary.description}`);
  const newDescription = itinerary.description.replace(DESCRIPTION_FROM_PART, DESCRIPTION_TO_PART);

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY2_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [RYOUSHIJI, TENNENJI, CHOUANJI, LUNCH, KUMANO, ROMANKURA];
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

  console.log("\n=== 説明文 ===");
  console.log(`もと: ${itinerary.description}`);
  console.log(`直後: ${newDescription}`);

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
    await tx.itinerary.update({ where: { id: itineraryId }, data: { description: newDescription } });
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
