/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: af5a402c「仙台市博物館と牛たん通り、歴史とグルメを楽しむ1泊2日」1日目 5-6-7
 * (仙台市博物館→瑞鳳殿→仙台城跡)。
 *
 * 【並びの入れ替えは見送り】B・C入れ替え(博物館→仙台城跡→瑞鳳殿)を検討したが、移動は80分→75分
 * (5分・326m)とわずかな縮みにとどまる一方、瑞鳳殿の到着が16:09になり、瑞鳳殿公式サイト
 * (zuihoden.com)の拝観時間(12月〜1月は最終受付16:00、それ以外は16:30)に照らすと、このしおりの
 * 季節はwinterを含むため、冬は最終受付に間に合わなくなる。わずかな縮みのために新しい開館時間の
 * 問題を作ることになり、割に合わないと判断し、並びは変えないことにした(法務2・内容確認2了承、
 * 2026-12-01)。仙台城跡の本文の「博物館で…瑞鳳殿で…参拝したあとに…」の結びの文も、並びを変えない
 * ためそのまま。
 *
 * 【ただし区間の測り直しで2つの決まり違反が見つかったため、並びは変えずに区間だけ直す】
 * (法務2指摘、2026-12-01)
 *   1. 宮城県美術館→仙台市博物館: もとの本文・区間は「歩き13分」だが、measure-route(foot)で
 *      測ると1064m・14.2分→ceil15分。2分足りなかったため15分に直す。
 *   2. 瑞鳳殿→仙台城跡: もとの本文・区間は「歩き34分」(foot 2557m)で、決まりの「歩き25分まで」を
 *      超える。決まりでは確かめられるバスがあればバスが先のため、るーぷる仙台(仙台市交通局の観光
 *      周遊バス)を確認(法務2、2026-12-02)。公式リーフレット(loople-sendai.jp/img/common/
 *      looplesendai_2026.pdf、2ページ目「運行ダイヤ」)によれば、仙台駅前発9:00〜16:00・平日20分
 *      おき/土日祝15分おき(8月は毎日15分おき)の循環便で、④瑞鳳殿前は始発の13分後、⑥仙台城跡前は
 *      23分後(同じ便)。最終便は瑞鳳殿前16:13発→仙台城跡前16:23着。瑞鳳殿(38.250473,140.866711)
 *      →瑞鳳殿前バス停(OSM node 2207717543)はmeasure-route(foot) 474m・6.3分→ceil7分。
 *      仙台城跡前バス停(node 4782747521「仙台城跡」)→仙台城跡の点は182m・2.4分→ceil3分。
 *      瑞鳳殿15:58発→歩き7分→16:05バス停着→待ち8分(other、最終便16:13発まで)→るーぷる仙台
 *      10分→16:23仙台城跡前着→歩き3分→16:26仙台城跡着。区間は歩き7+待ち8(other)+バス10+歩き3
 *      =28分。メモには、歩くと25分を超えること・るーぷる仙台は夕方で運行が終わるので公式の時刻表で
 *      確かめることを書き、便の時刻・会社名は書かない。
 *   3. 仙台城跡→宮城県美術館の駐車場(帰りの文、DBには保存しない): measure-route(foot)で測ると
 *      1603m・21.4分→ceil22分。25分以内のため徒歩のままでよいが、もとの本文の「20分ほど」を
 *      実測値の「22分ほど」に直す。
 *
 * 時刻: 仙台東照宮10:55(滞在35、もとのまま)→輪王寺11:40(滞在30)→大崎八幡宮12:18(滞在35)→
 *   宮城県美術館13:06(滞在45)→仙台市博物館14:06(滞在50、もとの14:04から2分後ろへ)→
 *   瑞鳳殿15:20(滞在38、もとの15:18から2分後ろへ。冬の最終受付16:00より前で問題ない)→
 *   仙台城跡16:26(滞在30、出発16:56は1日目で、決まりの15:00〜17:00の内)。1〜4番目(美術館まで)は
 *   区間・時刻とも変更なし。るーぷる仙台は最終便(瑞鳳殿前16:13発)に乗る前提で、余裕は乗り場到着
 *   16:05から発車16:13までの8分(待ちとして区間に含めた)。
 *
 * メモ: 宮城県美術館の結び「歩いておよそ13分、仙台市博物館へ」→「歩いておよそ15分、仙台市博物館へ」。
 * 仙台市博物館の書き出し「宮城県美術館から歩いておよそ13分」→「…およそ15分」。瑞鳳殿の結び
 * 「歩いておよそ34分、仙台城跡へ」→「歩くと25分を超えるため、るーぷる仙台(周遊バス)で仙台城跡へ。
 * 夕方で運行が終わるので、時刻を公式の時刻表で確かめましょう」。仙台城跡の書き出し「瑞鳳殿から
 * 歩いておよそ34分」→「瑞鳳殿から、るーぷる仙台(周遊バス)で」。仙台城跡の結びの「歩いて20分ほど」→
 * 「歩いて22分ほど」。本文の中身(事実の説明)は変えない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-af5a402c-day1.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "af5a402c";
