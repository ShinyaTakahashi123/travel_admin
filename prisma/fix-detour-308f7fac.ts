/**
 * 「遠回り」直し(docs/specs/20261128-detour-fix.md、しおりえ(制作補助)担当)。
 * 対象: 308f7fac「阿蘇神社と一の宮門前町、火の国の信仰と参道グルメの1泊2日」1日目(差9.8km)・2日目(差5.4km)。
 *
 * --- 1日目 ---
 * もとの並び(阿蘇神社→極楽寺→大観峰→阿蘇火山博物館→米塚→草千里ヶ浜→内牧温泉)は、大観峰(北)の
 * あと南の阿蘇火山博物館・米塚・草千里ヶ浜をめぐり、最後にまた北の内牧温泉へ戻る形になっていた。
 * 行き先・滞在・昼食の場所(大観峰)は変えず、大観峰のあとの南側3か所の並びを
 * 草千里ヶ浜→阿蘇火山博物館→米塚の順(内牧温泉(北)に近い米塚を最後にする)に入れ替えた。
 * 阿蘇神社・極楽寺・大観峰の順と、昼食(大観峰)の位置は変えていない。
 *
 * 差(km)の確認(JR阿蘇駅・内牧温泉(宿)を固定、企画運営2026-11-28指摘の数え方):
 *   もとの並び(駅・宿含む)39.11km／最短(駅・宿固定、間の6か所を並べ替え自由)27.37km
 *   (ただし最短だと大観峰=昼食が最後になり決まりに合わない)
 *   直した並び(駅・宿含む)34.45km(昼食11:30〜13:30・最後の出発15:00〜17:00の決まりを守ったうえで、
 *   阿蘇神社を最初に訪ねる組み立てのまま見つかった中で短い部類)
 *
 * 区間はすべてmeasure-route(car)で測り直した(2026-11-28、OSRM、PC全体のロック・控え経由):
 *   大観峰→草千里ヶ浜: 27763.8m・1708.4秒→ceil29分+5=34分
 *   草千里ヶ浜→阿蘇火山博物館: 277.9m・57.2秒→ceil1分+5=6分
 *   阿蘇火山博物館→米塚: もとの区間(車16分)と同じペア・同じ向きのため測り直し不要、もとの値を使用
 *   米塚→内牧温泉: 18713.9m・1376.2秒→ceil23分+5=28分
 *
 * 時刻: 阿蘇神社10:58(滞在35、もとのまま。泊まりの初日10:45〜11:45の内)→極楽寺11:39(滞在20)→
 *   大観峰(昼食)12:26(滞在60。11:30〜13:30の内、もとのまま)→草千里ヶ浜14:00(滞在40)→
 *   阿蘇火山博物館14:46(滞在45)→米塚15:47(滞在15)→内牧温泉(宿)16:30(滞在20)
 *
 * --- 2日目 ---
 * もとの並び(一の宮門前町→道の駅阿蘇→国造神社→霜神社→仙酔峡→アゼリア21長者乃湯)は、北の
 * 国造神社のあと南の仙酔峡へ向かう前に霜神社(中間)を挟み、北→中間→南→中間という行ったり
 * 来たりになっていた。行き先・滞在・昼食(道の駅阿蘇)は変えず、国造神社→一の宮門前町→
 * 道の駅阿蘇(昼食)→仙酔峡→アゼリア21長者乃湯→霜神社の順に入れ替えた
 * (北の国造神社を最初に、最後は宿・駅に近い霜神社にした)。
 *
 * 差(km)の確認(内牧温泉(宿)・JR阿蘇駅を固定):
 *   もとの並び(宿・駅含む)35.52km／最短(宿・駅固定、間の6か所を並べ替え自由)25.13km
 *   (ただし最短だと昼食=道の駅阿蘇が最後から2番目になり決まりに合わない)
 *   直した並び(宿・駅含む)28.06km(昼食の決まりを守ったうえで見つかった中で最短)
 *
 * 区間はすべてmeasure-route(car)で測り直した:
 *   内牧温泉(宿)→国造神社(参考、DBには保存しない): 10620.2m・893秒→ceil15分+5=20分
 *   国造神社→一の宮門前町: 5726.6m・527.9秒→ceil9分+5=14分
 *   一の宮門前町→道の駅阿蘇: 4671.2m・443.9秒→ceil8分+5=13分(もとの文は12分だが測り直し)
 *   道の駅阿蘇→仙酔峡: 8276.8m・772秒→ceil13分+5=18分
 *   仙酔峡→アゼリア21長者乃湯: もとの区間(車14分)と同じペア・同じ向きのため測り直し不要、
 *     もとの値を使用(測り直しても524.3秒→ceil9分+5=14分で一致)
 *   アゼリア21長者乃湯→霜神社: 3595.6m・429秒→ceil8分+5=13分
 *   霜神社→JR阿蘇駅(参考、DBには保存しない): 2791.5m・339.3秒→ceil6分+5=11分(もとの文は12分)
 *
 * 時刻: 国造神社9:30(滞在35、最終日の始まり8:30〜9:30の内)→一の宮門前町10:19(滞在100)→
 *   道の駅阿蘇(昼食)12:12(滞在70。11:30〜13:30の内)→仙酔峡13:40(滞在30)→
 *   アゼリア21長者乃湯14:24(滞在62)→霜神社15:39(滞在40、出発16:19は15:00〜17:00の内)
 *
 * 「2日目は〇〇から始めます」「旅の締めくくりに」「旅は、これで終わりです」「レンタカーを返しましょう」
 * の各一文は、新しい1番目(国造神社)・最後(霜神社)のスポットへ移した。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。本文の中身(事実の説明)は変えない。
 * 説明文は、順番を示す言い回しが無いため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-detour-308f7fac.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "308f7fac";
const DAY1_ID = "4d271c0e-c2d2-4d38-847f-badb7096cdc4";
const DAY2_ID = "c402c415-a28f-4716-8252-f76ebcc4e76a";

const JINJA = "2eb1accb-9f61-484a-9506-de9e340e80a5";
const GOKURAKU = "a43f8b04-7db6-4c01-a247-7dc2e43d2c7e";
const DAIKANBO = "7854c8f1-4838-4bba-9aad-eaa30fa5d03b";
const MUSEUM = "bb801bb6-df64-47e6-8dbd-8da6c8b7f1d1";
const KOMEZUKA = "a89dd134-a8d2-4538-9121-135eec95401b";
const KUSASENRI = "7c8fed28-e248-4190-ade3-e4d5220ecea5";
const UCHINOMAKI = "b58863fa-ffd8-4ee0-9ff3-4af7fda70f34";

const ICHINOMIYA = "213c13de-ed80-4d4a-8c90-71f8a5304215";
const MICHINOEKI = "fe4728f4-adf1-4396-998d-da56e06a9832";
const KUNITSUKURI = "a26cf907-320b-462e-86fc-4e6267a822a7";
const SHIMO = "660d4da5-6963-4592-a172-a95d686e3114";
const SENSUI = "1bf98275-8f64-4781-ae0c-cd202f72f0b2";
const AZERIA = "22cd9fc7-da49-41ae-ae1b-94eb0856262e";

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
  [DAIKANBO]:
    "極楽寺から歩いておよそ6分で車に戻り、車でおよそ21分、大観峰に着きます。阿蘇北外輪山の最高峰とされる、標高936mの展望所です。阿蘇五岳や九重連山まで見渡せる、阿蘇を代表する展望スポットの一つといわれています。展望所のそばには茶店もあるので、阿蘇の景色を眺めながら、ここで昼食をとりましょう。展望所の柵の外や崖のふちには近づかないようにしましょう。雄大なカルデラの景色を、ゆっくり楽しみましょう。見学を終えたら、車でおよそ34分、草千里ヶ浜へ向かいましょう。",
  [KUSASENRI]:
    "大観峰から車でおよそ34分、草千里ヶ浜に着きます。烏帽子岳のふもとに広がる、草原と火口湖からなる景勝地です。晴れた日には、放牧された馬の姿が見られることもあります。火山の状況によって立ち入りが規制されることがあるので、出かける前に公式の情報を確かめましょう。阿蘇五岳を望む雄大な景色の中を、のんびり散策しましょう。見学を終えたら、車でおよそ6分、阿蘇火山博物館へ向かいましょう。",
  [MUSEUM]:
    "草千里ヶ浜から車でおよそ6分、阿蘇火山博物館に着きます。阿蘇の成り立ちや火山活動について、映像や模型で学べる博物館です。中岳の火口に定点カメラを向けたライブ映像も見どころのひとつです。中岳の火口周辺は、火山ガスの状況によって立ち入りが規制されることがあるため、この旅では見学を見送り、博物館から火山の様子を眺めます。阿蘇の自然の力強さを、じっくり学びましょう。見学を終えたら、車でおよそ16分、米塚へ向かいましょう。",
  [KOMEZUKA]:
    "阿蘇火山博物館から車でおよそ16分、米塚に着きます。草千里ヶ浜のそばにそびえる、きれいな円錐形をした小さな火山です。国の名勝・天然記念物に指定されています。平成28年(2016)の熊本地震で山頂に亀裂が入ったこともあり、現在は登ることができません。道路沿いの見学スポットから、その美しい姿を眺めましょう。見学を終えたら、車でおよそ28分、内牧温泉へ向かいましょう。",
  [UCHINOMAKI]:
    "米塚から車でおよそ28分、内牧温泉に着きます。阿蘇温泉郷の中でも最大規模とされる温泉地で、田園地帯に多くの源泉と宿が点在しています。夏目漱石は、この地を舞台に小説『二百十日』を執筆しており、温泉街には文学碑も残っています。のんびりと温泉街を歩きながら、旅の一日を締めくくりましょう。阿蘇神社と一の宮門前町、火の国の信仰と参道グルメの旅、1日目はこれで終わりです。この夜は、内牧温泉の宿に泊まりましょう。",
  [KUNITSUKURI]:
    "内牧温泉の宿から車でおよそ20分、2日目は国造神社から始めます。阿蘇神社の北方に鎮座することから「北宮」とも呼ばれる神社です。阿蘇神社の祭神・健磐龍命の子である速瓶玉命を主祭神とし、景行天皇18年(西暦88年)に修造されたと伝わる、古い歴史を持つ古社です。鳥居の西側には、速瓶玉命とその妃を祀ったと伝わる上御倉古墳・下御倉古墳という2つの円墳があります。6世紀後半につくられた横穴式石室を持つこの古墳は、熊本県を代表する巨石古墳として、県の重要文化財(建造物)に指定されています。毎年夏には、豊作を願う「御田祭」という国指定の無形民俗文化財の神事も行われます。古墳のまわりでは、静かに過ごしましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。見学を終えたら、車でおよそ14分、一の宮門前町へ向かいましょう。",
  [ICHINOMIYA]:
    "国造神社から車でおよそ14分、次に訪れるのは一の宮門前町です。阿蘇神社の門前町として発展してきたこの一帯は、豊富な地下水に恵まれた「名水の町」として知られ、通りのあちこちに「水基」と呼ばれる湧水の水飲み場が点在しています。この水基めぐりは、訪れる人々に阿蘇の恵みの水を分かち合おうと整備されたもので、現在ではおよそ33か所が設けられ、「神の泉」「金脈の水」「作家の水」など、それぞれに趣向を凝らした名前が付けられています。阿蘇神社の参道である仲町通りを中心に、かつては静かだった商店街に、今では食べ歩きグルメの店も加わり、多くの人でにぎわっています。33か所の水基をめぐりながら、食べ歩きも楽しんで、前の日に参拝した阿蘇神社ゆかりの清らかな湧き水を味わいましょう。見学を終えたら、車でおよそ13分、道の駅阿蘇へ向かいましょう。",
  [MICHINOEKI]:
    "一の宮門前町から車でおよそ13分、道の駅阿蘇に着きます。阿蘇の農産物や、地元の「阿蘇あか牛」を使ったハムやソーセージなどが並ぶ、物産店です。まわりには食事処もあるので、ここで昼食をとりましょう。阿蘇の恵みを味わいましょう。見学を終えたら、車でおよそ18分、仙酔峡へ向かいましょう。",
  [SENSUI]:
    "道の駅阿蘇から車でおよそ18分、海抜およそ900mの仙酔峡に着きます。中岳と高岳の登山道の入り口にあたる渓谷で、阿蘇カルデラとまわりの山々を見渡せます。5月から6月にかけてはミヤマキリシマが咲き、渓谷をピンクや紫に染めます。花の時期でなくても、古い溶岩に囲まれた渓谷の眺めを楽しみましょう。中岳から火山灰を含む風が吹いてくることがあるので、気になる方は気をつけましょう。火山の状況による規制は、出かける前に公式の情報を確かめましょう。見学を終えたら、車でおよそ14分、アゼリア21長者乃湯へ向かいましょう。",
  [AZERIA]:
    "仙酔峡から車でおよそ14分、アゼリア21長者乃湯に着きます。阿蘇市営の日帰り入浴施設で、地元の人たちにも親しまれています。大浴場では、ほかの入浴客を撮らないようにしましょう。ゆっくりお湯につかって疲れを癒やしましょう。見学を終えたら、車でおよそ13分、霜神社へ向かいましょう。",
  [SHIMO]:
    "アゼリア21長者乃湯から車でおよそ13分、旅の締めくくりに訪れるのは霜神社です。阿蘇神社の祭神・健磐龍命の家来だった鬼八法師の祟りを鎮めるために建てられたと伝わる神社です。夏から秋にかけての長い期間にわたって行われる「火焚き神事」は、農作物を霜の害から守るための神事で、国の重要無形民俗文化財に指定されています。ふだんは神職が常駐しない小さな社ですが、阿蘇の人々の暮らしと信仰を伝える場所です。専用の駐車場がないため、まわりの通行の妨げにならないよう気をつけましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。阿蘇神社と一の宮門前町、火の国の信仰と参道グルメの旅は、これで終わりです。見学を終えたら、車でおよそ11分の阿蘇駅の近くでレンタカーを返しましょう（返す手続きに15分ほど）。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: JINJA, h: 10, m: 58, stay: 35, legs: [] },
  { id: GOKURAKU, h: 11, m: 39, stay: 20, legs: [{ mode: "walk", min: 6 }] },
  { id: DAIKANBO, h: 12, m: 26, stay: 60, legs: [{ mode: "walk", min: 6 }, { mode: "car", min: 21 }] },
  { id: KUSASENRI, h: 14, m: 0, stay: 40, legs: [{ mode: "car", min: 34 }] },
  { id: MUSEUM, h: 14, m: 46, stay: 45, legs: [{ mode: "car", min: 6 }] },
  { id: KOMEZUKA, h: 15, m: 47, stay: 15, legs: [{ mode: "car", min: 16 }] },
  { id: UCHINOMAKI, h: 16, m: 30, stay: 20, legs: [{ mode: "car", min: 28 }] },
];
const DAY2: Plan = [
  { id: KUNITSUKURI, h: 9, m: 30, stay: 35, legs: [] },
  { id: ICHINOMIYA, h: 10, m: 19, stay: 100, legs: [{ mode: "car", min: 14 }] },
  { id: MICHINOEKI, h: 12, m: 12, stay: 70, legs: [{ mode: "car", min: 13 }] },
  { id: SENSUI, h: 13, m: 40, stay: 30, legs: [{ mode: "car", min: 18 }] },
  { id: AZERIA, h: 14, m: 24, stay: 62, legs: [{ mode: "car", min: 14 }] },
  { id: SHIMO, h: 15, m: 39, stay: 40, legs: [{ mode: "car", min: 13 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const days = await prisma.day.findMany({
    where: { itineraryId, id: { in: [DAY1_ID, DAY2_ID] } },
    orderBy: { dayNumber: "asc" },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  const d1 = days.find((d) => d.id === DAY1_ID)!;
  const d2 = days.find((d) => d.id === DAY2_ID)!;
  const expected1 = [JINJA, GOKURAKU, DAIKANBO, MUSEUM, KOMEZUKA, KUSASENRI, UCHINOMAKI];
  const expected2 = [ICHINOMIYA, MICHINOEKI, KUNITSUKURI, SHIMO, SENSUI, AZERIA];
  if (d1.spots.map((s) => s.id).join() !== expected1.join()) throw new Error(`1日目の構成が想定と違います: ${d1.spots.map((s) => s.id).join()}`);
  if (d2.spots.map((s) => s.id).join() !== expected2.join()) throw new Error(`2日目の構成が想定と違います: ${d2.spots.map((s) => s.id).join()}`);

  const all = [...d1.spots, ...d2.spots];
  const byId = new Map(all.map((s) => [s.id, s]));

  for (const [label, spots] of [["1日目", d1.spots] as const, ["2日目", d2.spots] as const]) {
    console.log(`=== ${label} もとの並び ===`);
    for (const s of spots) {
      console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${s.transitLegs.map((l) => l.transitMode + l.transitDurationMin).join("+") || "-"}`);
    }
  }

  for (const [label, plan] of [["1日目", DAY1] as const, ["2日目", DAY2] as const]) {
    console.log(`\n=== ${label} 直したあとの並び ===`);
    let prevEnd = -1;
    for (const p of plan) {
      const s = byId.get(p.id)!;
      const st = p.h * 60 + p.m;
      const legMin = p.legs.reduce((a, l) => a + l.min, 0);
      console.log(
        `${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")}-${String(Math.floor((st + p.stay) / 60)).padStart(2, "0")}:${String((st + p.stay) % 60).padStart(2, "0")} ${p.legs.map((l) => l.mode + l.min).join("+") || "-"}${prevEnd < 0 ? "" : ` (前から${st - prevEnd}分・移動${legMin}分${st - prevEnd !== legMin ? " ⚠不一致" : ""})`} ${s.name}（もと orderNo=${s.orderNo} ${hm(s.visitTime)} 滞在${s.stayDurationMin}）${s.stayDurationMin !== p.stay ? " ⚠滞在が変わっている" : ""}`
      );
      prevEnd = st + p.stay;
    }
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

  const items = (plan: Plan) =>
    plan.map((p) => ({
      id: p.id,
      data: { ...timeLegs(p.h, p.m, p.stay, p.legs), ...(MEMO[p.id] !== undefined ? { memo: MEMO[p.id] } : {}) },
    }));
  await prisma.$transaction(
    async (tx) => {
      await setDaySpotOrder(DAY1_ID, items(DAY1) as never, { tx });
      await setDaySpotOrder(DAY2_ID, items(DAY2) as never, { tx });
    },
    { timeout: 60000 }
  );
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
