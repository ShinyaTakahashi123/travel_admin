/**
 * 別件の直し その2(docs/specs/20261208-followup-fix2.md、しおりえ(制作補助)担当)。
 * 対象: af5a402c「仙台市博物館と牛たん通り」。
 *
 * 1. 東北大学史料館(2日目)「開館は平日のみのため」(曜日)→「開館日は、」。
 * 2. 瑞鳳殿に、開館・閉館の時刻の記載「(最終受付は12月〜1月は16時、それ以外は16時30分)」が
 *   あり、外した(内容確認2・法務2 12/8指摘)。
 * 3. 1日目の車で着く行き先(仙台東照宮・輪王寺・大崎八幡宮・宮城県美術館・仙台城跡・
 *   仙台市博物館)に、駐車の文を足した(企画運営12/8指示、法務2の気づき)。
 *   - 仙台東照宮・輪王寺・大崎八幡宮: 公式に駐車場の記載がない、またはサイトに接続できない
 *     ため、決まりの文「車で行くときは、停められる場所を公式の案内で確かめましょう。」。
 *   - 宮城県美術館: 公式(pref.miyagi.jp/site/mmoa/information-information-02.html)
 *     「正面駐車場概要」→名前(正面駐車場)を使う。
 *   - 仙台城跡: 公式(仙台市「仙台城跡のQ&A」 https://www.city.sendai.jp/shisekichosa/
 *     sendaijoqa.html 、2026-12-08確認)「本丸跡にある駐車場は、宮城県護国神社が管理・
 *     運営をしています」→「駐車場があります。」(名前の記載はなし。台数・料金は書かない)。
 *   - 仙台市博物館: 公式(https://www.city.sendai.jp/museum/shisetsuannai/access.html 、
 *     2026-12-08確認)「※駐車場には限りがあります。」→決まりの「限られる」の文。
 *
 * 4. いちばん大きな直し(内容確認2・法務2 12/8指摘、何回かやり直した): 宮城県美術館の正面
 *   駐車場の使用時間は公式で9:00〜17:15。もとの並び(美術館に車を置いたまま、博物館・瑞鳳殿を
 *   歩き、瑞鳳殿からるーぷる仙台で仙台城跡へ行き、美術館の駐車場まで歩いて戻る)では、使用
 *   時間(17:15)を過ぎる。タクシーでも道のりが9763m(一方通行で遠回り)で19〜20分かかり、
 *   17:15〜17:16着でやはり間に合わない。
 *
 *   美術館→仙台城跡(駐車場)→博物館→るーぷる仙台で瑞鳳殿、という案も検討したが、仙台城跡の
 *   駐車場(本丸跡、宮城県護国神社が管理、青葉城本丸会館の公式
 *   https://honmarukaikan.com/miru/map.htm Shift_JISで確認、2026-12-08)に
 *   「④青葉城有料駐車場 8:30～16:30 ※冬季(12月~3月)は営業時間が短縮になります。」とあり
 *   (このしおりはseasonsにwinterを含む)、そこに車を最後まで置いて16:5x に出る形は成り立たない
 *   (内容確認2・法務2 12/8指摘)。
 *
 *   法務2案(車がいっしょに順に動く形)を採用: 美術館(昼食)→仙台城跡(本丸跡の駐車場、立ち寄る
 *   だけで車は置いたままにしない)→瑞鳳殿(第一駐車場、無料・時間の記載なし)→仙台市博物館
 *   (最後。公式 https://www.city.sendai.jp/museum/shisetsuannai/goriyouannnai/
 *   raikansarerukatahe.html で「9時00分から16時45分まで(入館は16時15分まで)」、冬の記載なし)
 *   →宿。るーぷる仙台・歩き24分の区間はなくなる。
 *
 *   内容確認2・法務2 12/8再指摘: 最初の案は瑞鳳殿を最後にしたが、瑞鳳殿の公式(zuihoden.com)
 *   「令和8年12月1日(火)から令和9年1月31日(日)まで…冬季観覧時間9:00～16:20(最終入館時間
 *   16:00)」に対し出発16:21で1分越えた。さらに、変えていなかった前半3区間(東照宮→輪王寺・
 *   輪王寺→大崎八幡宮・大崎八幡宮→美術館)も、法務2が測ると「短すぎる区間」(itinerary-rules.md
 *   「移動の時間の直し方」)に当たり、もとの10・8・13分より長くなった。これにより瑞鳳殿を
 *   最後にする形では冬の最終受付にさらに間に合わなくなるため、並びを瑞鳳殿→仙台市博物館
 *   (最後)に変え、閉館に余裕のある博物館で1日目を終える形にした。
 *   大崎八幡宮→美術館の9039m(測った道のり)は、直線距離(約1.2km)より大きく遠回りに見えた
 *   ため、両地点の点をNominatim(OSM)で確かめ、本番の座標と一致することを確認した(座標は
 *   正しく、実際の道のりがこの長さになる)。
 *
 *   区間はすべてmeasure-route(car)で測り直した(2026-12-08、OSRM、PC全体のロック・控え
 *   経由。秒のまま切り上げてから+5):
 *     仙台東照宮→輪王寺: 5059.6m・490.6秒=8.18分→ceil9+5=14分(もとは10分)
 *     輪王寺→大崎八幡宮: 2497.4m・324.8秒=5.41分→ceil6+5=11分(もとは8分)
 *     大崎八幡宮→宮城県美術館: 9038.5m・770.4秒=12.84分→ceil13+5=18分(もとは13分)
 *     宮城県美術館→瑞鳳殿: 2922.1m・317.5秒=5.29分→ceil6+5=11分
 *     瑞鳳殿→仙台城跡: 3695.0m・463.4秒=7.72分→ceil8+5=13分
 *     仙台城跡→仙台市博物館: 1766.8m・242.2秒=4.04分→ceil5+5=10分
 *
 *   企画運営12/8決定(内容確認2指摘): 美術館のあとの並びは、今回の「美術館→仙台城跡→瑞鳳殿→
 *   博物館」(11+13+11=35分)より、「美術館→瑞鳳殿→仙台城跡→博物館」(11+13+10=34分)が
 *   1分短く、閉まる時刻もすべて守れるため、こちらに変更した。
 *
 *   前半3区間が12分延びたため、1日目の始まりを10分早めた(1か所目10:55→10:45。泊まりの
 *   初日の決まり10:45〜11:45の内)。
 *
 *   内容確認2 12/8指摘: 書き出しの「JR仙台駅に…車で約10分の仙台東照宮へ」の10分も測って
 *   いなかった。JR仙台駅のOSMの点(node3570916502、仙台駅東西自由通路、法務2が使った点と
 *   一致)から測った(3373.2m・506.8秒=8.45分→ceil9+5=14分)。駅到着目安は
 *   10:15(手続き15分+車14分+10:45到着)に合わせた(「10時20分ごろ」から再修正。特定の列車
 *   ではなく目安のため、ずらしても事実と食い違わない)。
 *
 *   仙台城跡・瑞鳳殿のメモは、もとは1日目の最後(ほかを見たあとに立つ想定)の書き方だったため、
 *   並びに合わせて書き直した(「博物館で…瑞鳳殿で…あとにこの本丸跡に立つと」「1日目は、ここで
 *   終わりです」は、新しい並びでは成り立たないため削除。新しい事実は足さない)。「1日目は、
 *   ここで終わりです」の文は、今は最後の行き先になった仙台市博物館に移した(仙台城跡・瑞鳳殿も
 *   見学先として列挙に加えた)。
 *
 * 時刻(1日目、並びは仙台東照宮→輪王寺→大崎八幡宮→宮城県美術館→瑞鳳殿→仙台城跡→
 *   仙台市博物館に変更): 仙台東照宮10:45(滞在35)→輪王寺11:34(滞在30)→大崎八幡宮12:15
 *   (滞在35)→宮城県美術館13:08(滞在45)→瑞鳳殿14:04(滞在38、冬の最終受付16:00まで116分の
 *   余裕)→仙台城跡14:55(滞在30、冬季短縮の青葉城有料駐車場16:30まで35分の余裕)→
 *   仙台市博物館15:35(滞在50、最終入館16:15まで40分の余裕)→16:25出発(決まりの15:00〜17:00
 *   の内、閉館16:45まで20分の余裕)。行き先・滞在は変えない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-followup2-af5a402c.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "af5a402c";
const DAY1_ID = "66aaf8bf-cd72-4648-b2ff-cd9b52f7c795";

const TOSHOGU = "affd6426-6544-40d1-94f1-50eda1cd5f9a";
const RINNOJI = "8e938276-b74d-4695-8ac7-5447e30ca0aa";
const OSAKI_HACHIMANGU = "5af2e0e1-36cf-4bbd-ac79-4e43467abc1a";
const ART_MUSEUM = "abe835d0-e6e8-446a-8d9c-4f7cb311b950";
const MUSEUM = "62354bfc-6c38-4a02-94c9-2445f801c000";
const ZUIHODEN = "5c4438d4-1490-4ecd-bc49-f60e518c6e03";
const SENDAIJO = "fc4bdd95-5f0f-4f57-8fc9-04da3c614b2e";
const SHIRYOKAN = "3b69fd08-86bb-4d55-8e52-749a95d4f317";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk" | "car"; min: number };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null as string | null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const DAY1_MEMO: Record<string, string> = {
  [TOSHOGU]:
    "JR仙台駅に10時15分ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約14分の仙台東照宮へ。仙台藩2代藩主・伊達忠宗公により、承応3年(1654)に創建されました。本殿や唐門、随身門など15棟あまりからなる社殿を、5年の歳月と多くの人手・費用をかけて造営したと伝えられています。本殿を囲む透塀と唐門は国の重要文化財に指定されており、漆塗りに金箔や七宝の金具をあしらった意匠から、当時の建築技術の粋がうかがえます。この地は、かつて伊達政宗公の案内で徳川家康公が休息したゆかりの場所とも伝えられ、東北地方における東照宮としては最大級の規模を誇ります。車で行くときは、停められる場所を公式の案内で確かめましょう。参拝の際は、敬意を持ってお参りしましょう。この後は、車でおよそ14分、輪王寺へ向かいましょう。",
  [RINNOJI]:
    "仙台東照宮から車でおよそ14分、仙台城下の北の守りとして社寺が並ぶ北山地区にある輪王寺に着きます。伊達家に代々ゆかりのある曹洞宗の寺院で、明治から大正にかけての復興時に整えられたという庭園が、東北有数の名園として知られています。池を中心にした池泉庭園と、石や砂で山水を表す枯山水の庭が組み合わされ、四季を通じて木々の緑や花、紅葉が美しい景色をつくりだします。木々に包まれた静かな境内を、ゆっくりと歩きましょう。車で行くときは、停められる場所を公式の案内で確かめましょう。参拝の際は、敬意を持ってお参りしましょう。この後は、車でおよそ11分、大崎八幡宮へ向かいましょう。",
  [OSAKI_HACHIMANGU]:
    "輪王寺から車でおよそ11分、大崎八幡宮に着きます。仙台藩祖・伊達政宗の命により、慶長9年(1604)から12年(1607)にかけて、豊臣家に仕えた当時の名だたる職人たちを招いて造営されました。本殿・石の間・拝殿からなる社殿は、安土桃山時代の建築様式を今に伝える唯一の遺構とされ、国宝に指定されています。随所に施された見事な彫刻や彩色は、豊国廟の建築を模したとも伝えられ、仙台に移入された桃山文化の粋を感じさせます。車で行くときは、停められる場所を公式の案内で確かめましょう。参拝の際は、敬意を持ってお参りしましょう。この後は、車でおよそ18分、宮城県美術館へ向かいましょう。",
  [ART_MUSEUM]:
    "大崎八幡宮から車でおよそ18分、宮城県美術館に着きます。昭和56年(1981)に開館した県立の美術館で、宮城県ゆかりの作家の作品を中心に、国内外の近現代美術を幅広く収蔵しています。老朽化にともなう大規模な改修工事のため一時休館していましたが、リニューアルオープンし、今は通常どおり開館しています。子供向けの「キッズスタジオ」や、収蔵庫の様子をのぞける「見える収蔵庫」など、新しい展示のしかたも加わっています。車は正面駐車場に止めましょう。ここで昼食にしましょう。この後は、車でおよそ11分、瑞鳳殿へ向かいましょう。",
  [ZUIHODEN]:
    "宮城県美術館から車でおよそ11分、広瀬川を見下ろす経ヶ峰に立つ瑞鳳殿に着きます。仙台藩祖・伊達政宗公の霊屋で、寛永13年(1636)に政宗公が没した翌年、2代藩主・忠宗公によって建てられました。桃山文化の様式を伝える極彩色の廟建築で、昭和6年(1931)には国宝に指定されましたが、戦災で焼失し、現在の建物は昭和54年(1979)に再建されたものです。極彩色の彫刻や飾り金具が随所に施された絢爛豪華な意匠から、政宗公がこの地でいかに慕われていたかがうかがえます。境内にはあわせて、2代・忠宗公の霊屋である感仙殿と、3代・綱宗公の霊屋である善応殿も並んで再建されており、3代にわたる藩主の廟所をまとめて見学できます。拝観時間は季節によって変わるので、訪れる前に公式サイトで確かめましょう。車は瑞鳳殿正面入口左手の第一駐車場に止めましょう。参拝の際は、敬意を持ってお参りしましょう。この後は、車でおよそ13分、仙台城跡へ向かいましょう。",
  [SENDAIJO]:
    "瑞鳳殿から車でおよそ13分、仙台城跡に着きます。青葉山の断崖を生かして伊達政宗公が築いたこの城は、東と南を天然の断崖に守られた要害で、徳川将軍家をはばかってか、天守閣は築かれなかったと伝えられています。かつてこの地は「千代」と呼ばれていましたが、政宗公が中国・唐の時代の漢詩の一節にちなんで「仙台」と改めたのだそうです。本丸跡の広場には伊達政宗公の騎馬像が立ち、仙台の市街地を見晴らす絶好の展望スポットとなっています。本丸会館では、政宗公の甲冑をイメージした衣装の試着体験もできます。駐車場があります。この後は、車でおよそ10分、仙台市博物館へ向かいましょう。",
  [MUSEUM]:
    "仙台城跡から車でおよそ10分、仙台城の三の丸だった場所に立つ仙台市博物館に着きます。仙台藩主・伊達家ゆかりの品々を数多く収蔵・展示しており、中でも「慶長遣欧使節関係資料」は、伊達政宗公の命により海を渡った家臣・支倉常長にまつわる資料で、47点がまとめて国宝に指定されています。イタリアのローマ滞在中に、現地の画家が描いたという常長の肖像画は、日本人を描いた油彩画として現存最古とされ、鎖国前の日本人が海を越えて世界と渡り合った証しとして、見る人の心を打ちます。政宗公が実際に身につけていたという甲冑をはじめ、伊達家に伝わる武具や史料の数々にも出会える博物館です。車を止められる場所は限られています。現地の案内に従い、道や入口をふさがないように止めましょう。仙台東照宮から輪王寺、大崎八幡宮、瑞鳳殿、仙台城跡、伊達家ゆかりの地をめぐった歴史をたどる1日目は、ここで終わりです。見学を終えたら、車で今夜の宿へ向かいましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
// 新しい並び(企画運営12/8決定、いちばん短い案): 東照宮→輪王寺→大崎八幡宮→美術館→瑞鳳殿→
// 仙台城跡→博物館(最後)
const DAY1: Plan = [
  { id: TOSHOGU, h: 10, m: 45, stay: 35, legs: [] },
  { id: RINNOJI, h: 11, m: 34, stay: 30, legs: [{ mode: "car", min: 14 }] },
  { id: OSAKI_HACHIMANGU, h: 12, m: 15, stay: 35, legs: [{ mode: "car", min: 11 }] },
  { id: ART_MUSEUM, h: 13, m: 8, stay: 45, legs: [{ mode: "car", min: 18 }] },
  { id: ZUIHODEN, h: 14, m: 4, stay: 38, legs: [{ mode: "car", min: 11 }] },
  { id: SENDAIJO, h: 14, m: 55, stay: 30, legs: [{ mode: "car", min: 13 }] },
  { id: MUSEUM, h: 15, m: 35, stay: 50, legs: [{ mode: "car", min: 10 }] },
];

const SHIRYOKAN_FROM = "開館は平日のみのため、訪れる前に公式サイトで確かめましょう。";
const SHIRYOKAN_TO = "開館日は、訪れる前に公式サイトで確かめましょう。";

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const day1 = await prisma.day.findUniqueOrThrow({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day1.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedCurrentIds = [TOSHOGU, RINNOJI, OSAKI_HACHIMANGU, ART_MUSEUM, MUSEUM, ZUIHODEN, SENDAIJO];
  if (day1.spots.map((s) => s.id).join() !== expectedCurrentIds.join()) throw new Error(`1日目の構成が想定と違います: ${day1.spots.map((s) => s.id).join()}`);

  const shiryokan = await prisma.spot.findUniqueOrThrow({ where: { id: SHIRYOKAN } });
  if (shiryokan.name !== "東北大学史料館") throw new Error(`想定と違うスポットです: ${shiryokan.name}`);
  const shiryokanMemo = shiryokan.memo ?? "";
  if (!shiryokanMemo.includes(SHIRYOKAN_FROM)) throw new Error("東北大学史料館: もとの文がメモの中に見つかりません");
  const shiryokanNewMemo = shiryokanMemo.replace(SHIRYOKAN_FROM, SHIRYOKAN_TO);

  const byId = new Map(day1.spots.map((s) => [s.id, s]));
  console.log("=== 1日目 もとの並び ===");
  for (const s of day1.spots) {
    console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${s.transitLegs.map((l) => l.transitMode + l.transitDurationMin).join("+") || "-"}`);
  }

  console.log("\n=== 1日目 直したあとの並び ===");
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

  console.log("\n=== 1日目 直したメモ ===");
  for (const [id, m] of Object.entries(DAY1_MEMO)) console.log(`■ ${byId.get(id)!.name}\n${m}\n`);

  console.log("=== 東北大学史料館(2日目) もとのメモ ===");
  console.log(shiryokanMemo);
  console.log("\n=== 東北大学史料館(2日目) 直したメモ ===");
  console.log(shiryokanNewMemo);

  const allMemos = [...Object.values(DAY1_MEMO), shiryokanNewMemo];
  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const m of allMemos) if (m.includes(w)) console.log(`⚠ 「${w}」があります: ${m.slice(0, 20)}...`);
  }

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。");
    return;
  }

  const items = DAY1.map((p) => ({
    id: p.id,
    data: { ...timeLegs(p.h, p.m, p.stay, p.legs), ...(DAY1_MEMO[p.id] !== undefined ? { memo: DAY1_MEMO[p.id] } : {}) },
  }));
  await prisma.$transaction(async (tx) => {
    await setDaySpotOrder(DAY1_ID, items as never, { tx });
    await tx.spot.update({ where: { id: SHIRYOKAN }, data: { memo: shiryokanNewMemo } });
  });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