const DAY1_ID = "66aaf8bf-cd72-4648-b2ff-cd9b52f7c795";
const TOSHOGU = "affd6426-6544-40d1-94f1-50eda1cd5f9a";
const RINNOJI = "8e938276-b74d-4695-8ac7-5447e30ca0aa";
const OSAKI = "5af2e0e1-36cf-4bbd-ac79-4e43467abc1a";
const BIJUTSUKAN = "abe835d0-e6e8-446a-8d9c-4f7cb311b950";
const HAKUBUTSUKAN = "62354bfc-6c38-4a02-94c9-2445f801c000";
const ZUIHODEN = "5c4438d4-1490-4ecd-bc49-f60e518c6e03";
const SHIROATO = "fc4bdd95-5f0f-4f57-8fc9-04da3c614b2e";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk" | "car" | "other" | "bus"; min: number; line?: string | null };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: l.line ?? null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [BIJUTSUKAN]:
    "大崎八幡宮から車でおよそ13分、宮城県美術館に着きます。昭和56年(1981)に開館した県立の美術館で、宮城県ゆかりの作家の作品を中心に、国内外の近現代美術を幅広く収蔵しています。老朽化にともなう大規模な改修工事のため一時休館していましたが、リニューアルオープンし、今は通常どおり開館しています。子供向けの「キッズスタジオ」や、収蔵庫の様子をのぞける「見える収蔵庫」など、新しい展示のしかたも加わっています。ここで昼食にしましょう。この後は、歩いておよそ15分、仙台市博物館へ向かいましょう。",
  [HAKUBUTSUKAN]:
    "宮城県美術館から歩いておよそ15分、仙台城の三の丸だった場所に立つ仙台市博物館に着きます。仙台藩主・伊達家ゆかりの品々を数多く収蔵・展示しており、中でも「慶長遣欧使節関係資料」は、伊達政宗公の命により海を渡った家臣・支倉常長にまつわる資料で、47点がまとめて国宝に指定されています。イタリアのローマ滞在中に、現地の画家が描いたという常長の肖像画は、日本人を描いた油彩画として現存最古とされ、鎖国前の日本人が海を越えて世界と渡り合った証しとして、見る人の心を打ちます。政宗公が実際に身につけていたという甲冑をはじめ、伊達家に伝わる武具や史料の数々にも出会える博物館です。仙台の歴史にじっくりと触れたら、この後は、歩いておよそ24分、瑞鳳殿へ向かいましょう。",
  [ZUIHODEN]:
    "仙台市博物館から歩いておよそ24分、広瀬川を見下ろす経ヶ峰に立つ瑞鳳殿に着きます。仙台藩祖・伊達政宗公の霊屋で、寛永13年(1636)に政宗公が没した翌年、2代藩主・忠宗公によって建てられました。桃山文化の様式を伝える極彩色の廟建築で、昭和6年(1931)には国宝に指定されましたが、戦災で焼失し、現在の建物は昭和54年(1979)に再建されたものです。極彩色の彫刻や飾り金具が随所に施された絢爛豪華な意匠から、政宗公がこの地でいかに慕われていたかがうかがえます。境内にはあわせて、2代・忠宗公の霊屋である感仙殿と、3代・綱宗公の霊屋である善応殿も並んで再建されており、3代にわたる藩主の廟所をまとめて見学できます。拝観時間は季節によって変わり(最終受付は12月〜1月は16時、それ以外は16時30分)、訪れる前に公式サイトで確かめましょう。参拝の際は、敬意を持ってお参りしましょう。この後は、歩くと25分を超えるため、るーぷる仙台(周遊バス)で仙台城跡へ向かいましょう。夕方で運行が終わるので、時刻を公式の時刻表で確かめましょう。",
  [SHIROATO]:
    "瑞鳳殿から、るーぷる仙台(周遊バス)で仙台城跡に着きます。青葉山の断崖を生かして伊達政宗公が築いたこの城は、東と南を天然の断崖に守られた要害で、徳川将軍家をはばかってか、天守閣は築かれなかったと伝えられています。かつてこの地は「千代」と呼ばれていましたが、政宗公が中国・唐の時代の漢詩の一節にちなんで「仙台」と改めたのだそうです。本丸跡の広場には伊達政宗公の騎馬像が立ち、仙台の市街地を見晴らす絶好の展望スポットとなっています。本丸会館では、政宗公の甲冑をイメージした衣装の試着体験もできます。博物館で伊達家の歴史に触れ、瑞鳳殿で政宗公の霊屋に参拝したあとにこの本丸跡に立つと、政宗公が見ていたであろう城下の景色が、より身近に感じられることでしょう。仙台東照宮から輪王寺、大崎八幡宮、伊達家ゆかりの地をめぐった歴史をたどる1日目は、ここで終わりです。見学を終えたら、歩いて22分ほど(タクシーも使えます)、宮城県美術館の駐車場まで戻り、車で今夜の宿へ向かいましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: TOSHOGU, h: 10, m: 55, stay: 35, legs: [] },
  { id: RINNOJI, h: 11, m: 40, stay: 30, legs: [{ mode: "car", min: 10 }] },
  { id: OSAKI, h: 12, m: 18, stay: 35, legs: [{ mode: "car", min: 8 }] },
  { id: BIJUTSUKAN, h: 13, m: 6, stay: 45, legs: [{ mode: "car", min: 13 }] },
  { id: HAKUBUTSUKAN, h: 14, m: 6, stay: 50, legs: [{ mode: "walk", min: 15 }] },
  { id: ZUIHODEN, h: 15, m: 20, stay: 38, legs: [{ mode: "walk", min: 24 }] },
  {
    id: SHIROATO,
    h: 16,
    m: 26,
    stay: 30,
    legs: [
      { mode: "walk", min: 7 },
      { mode: "other", min: 8 },
      { mode: "bus", min: 10, line: "るーぷる仙台" },
      { mode: "walk", min: 3 },
    ],
  },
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
  const expectedIds = [TOSHOGU, RINNOJI, OSAKI, BIJUTSUKAN, HAKUBUTSUKAN, ZUIHODEN, SHIROATO];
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
  });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
