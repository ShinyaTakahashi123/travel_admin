/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: c3b9522c「鶴ヶ城と大内宿、五色沼もめぐる会津・磐梯3泊4日」3日目 4-5-6-7
 * (五色沼入口→磐梯山噴火記念館→裏磐梯ビジターセンター→五色沼)。
 *
 * 【経緯】五色沼入口(A)と裏磐梯ビジターセンター(C)は直線約157mで隣接しているが、間に磐梯山噴火
 * 記念館(B、Aから約1312m)をはさんで戻る並びになっていた。
 * 最初に検討したB・C入れ替え(A→C→B→五色沼)は、Cが本文で「五色沼自然探勝路の東側の入口」と
 * 説明されている場所そのもので、B→五色沼探勝路の区間がfoot 2028m・27.3分となり、決まりの
 * 「歩き25分まで」を超えるため不可。別案(入口→C→探勝路を西へ歩く→最後にB)も、探勝路の西の端
 * (裏磐梯高原駅)→Bがfoot 3091m・41.5分でやはり25分を超え、不可(法務2確認)。A・B入れ替え案も
 * 縮みが0.32kmとわずかで、かつ確かな交通手段が確認できない直接区間になるため見送り、
 * 法務2・内容確認2とも了承のうえ、いったん「直せない」と結論した(2026-11-29)。
 *
 * 【企画運営の指示で再検討(2026-11-29)】歩きが25分を超え、確かめられるバスもない区間はタクシーに
 * してよい決まりに基づき、法務2が新しい並びを提案: 五色沼入口→裏磐梯ビジターセンター→
 * 五色沼自然探勝路(西へ歩く)→磐梯山噴火記念館(最後)。これで五色沼入口・記念館・ビジターセンターの
 * 行って戻りがなくなる。
 *
 * 【探勝路の西の端の点を訂正(内容確認2指摘、2026-11-30)】当初、探勝路の西の端として使った点
 * (OSM node 2930552984、名前のないバス停、国道459号沿い)は、本当の西の端(「裏磐梯高原駅」バス停、
 * OSM node 506469756、highway=bus_stop・name=磐梯高原駅、すぐそばに探勝路の案内地図node
 * 13075965809があり、名前・案内板の両方で確認できる)から北へ約700m離れた別の点だった。正しい点
 * からだと記念館まで徒歩2045m・27.3分→ceil28分となり、決まりの「歩き25分まで」を超える。渓谷・
 * 遊歩道の例外(1d14ac0a)は探勝路そのものの区間が対象で、探勝路を出たあとの国道沿いの歩きには
 * 当たらないため、この区間もタクシーにした(正しい点から測ると car 2066m・1.5分→ceil2分+5=7分)。
 *
 * 【バスの余裕の問題】記念館から猪苗代駅へ戻る路線バス(福島交通・会津バス「湖南・猪苗代管内」)は
 * 本数が少なく、記念館発のあとに乗れる最後の便まで余裕(前例4124d576の5分以上)が取れない。法務2が
 * 企画運営に相談し、記念館→猪苗代駅の区間だけタクシーにする案が採用された(理由:「最後の便に余裕を
 * もって乗れないため」)。
 *
 * 【記念館の開館時間を確認(企画運営・2026-11-30)】itinerary-rules.mdの季節の決まり(冬=12〜3月)
 * により、このしおりの季節(春・夏・秋)に3月は入らない(企画運営確認)。公式サイト(bandaimuse.jp)は
 * SSLエラーで確認できなかったため、裏磐梯観光協会(urabandai-inf.com、公的な観光協会のページ)を
 * 出典とした: 「例年4月〜11月｜8:00〜17:00 ※最終入館16:30」「例年12月〜3月｜9:00〜16:00
 * ※最終入館15:30」。4〜11月の開館時間(最終入館16:30)の内で、この並びの記念館の見学(15:28着・
 * 16:13発)は問題ない。
 *
 * 【区間の測り直し】(2026-11-29〜30、measure-route・OSRM、PC全体のロック・控え経由。歩きは+5の
 * 補いなし、車・タクシーはceil+5分):
 *   五色沼入口→裏磐梯ビジターセンター: 376m・5.2分→ceil6分(foot)
 *   裏磐梯ビジターセンター→五色沼(探勝路入口): もとの区間(15分)をそのまま使用(並びが変わらない
 *   組み合わせのため)
 *   五色沼(探勝路の正しい西の端・磐梯高原駅バス停)→磐梯山噴火記念館: タクシーで2066m・1.5分→
 *   ceil2分+5=7分(car。徒歩は2045m・27.3分→ceil28分で25分の決まりを超えるため不可)
 *   磐梯山噴火記念館→猪苗代駅(タクシー): 17739m・1147.8秒→ceil20分+5=25分
 *   猪苗代駅→会津若松駅(JR磐越西線、乗り換え): 公式時刻表で確認(快速あいづ3号、猪苗代16:53発→
 *   会津若松17:21着、約28分)。タクシー到着(記念館16:13発+25分=16:38ごろ)から発車まで
 *   およそ15分の余裕があり、前例4124d576の「5分以上」を満たす。メモには、決まり(タクシー会社名・
 *   バス・電車の時刻を書かない)のとおり、分数の目安のみを書き、発着の時刻は書かない。
 *
 * 時刻: 野口英世記念館9:10(滞在65、もとのまま)→会津民俗館10:20(滞在28)→亀ヶ城公園11:23(滞在27)
 *   →五色沼入口12:50(滞在50、もとのまま)→裏磐梯ビジターセンター13:46(滞在15)→
 *   五色沼14:06(滞在75)→磐梯山噴火記念館15:28(滞在45、出発16:13は3日目で、決まりの
 *   15:00〜17:00の内。3泊4日の最終日(4日目)ではないため14:30〜15:00の縛りは対象外)。
 *   1〜4番目(五色沼入口まで)は区間・時刻ともに変更なし。昼食の時刻の枠はもう無いため確かめていない。
 *
 * メモ: 裏磐梯ビジターセンターの書き出しを「五色沼入口から歩いておよそ6分」に直す。五色沼の結びを
 * 「探勝路を歩き終えたら…歩くと30分近くかかり、合うバスもないため、タクシーで…磐梯山噴火記念館へ
 * 向かいましょう」に直す(帰りの文は記念館へ移し、法務2の指摘でタクシーの理由を足した)。磐梯山噴火
 * 記念館の書き出しも同じ理由つきで「探勝路を歩き終えた裏磐梯高原駅から、歩くと30分近くかかり、合う
 * バスもないため、タクシーで…」に直し、本文中の「このあと歩く五色沼」は、五色沼が先になったため
 * 「これまで歩いてきた五色沼」に直す。記念館の結びに、タクシーで猪苗代駅へ向かう文(理由つき、会社名は
 * 書かない)と、JRに乗り換えて会津若松の宿へ戻る文(時刻は書かない)を足した。本文の事実の説明そのもの
 * (年号のかっこを含む)は変えない。
 *
 * 説明文(description)は、3日目の順番を「噴火記念館と五色沼」から「五色沼と噴火記念館」に直す
 * (新しい並びに合わせる。事実は足さない。題は変えない)。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-c3b9522c.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "c3b9522c";
