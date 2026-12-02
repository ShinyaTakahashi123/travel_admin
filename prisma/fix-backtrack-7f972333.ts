/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: 7f972333「依水園と般若寺、奈良の庭園と花の寺を訪ねる日帰り旅」1日目 4-5-6
 * (依水園→若草山→東大寺)。
 *
 * 【経緯】当初、依水園(A)・東大寺(C)が直線で近いことからB・C入れ替え(依水園→東大寺→若草山)を
 * 検討したが、measure-route(foot)で測ると縮みはわずか(49分→47分)で、しかも最後の
 * 若草山→近鉄奈良駅がfoot 1985m・26.5分→ceil27分となり、決まりの「歩き25分まで」を超えるため
 * 見送った(内容確認2了承)。
 *
 * 【法務2の案(2026-12-02)】北→南の順に並び替え、南北の行って戻りを完全になくす: 奈良豆比古神社→
 * 般若寺→今在家(昼食)→若草山→東大寺→依水園→(近鉄奈良駅)。4〜6番目の並びを、もとの
 * 「依水園→若草山→東大寺」から「若草山→東大寺→依水園」に変える(行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-route(foot)で測り直した(2026-12-02、OSRM、PC全体のロック・控え経由。
 * 歩きは+5の補いなし):
 *   今在家→若草山(北の入口): 1809m・24.1分→ceil25分(もとの「今在家→依水園」24分の代わり)
 *   若草山→東大寺: 10分(もとの区間のまま、並びが変わらない組み合わせ)
 *   東大寺→依水園: 683m・9.7分→ceil10分(もとの「依水園→若草山」18分の代わり)
 *   依水園→近鉄奈良駅(帰りの文、DBには保存しない): 1193m・16.5分→ceil17分(もとの
 *   「東大寺→近鉄奈良駅」21分の代わり。※この前に東大寺の帰りの文を18→21分に直す小さな修正を
 *   別途進めていたが、この並べ替えでその修正は不要になったため取りやめた)
 *
 * 歩く時間の合計(今在家から駅までの4区間): もとの(24+18+10+21=73分)→直した
 * (25+10+10+17=62分、11分縮む)。どの区間も25分以内。
 *
 * 【時刻のずらし(依水園の公式閉園時間に合わせる)】依水園は公式(isuien.or.jp/access)で
 * 「9:30〜16:30(入園は16:00まで)」、休みは「毎火曜日」「庭園整備期間(12月末〜1月中旬および
 * 9月下旬)」(もとのメモに既にある「開園の時間と休みの日は、公式で確かめましょう」で足りる。新しい
 * 事実は足さない)。もとの時刻のままだと依水園が15:46着・16:46発になり閉園を過ぎるため、1日全体を
 * 30分前倒しした(滞在は変えない)。
 *
 * 時刻: 奈良豆比古神社9:00(滞在30、もとより30分前倒し)→般若寺9:40(滞在75)→今在家11:06
 *   (滞在45)→若草山12:16(滞在80)→東大寺13:46(滞在80)→依水園15:16(滞在60、16:00の入園
 *   締め切りより前に着き、16:16発は16:30の閉園より前)。最後の出発16:16は1日目で、決まりの
 *   15:00〜17:00の内。
 *
 * 般若寺の開門時刻は公式(hannyaji.com/guide)で確認(法務2): 「1月〜4月・7月・8月・12月:
 * 9:00〜16:00(最終受付15:30)」「5月・6月・9月〜11月: 9:00〜17:00(最終受付16:30)」。
 * このしおりの季節(春・秋)のどちらも9:00開門のため、9:40着で問題ない。
 *
 * 近鉄奈良駅→奈良阪のバス(8:40ごろに乗る想定)は、奈良交通の公式時刻表ページがブラウザ操作の
 * 必要な作りで、法務2・制作補助とも具体的な時刻を読み取れなかった。民間の時刻表サイト(ekitan)
 * では平日の118系統・青山住宅行きが近鉄奈良駅発8:03・8:18・8:33・8:51とあり(奈良阪に止まるか、
 * 土休日の時刻は未確認)、奈良県公式観光サイトには「JR・近鉄奈良駅 奈良阪・青山住宅行バス12分
 * 『般若寺』下車」と路線の存在が確認できる。企画運営の判断(2026-12-02)により、本文に便の時刻は
 * 書かず、もとからの「バスの時刻は、公式で確かめましょう」の注意書きのまま進める。あとで、ブラウザで
 * 公式時刻表を直接確かめる件として、企画運営が「あとで直す一覧」に記録する。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。今在家の結び「歩いておよそ24分、依水園へ」→
 * 「歩いておよそ25分、若草山へ」。若草山の書き出し「依水園から歩いておよそ18分」→「今在家の
 * あたりから歩いておよそ25分」(結び「歩いておよそ10分、東大寺の南大門へ」はそのまま、並びが
 * 変わらない組み合わせのため)。東大寺の書き出しはそのまま(若草山からの区間は変わらない)。結びの
 * 「旅を締めくくったら、近鉄奈良駅までは歩いておよそ21分です。」を外し、「この後は、歩いておよそ
 * 10分、依水園へ向かいましょう。」に差し替え(依水園が最後になったため)。依水園の書き出し「今在家の
 * あたりから歩いておよそ24分」→「東大寺から歩いておよそ10分」、結び「この後は、歩いておよそ18分、
 * 若草山へ向かいましょう。」を外し、「旅を締めくくったら、近鉄奈良駅までは歩いておよそ17分です。」に
 * 差し替え(日全体の締めの文を、新しい最後の依水園へ移した)。本文の中身(事実の説明)は変えない。
 *
 * 説明文の「若草山に登って、東大寺の大仏殿まで訪ねる日帰りの旅です。」は、「まで」が最後を表すと
 * 読めるため、新しい並びに合わせて「若草山に登って東大寺の大仏殿を訪ね、依水園の庭で締めくくる
 * 日帰りの旅です。」に直す(依水園はこの文の直前で既に登場している地名で、新しい事実は足さない。
 * 法務2提案・内容確認2了承)。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-7f972333.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "7f972333";
const DAY1_ID = "1038dfb6-cd9f-4f76-bc23-959ad8fad609";
const NARATOHIKO = "02107c6d-4ba2-4641-9abb-7af8b6e179a9";
const HANNYAJI = "14319a64-e1eb-4af1-b49c-8f0dad0e7326";
const IMAZAIKE = "74f0bab6-4586-4582-b767-28420fb98e5b";
const ISUIEN = "d24158dd-801d-48f2-b4b4-9553e31547ae";
const WAKAKUSA = "0c8f7a4a-23d9-48c5-b762-d9abaaffa0cd";
const TODAIJI = "a7b55c23-d7ae-4fa7-b245-ca73f4ce326e";

const DESCRIPTION_FROM =
  "花の寺として知られる般若寺と、若草山や東大寺南大門の屋根を借景にした依水園。奈良阪の奈良豆比古神社から歩き始め、若草山に登って、東大寺の大仏殿まで訪ねる日帰りの旅です。";
const DESCRIPTION_TO =
  "花の寺として知られる般若寺と、若草山や東大寺南大門の屋根を借景にした依水園。奈良阪の奈良豆比古神社から歩き始め、若草山に登って東大寺の大仏殿を訪ね、依水園の庭で締めくくる日帰りの旅です。";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk"; min: number };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null as string | null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [IMAZAIKE]:
    "般若寺から歩いておよそ11分、今在家のあたりに着きます。このあたりで昼食にしましょう。この後は、歩いておよそ25分、若草山へ向かいましょう。",
  [WAKAKUSA]:
    "今在家のあたりから歩いておよそ25分、若草山の北の入口に着きます。芝生におおわれた標高342mの山で、三つの笠を重ねたように見えることから「三笠山」とも呼ばれます。入口から一重目、二重目を通って、山頂の三重目までは歩いて約30〜40分で、山頂からは興福寺や東大寺など、奈良の町を見渡せます。山頂には、5世紀ごろに築かれたといわれる史跡の鶯塚古墳があります。古墳のまわりでは、静かに過ごしましょう。毎年1月には、山焼きが行われます。山に入れるのは、3月の第3土曜日から12月の第2日曜日までなので、入山の期間と時間は公式で確かめましょう。芝生の坂は、足元に気をつけて歩きましょう。この後は、歩いておよそ10分、東大寺の南大門へ向かいましょう。",
  [TODAIJI]:
    "若草山から歩いておよそ10分、東大寺の南大門に着きます。南大門は東大寺の正門で、今の門は、鎌倉時代に東大寺を復興した重源上人が、宋の様式を採り入れた「大仏様」で建て直したものです。門の中には、建仁3年(1203)に運慶・快慶らの仏師がわずか69日間で造った、高さ8.4m近い金剛力士像が立っています。門をくぐって、大仏殿へ進みましょう。大仏殿は、二度の兵火ののち江戸時代に再建された建物で、東西の幅は創建のころより小さくなりましたが、世界最大級の木造建造物とされています。中には、盧舎那仏とも呼ばれる大仏さまがまつられています。大仏殿の拝観は8時から17時までなので、時間に気をつけましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、歩いておよそ10分、依水園へ向かいましょう。",
  [ISUIEN]:
    "東大寺から歩いておよそ10分、依水園に着きます。時代の違う二つの池泉回遊式庭園からなる庭です。江戸時代の特徴が残る「前園」は、奈良晒の御用商人が煎茶を楽しむ別邸として、三秀亭を移して造った庭で、「後園」は、明治時代の実業家が茶の湯と詩歌の会を楽しむために造った庭です。庭は、若草山や春日山、東大寺南大門の屋根を借景にし、中の島と築山を芝生でおおって、若草山の芝生が園の中まで続いているように見せています。昭和50年(1975)に国の名勝に指定されました。園内の寧楽美術館では、東洋の古美術品が展示されています。開園の時間と休みの日は、公式で確かめましょう。旅を締めくくったら、近鉄奈良駅までは歩いておよそ17分です。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: NARATOHIKO, h: 9, m: 0, stay: 30, legs: [] },
  { id: HANNYAJI, h: 9, m: 40, stay: 75, legs: [{ mode: "walk", min: 10 }] },
  { id: IMAZAIKE, h: 11, m: 6, stay: 45, legs: [{ mode: "walk", min: 11 }] },
  { id: WAKAKUSA, h: 12, m: 16, stay: 80, legs: [{ mode: "walk", min: 25 }] },
  { id: TODAIJI, h: 13, m: 46, stay: 80, legs: [{ mode: "walk", min: 10 }] },
  { id: ISUIEN, h: 15, m: 16, stay: 60, legs: [{ mode: "walk", min: 10 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const itinerary = await prisma.itinerary.findUniqueOrThrow({ where: { id: itineraryId }, select: { description: true } });
  if (itinerary.description !== DESCRIPTION_FROM) throw new Error(`説明文がもとの想定と違います: ${itinerary.description}`);

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [NARATOHIKO, HANNYAJI, IMAZAIKE, ISUIEN, WAKAKUSA, TODAIJI];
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

  console.log("\n=== 説明文 ===");
  console.log(`もと: ${itinerary.description}`);
  console.log(`直後: ${DESCRIPTION_TO}`);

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
