/**
 * 四国八十八か所シリーズ1(5670eb0e、1〜11番、1泊2日)の見直し。
 * docs/specs/20261120-shikoku88-review.md
 *
 * 直す理由: 1日目の始まりが9:30で、今の決まり(itinerary-rules.md 1章の表、
 * 泊まりの初日は10:45〜11:45着・16:30〜17:00出)に合っていない。後ろへずらすだけだと
 * 終わりが17:00を超えるため、1か所目(大塚国際美術館)と昼食の滞在を短くして収める。
 * お寺(霊山寺・極楽寺・金泉寺・大日寺・地蔵寺)の滞在・移動分数・順番は変えない。
 * 2日目はもとから決まり(8:30〜9:30着・16:30〜17:00出)に合っているので時刻は変えない。
 *
 * 1日目の新しい時刻(utcはDate.UTC(1970,0,1,h,m)の慣例。徳島駅=OSM node 265018615
 * [134.5513987,34.0746874]に10:30ごろ着+手続き15分+運転28分(OSRM project-osrm.org
 * 1343秒→ceil23分+車の決まり5分)で11:13着):
 *   大塚国際美術館  11:13着(120分→65分)
 *   道の駅第九の里(昼食) car/22分→12:40着(60分→40分)
 *   霊山寺   car/3分→13:23着(40分、変更なし)
 *   極楽寺   car/5分→14:08着(35分、変更なし)
 *   金泉寺   car/8分→14:51着(35分、変更なし)
 *   大日寺   car/12分→15:38着(35分、変更なし)
 *   地蔵寺   car/6分→16:19着(40分、変更なし)。終わり16:59
 *
 * 文の直し(内容確認1・法務の両OK 2026-11-20 04:0x時台):
 *   大塚国際美術館memo: 入口からの行き方を頭に追加。公式で確認できない「モデルコース80分・
 *     100点」「半日かかる」は書かず、公式FAQ(https://o-museum.or.jp/pages/31/)の
 *     「鑑賞ルートは約4km・作品数は約1,000点」に差し替え(法務指摘①)
 *   金泉寺memo: 「映りにくければ短命という言い伝え」を削除(法務指摘②。死・短命を思わせる言葉)
 *   地蔵寺memoの宿の一文: 「この日は、このあたりの宿に泊まりましょう。」→
 *     「この夜は、板野町あたりの宿に泊まりましょう。」(10/29決定の形にそろえる。
 *     板野町であることは公式の霊場情報で確認。法務指摘③)
 *   安楽寺(2日目1か所目)memo: 宿からの行き方(車で12分ほど。OSRM7分+5分)を頭に追加
 *   阿波和紙伝統産業会館(2日目最後)memoの帰りの一文: 「見学を終えたら、帰路につきましょう。」→
 *     「見学を終えたら、徳島駅へ戻り、車を返しましょう(車で約44分)。」(内容確認1指摘。
 *     OSRM 2323秒→ceil39分+5分)
 *
 * 内容確認1・法務の両OK(2026-11-20)のあとに実行。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-ohenro-book1-daytime.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-ohenro-book1-daytime.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "5670eb0e-fad1-490d-afc9-3ac66896a083";

const MUSEUM_ID = "7e403ef9-3c4e-40fb-82cf-3a8c75fcb359";
const LUNCH1_ID = "a50bf734-1212-4480-b6d2-6b6afd8eddca";
const RYOZEN_ID = "769cfc42-eb83-4168-a9f0-a515b12f690a";
const GOKURAKU_ID = "ecd1b1cb-1d08-4a2f-89e5-2faa01985570";
const KONSEN_ID = "38b79db0-2ece-4807-912b-0d3db0aa7a8e";
const DAINICHI_ID = "6d57dafd-6bd6-490e-a0cf-4262c4f34483";
const JIZO_ID = "73130322-247b-4b09-95aa-52ea257f26a4";
const ANRAKU_ID = "6479b3bb-66d9-46fb-9e7a-fc36c632f561";
const AWAWASHI_ID = "2993970b-538f-459c-95b3-3dee839b5284";

function utc(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const MUSEUM_MEMO_BEFORE =
  "世界26カ国の西洋名画を、陶板に焼き付けて原寸大で再現した美術館です。「モナ・リザ」「最後の晩餐」「ゲルニカ」など、原寸大で再現された名画が並びます。開館日や時間は公式サイトで確かめましょう。";
const MUSEUM_MEMO_AFTER =
  "JR徳島駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約28分。世界26カ国の西洋名画を、陶板に焼き付けて原寸大で再現した美術館です。「モナ・リザ」「最後の晩餐」「ゲルニカ」など、原寸大で再現された名画が並びます。公式サイトによると、館内の鑑賞ルートは約4kmに及び、約1,000点の作品が並ぶ広い美術館です。今回の日程では、特に有名な名画を中心に、1時間ほどで巡りましょう。開館日や時間は公式サイトで確かめましょう。";

const KONSEN_MEMO_BEFORE =
  "天平年間(729-749)、聖武天皇の勅願により行基が本尊を刻んで開いたと伝わり、当初は「金光明寺」と称していました。弘仁年間(810-824)、この地を訪れた弘法大師が、日照りに苦しむ人々のために井戸を掘ったところ霊水が湧き出したことから「金泉寺」と改められたと伝えられます。今も境内に湧く「黄金の井戸」は、水面に自分の姿がはっきり映れば長寿、映りにくければ短命という言い伝えがあります。天正10年(1582)、長宗我部元親の兵火で大師堂を除く堂宇を焼失しましたが、その後再建されました。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const KONSEN_MEMO_AFTER =
  "天平年間(729-749)、聖武天皇の勅願により行基が本尊を刻んで開いたと伝わり、当初は「金光明寺」と称していました。弘仁年間(810-824)、この地を訪れた弘法大師が、日照りに苦しむ人々のために井戸を掘ったところ霊水が湧き出したことから「金泉寺」と改められたと伝えられます。今も境内に湧く「黄金の井戸」は、水面に自分の姿がはっきり映れば長寿という言い伝えがあります。天正10年(1582)、長宗我部元親の兵火で大師堂を除く堂宇を焼失しましたが、その後再建されました。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const JIZO_MEMO_BEFORE =
  "弘仁12年(821)、弘法大師がこの地で、甲冑をまとい馬にまたがる姿の勝軍地蔵菩薩を自ら刻んで本尊としたと伝えられます。この小さな勝軍地蔵は、僧が刻んだ延命地蔵菩薩の胎内に納められており、武士からの信仰を集めてきました。本堂の裏手にある羅漢堂には、安永4年(1775)に建てられて以来の五百羅漢が安置されていましたが、大正の火災で焼失し、大正11年(1922)に再建されました。今も約200体の羅漢像が、一体一体異なる表情で並んでいます。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。この日は、このあたりの宿に泊まりましょう。";
const JIZO_MEMO_AFTER =
  "弘仁12年(821)、弘法大師がこの地で、甲冑をまとい馬にまたがる姿の勝軍地蔵菩薩を自ら刻んで本尊としたと伝えられます。この小さな勝軍地蔵は、僧が刻んだ延命地蔵菩薩の胎内に納められており、武士からの信仰を集めてきました。本堂の裏手にある羅漢堂には、安永4年(1775)に建てられて以来の五百羅漢が安置されていましたが、大正の火災で焼失し、大正11年(1922)に再建されました。今も約200体の羅漢像が、一体一体異なる表情で並んでいます。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。この夜は、板野町あたりの宿に泊まりましょう。";

const ANRAKU_MEMO_BEFORE =
  "弘仁6年(815)、弘法大師がこの地で、病に苦しむ人々を救うために薬師如来を自ら刻んで開いたと伝えられます。修行中の弘法大師を狩人が誤って弓で射てしまい、矢は近くの松に当たったという言い伝えがあり、大師はその松を逆さに植え、「この松が栄えるかぎり参拝者に災いはない」と告げたとされる「逆松」が今も伝わります。山号の「温泉山」が示すとおり、境内には四国霊場で数少ない温泉が湧き、江戸時代から続く宿坊の温泉で旅の疲れを癒やせます（入浴できるかどうかや時間は公式で確かめましょう）。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const ANRAKU_MEMO_AFTER =
  "板野町あたりの宿から、車で12分ほど。弘仁6年(815)、弘法大師がこの地で、病に苦しむ人々を救うために薬師如来を自ら刻んで開いたと伝えられます。修行中の弘法大師を狩人が誤って弓で射てしまい、矢は近くの松に当たったという言い伝えがあり、大師はその松を逆さに植え、「この松が栄えるかぎり参拝者に災いはない」と告げたとされる「逆松」が今も伝わります。山号の「温泉山」が示すとおり、境内には四国霊場で数少ない温泉が湧き、江戸時代から続く宿坊の温泉で旅の疲れを癒やせます（入浴できるかどうかや時間は公式で確かめましょう）。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const AWAWASHI_MEMO_BEFORE =
  "吉野川市山川町にある、阿波和紙の博物館です。2階のギャラリーでは、世界各地の手漉き紙の作品を展示しており、特別展は1〜2か月ごとに入れ替わります。実践コーナーでは紙すきの様子を見学でき、はがきなどの紙すき体験もできます(体験の内容は公式の案内で確かめましょう)。見学を終えたら、帰路につきましょう。";
const AWAWASHI_MEMO_AFTER =
  "吉野川市山川町にある、阿波和紙の博物館です。2階のギャラリーでは、世界各地の手漉き紙の作品を展示しており、特別展は1〜2か月ごとに入れ替わります。実践コーナーでは紙すきの様子を見学でき、はがきなどの紙すき体験もできます(体験の内容は公式の案内で確かめましょう)。見学を終えたら、徳島駅へ戻り、車を返しましょう(車で約44分)。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({
    where: { id: ITINERARY_ID },
    select: { status: true, title: true },
  });
  if (it.status !== "pending") throw new Error(`status=${it.status}、pendingではありません`);
  console.log(`[OK] ${it.title} (status=${it.status})`);

  const checks: [string, string, string][] = [
    [MUSEUM_ID, "大塚国際美術館", MUSEUM_MEMO_BEFORE],
    [KONSEN_ID, "金泉寺", KONSEN_MEMO_BEFORE],
    [JIZO_ID, "地蔵寺", JIZO_MEMO_BEFORE],
    [ANRAKU_ID, "安楽寺", ANRAKU_MEMO_BEFORE],
    [AWAWASHI_ID, "阿波和紙伝統産業会館", AWAWASHI_MEMO_BEFORE],
  ];
  for (const [id, name, before] of checks) {
    const s = await prisma.spot.findUniqueOrThrow({ where: { id }, select: { memo: true, name: true } });
    if (s.memo !== before) {
      console.log(`\n[ずれ] ${name} の今のmemo:\n${s.memo}`);
      throw new Error(`${name} のmemoが想定と違います。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前のmemoはすべて想定どおりです");

  const writes = [
    { id: MUSEUM_ID, data: { visitTime: utc(11, 13), stayDurationMin: 65, memo: MUSEUM_MEMO_AFTER } },
    { id: LUNCH1_ID, data: { visitTime: utc(12, 40), stayDurationMin: 40 } },
    { id: RYOZEN_ID, data: { visitTime: utc(13, 23) } },
    { id: GOKURAKU_ID, data: { visitTime: utc(14, 8) } },
    { id: KONSEN_ID, data: { visitTime: utc(14, 51), memo: KONSEN_MEMO_AFTER } },
    { id: DAINICHI_ID, data: { visitTime: utc(15, 38) } },
    { id: JIZO_ID, data: { visitTime: utc(16, 19), memo: JIZO_MEMO_AFTER } },
    { id: ANRAKU_ID, data: { memo: ANRAKU_MEMO_AFTER } },
    { id: AWAWASHI_ID, data: { memo: AWAWASHI_MEMO_AFTER } },
  ];

  console.log("\n[書き込む内容]");
  for (const w of writes) console.log(" ", w.id, JSON.stringify(w.data).slice(0, 80));

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(writes.map((w) => prisma.spot.update({ where: { id: w.id }, data: w.data })));
  console.log("\n書き込みました。");
}

main().finally(() => prisma.$disconnect());