const DAY3_ID = "a17080fc-7248-42da-9a37-a623560f00a5";
const NOGUCHI = "b67cc7d5-2d4a-4709-b27b-4d2b836bb4ae";
const MINZOKUKAN = "396fb6bf-69a8-4bb9-8f73-c84ff61ab7ca";
const KAMEGAJO = "d6199993-3f06-4b9d-aa34-d0750d4df8f9";
const IRIGUCHI = "64182072-1bd7-4e11-bf8f-22d9deaec9b8";
const KINENKAN = "d99f300e-a19f-4bcd-bda6-0b4b45a70f3a";
const VC = "cd3a622b-86b9-4c8e-b627-7da829bb5979";
const GOSHIKINUMA = "6b6efdcb-bd98-40d4-ac6d-f97fc01c08dc";

const DESCRIPTION_FROM =
  "1日目は白虎隊ゆかりの飯盛山とさざえ堂から、会津武家屋敷、御薬園、鶴ヶ城と茶室麟閣をめぐり、夕方は東山温泉へ。2日目は会津鉄道で塔のへつりと茅葺き屋根の宿場町・大内宿を訪ね、七日町通りへ。3日目は猪苗代の野口英世記念館から裏磐梯へ向かい、噴火記念館と五色沼を歩きます。4日目は福島県立博物館から野口英世青春館を訪ね、帰り道に猪苗代の土津神社とはじまりの美術館へ。電車とバス、一部タクシーでめぐる会津・磐梯の3泊4日です。";
const DESCRIPTION_TO =
  "1日目は白虎隊ゆかりの飯盛山とさざえ堂から、会津武家屋敷、御薬園、鶴ヶ城と茶室麟閣をめぐり、夕方は東山温泉へ。2日目は会津鉄道で塔のへつりと茅葺き屋根の宿場町・大内宿を訪ね、七日町通りへ。3日目は猪苗代の野口英世記念館から裏磐梯へ向かい、五色沼と噴火記念館を歩きます。4日目は福島県立博物館から野口英世青春館を訪ね、帰り道に猪苗代の土津神社とはじまりの美術館へ。電車とバス、一部タクシーでめぐる会津・磐梯の3泊4日です。";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk" | "bus" | "taxi" | "train"; min: number; line?: string | null };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: l.line ?? null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [VC]:
    "五色沼入口から歩いておよそ6分、探勝路の東側の入口にあるビジターセンターへ。平成15年（2003年）に開館し、令和7年（2025年）に展示を新しくした施設で、磐梯朝日国立公園の裏磐梯の自然や歴史・文化、登山道の様子や動植物のことを紹介しています。探勝路を歩く前に、沼や森の成り立ちを知っておきましょう。休館日は公式の案内で確かめましょう。",
  [GOSHIKINUMA]:
    "ビジターセンターの前から、毘沙門沼・赤沼・みどろ沼・弁天沼・瑠璃沼・青沼・柳沼などをめぐる約3.6kmの五色沼自然探勝路を、西の裏磐梯高原駅まで1時間10分ほどかけて歩きます。これらの沼は、明治21年の磐梯山の噴火で川がせき止められてできたものです。水に含まれる成分が光を散らすことで、沼ごとに青や緑に見えるといわれ、水辺の草木が赤茶色に見えるのは、水に含まれる鉄分によるものです。遊歩道から外れず、ぬかるみや木の根に気をつけて歩きましょう。探勝路を歩き終えたら、裏磐梯高原駅から記念館までは歩くと30分近くかかり、合うバスもないため、タクシーでおよそ7分、磐梯山噴火記念館へ向かいましょう。",
  [KINENKAN]:
    "五色沼自然探勝路を歩き終えた裏磐梯高原駅から、歩くと30分近くかかり、合うバスもないため、タクシーでおよそ7分、磐梯山噴火記念館に着きます。明治21年（1888年）、磐梯山で水蒸気爆発が起こり、北側の峰・小磐梯が大きく崩れ落ちました。岩なだれがふもとの集落をのみこみ、多くの人が亡くなる大きな災害になりました。このとき川がせき止められて生まれたのが、桧原湖や、これまで歩いてきた五色沼など、裏磐梯の数多くの湖や沼です。館内では、当時の様子を伝える錦絵や写真、磐梯山の成り立ちについての展示を見ることができます。亡くなった方々のことを思いながら、静かに見学しましょう。見学を終えたら、最後のバスに、余裕をもって乗れる時刻に間に合わないため、タクシーでおよそ25分の猪苗代駅へ向かい、JR磐越西線に乗り換えて会津若松の宿へ戻りましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY3: Plan = [
  { id: NOGUCHI, h: 9, m: 10, stay: 65, legs: [] },
  { id: MINZOKUKAN, h: 10, m: 20, stay: 28, legs: [{ mode: "walk", min: 5 }] },
  { id: KAMEGAJO, h: 11, m: 23, stay: 27, legs: [{ mode: "bus", min: 35, line: "会津バス（野口英世記念館前→猪苗代駅、約8分。駅から徒歩約20分）" }] },
  { id: IRIGUCHI, h: 12, m: 50, stay: 50, legs: [{ mode: "bus", min: 60, line: "会津バス（猪苗代駅→五色沼入口、約30分）" }] },
  { id: VC, h: 13, m: 46, stay: 15, legs: [{ mode: "walk", min: 6 }] },
  { id: GOSHIKINUMA, h: 14, m: 6, stay: 75, legs: [{ mode: "walk", min: 5 }] },
  { id: KINENKAN, h: 15, m: 28, stay: 45, legs: [{ mode: "taxi", min: 7 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const itinerary = await prisma.itinerary.findUniqueOrThrow({ where: { id: itineraryId }, select: { description: true } });
  if (itinerary.description !== DESCRIPTION_FROM) throw new Error(`説明文がもとの想定と違います: ${itinerary.description}`);

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY3_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [NOGUCHI, MINZOKUKAN, KAMEGAJO, IRIGUCHI, KINENKAN, VC, GOSHIKINUMA];
  if (day.spots.map((s) => s.id).join() !== expectedIds.join()) throw new Error(`3日目の構成が想定と違います: ${day.spots.map((s) => s.id).join()}`);

  const byId = new Map(day.spots.map((s) => [s.id, s]));
  console.log("=== もとの並び ===");
  for (const s of day.spots) {
    console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${s.transitLegs.map((l) => l.transitMode + l.transitDurationMin).join("+") || "-"}`);
  }

  console.log("\n=== 直したあとの並び ===");
  let prevEnd = -1;
  for (const p of DAY3) {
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

  console.log("\n=== 説明文 ===");
  console.log(`もと: ${itinerary.description}`);
  console.log(`直後: ${DESCRIPTION_TO}`);

  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const [id, m] of Object.entries(MEMO)) if (m.includes(w)) console.log(`⚠ ${byId.get(id)!.name}: 「${w}」があります`);
  }
  for (const w of ["快速あいづ", "16:53", "16:30", "17:21", "16:17", "16:42", "タクシー会社", "個人タクシー"]) {
    for (const [id, m] of Object.entries(MEMO)) if (m.includes(w)) console.log(`⚠ ${byId.get(id)!.name}: メモに「${w}」が含まれています(時刻・会社名を書かない決まり)`);
  }

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。");
    return;
  }

  const items = DAY3.map((p) => ({
    id: p.id,
    data: { ...timeLegs(p.h, p.m, p.stay, p.legs), ...(MEMO[p.id] !== undefined ? { memo: MEMO[p.id] } : {}) },
  }));
  await prisma.$transaction(async (tx) => {
    await setDaySpotOrder(DAY3_ID, items as never, { tx });
    await tx.itinerary.update({ where: { id: itineraryId }, data: { description: DESCRIPTION_TO } });
  });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
