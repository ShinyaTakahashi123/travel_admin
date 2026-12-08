/**
 * 四国八十八か所シリーズ2(b4254f5c、12〜21番、1泊2日)の見直し。
 * docs/specs/20261120-shikoku88-review.md
 *
 * 直す理由: 1日目の始まりが9:00で、泊まりの初日の決まり(10:45〜11:45)に合っていない。
 * 1日目は6か寺+昼食+立ち寄り2つと行き先が多く、後ろへずらすだけでは17時を超えるため、
 * お寺以外(阿波おどり会館・星の岩屋)を外し、観音寺(16番)・井戸寺(17番)を2日目の頭へ移した
 * (番号順は保ったまま、焼山寺12〜国分寺15が1日目、観音寺16〜太龍寺21が2日目)。
 * 既存の昼食2か所(阿波十郎兵衛屋敷・ひなの里かつうら)は、名前・点・本文を「〇〇で昼食」の
 * 形に直して1日目・2日目それぞれの昼食として使う(スポット行自体は使い回す)。
 *
 * 太龍寺はロープウェイの最終便(16:40、20分おき)の都合で、itinerary-rules.md 122行目の
 * 「最終便の例外」を使う(16:10に寺を出て16:20の便、最終16:40まで30分の余裕=決まり65)。
 * 山頂駅(OSM node293935633)⇔太龍寺の歩き(routed-foot 223.9m→3分)を行き帰りとも入れる。
 *
 * 出典(88shikokuhenro.jp、法務2依頼)で見つかった事実の直し(本文を直すもの):
 *   焼山寺: 大蛇封じの一文から「杖」と「焼山の由来」を外す(出典になし)
 *   常楽寺: 「流水岩の庭」の説明を公式の「岩盤の断層が重なる」に直す
 *   国分寺: 「長宗我部元親の兵火」→「天正の兵火」(公式は人名を挙げていない)、
 *     「七重塔の礎石」→「創建のころの塔のものとされる礎石」
 *   大日寺: 本尊は今は十一面観音(大日如来は脇仏)。もとのmemoは逆だった
 *   井戸寺: 「映れば3年間無病息災」は誤り。公式は「映れば無病息災」(3年は映らなかった時の話)
 *   恩山寺: 「17日間の滝行」→公式は「7日間」
 *   鶴林寺: 三重塔の年を文政6年(1823)→文政10年(1827)ごろに。「三大難所」もぼかす
 *   太龍寺: ロープウェイの長さについて、霊場会(西日本最長)と運営会社(日本最長)の公式が
 *     食い違うため、どちらの順位づけも書かない
 *
 * 内容確認2・法務2の両OK(2026-11-20)のあとに実行。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-ohenro-book2-daytime.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-ohenro-book2-daytime.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "b4254f5c-51d1-4394-a3a5-eb7dcbba5103";
const DAY2_ID = "726af385-2af7-4773-9bbc-7312837ec238";

const SHOSAN_ID = "db41d9cf-1edf-40be-b9fd-4306fd84faf5";
const DAINICHI_ID = "b65895db-9d2d-45a5-a48b-9412f4463256";
const JORAKU_ID = "972fe8c5-da3f-47bf-a37c-3ad77ad4d467";
const KOKUBUN_ID = "77678a3e-42d0-4089-bed0-30e590c29151";
const JUROBEI_ID = "53ebf453-b474-4572-990a-557f02d37249"; // → 神山町で昼食 に作り替え
const ODORI_ID = "a91263b5-4ce8-4c84-a210-42ac586b8d32"; // 削除
const KANNON_ID = "947ce18e-a482-4859-a0ba-723352529f6f"; // 2日目へ移動
const IDOJI_ID = "5a4c10f0-0d15-4204-bc4f-deb3555740e3"; // 2日目へ移動

const ONZAN_ID = "3e7c0493-1de6-49f4-88b8-fbdcc58a8848";
const TATSUE_ID = "beec02b4-3ea3-45b2-9902-98daef8e291c";
const HOSHINOIWAYA_ID = "e45bed91-4787-4f58-8d80-55640bed9561"; // 削除
const HINANOSATO_ID = "e293af1e-7159-4c7c-9129-15897bc771c9"; // → 勝浦町で昼食 に作り替え
const KAKURIN_ID = "dfa83673-cb86-4ac6-b58b-46dbfd866b77";
const WASHINOSATO_ID = "55369494-79a1-4c67-bde2-4d130348a960";
const TAIRYU_ID = "36c7a23d-1cd9-413c-a4a3-426cdab0f697";

const KANNON_LEG_ID = "3ce4fc8c-9cab-4d9a-9b1e-9998f6fa19a3"; // おどり会館→観音寺(削除する)
const TAIRYU_LEG_ID = "1bcf91fa-8db6-4287-8705-c0669e940824"; // 鷲の里→太龍寺(ロープウェイ)

function utc(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const SHOSAN_MEMO_BEFORE =
  "四国霊場のなかで雲辺寺に次ぐ標高に位置する山岳霊場です。伝承では、役小角がこの山を開き、弘仁6年(815)に弘法大師がこの地で修行中、山を荒らす大蛇を杖と真言の力で岩窟に封じ込めたとされ、この「焼山」の由来になったと伝えられます。杉の巨木が並ぶ参道の先に本堂・大師堂が建ち、遍路道のなかでも屈指の難所として知られています。車で向かう場合も、山道を上った先の駐車場から歩く区間があるため、時間に余裕を持って出かけましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const SHOSAN_MEMO_AFTER =
  "徳島駅に10時半ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約48分。四国霊場のなかで2番目に高いところにあるとされる山岳霊場です。伝承では、役小角がこの山を開き、弘仁6年(815)に弘法大師がこの地で修行中、山を荒らす大蛇を、真言を唱えて岩窟に封じ込めたとされます。杉の巨木が並ぶ参道の先に本堂・大師堂が建ち、遍路道のなかでも屈指の難所として知られています。車で向かう場合も、山道を上った先の駐車場から歩く区間があるため、時間に余裕を持って出かけましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const JORAKU_MEMO_BEFORE =
  "弘仁6年(815)、弘法大師がこの地で弥勒菩薩の姿を感得し、その姿を刻んで本尊としたと伝えられます。四国霊場八十八ヶ所のなかで、弥勒菩薩を本尊とするのはこの寺だけとされます。境内は、長い年月にわたる参拝者の往来で角がとれた自然の岩盤がそのまま庭のように広がる、珍しい「流水岩の庭」となっています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const JORAKU_MEMO_AFTER =
  "弘仁6年(815)、弘法大師がこの地で弥勒菩薩の姿を感得し、その姿を刻んで本尊としたと伝えられます。四国霊場八十八ヶ所のなかで、弥勒菩薩を本尊とするのはこの寺だけとされます。境内には、岩盤の断層が重なる「流水岩の庭」が広がっています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const DAINICHI_MEMO_BEFORE =
  "弘仁6年(815)、弘法大師がこの地での修行中に大日如来を感得し、堂を建てて刻んだ像を本尊としたと伝えられます。明治の神仏分離により、隣接していた一宮神社にあった十一面観音像がこの寺に移され、現在は大日如来とあわせて祀られています。手を合わせた形の中に小さな観音像を納めた「しあわせ観音」でも知られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const DAINICHI_MEMO_AFTER =
  "弘仁6年(815)、弘法大師がこの地での修行中に大日如来を感得し、堂を建てて刻んだ像を本尊としたと伝えられます。明治の神仏分離により、隣接していた一宮神社にあった十一面観音像がこの寺に移され、今はこの十一面観音像が本尊とされ、大日如来像は脇仏として祀られています。手を合わせた形の中に小さな観音像を納めた「しあわせ観音」でも知られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const KOKUBUN_MEMO_BEFORE =
  "天平13年(741)、聖武天皇の詔により、全国に建てられた国分寺の一つとして開かれました。当初は法相宗でしたが、弘法大師が修行したことから真言宗に転じ、戦国時代に長宗我部元親の兵火で焼失したあと、江戸時代中期に曹洞宗の寺として再興されました。境内の庭園「阿波国分寺庭園」は、阿波の青石を組んだ豪快な枯山水で、国の名勝に指定されています。奈良時代の七重塔の礎石も残っています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const KOKUBUN_MEMO_AFTER =
  "天平13年(741)、聖武天皇の詔により、全国に建てられた国分寺の一つとして開かれました。当初は法相宗でしたが、弘法大師が修行したことから真言宗に転じ、天正の兵火で焼失したあと、江戸時代中期に曹洞宗の寺として再興されました。境内の庭園「阿波国分寺庭園」は、豪快な石組みの枯山水で、国の名勝に指定されています。創建のころの塔のものとされる礎石も残っています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。この夜は、国府町あたりの宿に泊まりましょう。";

const JUROBEI_MEMO_BEFORE =
  "徳島市川内町にある、阿波人形浄瑠璃の資料館です。人形浄瑠璃の名場面を、人形と太夫・三味線の生演奏で見せる上演が行われており(上演日時は公式の案内で確かめましょう)、精巧な人形や衣装の展示も見学できます。周辺の食事処で昼食をとりましょう。";
const KAMIYAMA_LUNCH_MEMO = "焼山寺から、車でおよそ24分、神山町の国道沿いに着きます。このあたりで昼食にしましょう。";

const KANNON_MEMO_BEFORE =
  "天平13年(741)、聖武天皇の勅願道場として行基が開いたと伝わる寺です。弘仁7年(816)、この地を訪れた弘法大師が、脇侍を従えた千手観世音菩薩像を刻んで本尊としたことから、寺の名がついたとされます。子どもの夜泣きを鎮めるといわれる「夜泣き地蔵」でも知られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const KANNON_MEMO_AFTER =
  "宿から、車で9分ほど。天平13年(741)、聖武天皇の勅願道場として行基が開いたと伝わる寺です。弘仁7年(816)、この地を訪れた弘法大師が、脇侍を従えた千手観世音菩薩像を刻んで本尊としたことから、寺の名がついたとされます。子どもの夜泣きを鎮めるといわれる「夜泣き地蔵」でも知られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const IDOJI_MEMO_BEFORE =
  "白鳳2年(673)、天武天皇の勅願により開かれたと伝わる、聖徳太子ゆかりの七仏薬師如来を本尊とする寺です。弘仁6年(815)、この地を訪れた弘法大師が、水不足に苦しむ村人のために錫杖で井戸を掘ったという言い伝えから「井戸寺」と呼ばれるようになりました。今も残るこの井戸は「面影の井戸」と呼ばれ、水面に自分の顔がはっきり映れば3年間無病息災、映らなければ不幸が近いという言い伝えがあります。一木造りの十一面観音立像は国の重要文化財に指定されています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。この日は、このあたりの宿に泊まりましょう。";
const IDOJI_MEMO_AFTER =
  "白鳳2年(673)、天武天皇の勅願により開かれたと伝わる、聖徳太子ゆかりの七仏薬師如来を本尊とする寺です。弘仁6年(815)、この地を訪れた弘法大師が、水不足に苦しむ村人のために錫杖で井戸を掘ったという言い伝えから「井戸寺」と呼ばれるようになりました。今も残るこの井戸は「面影の井戸」と呼ばれ、のぞき込んで自分の姿が映れば無病息災という言い伝えがあります。十一面観音像は、国の重要文化財に指定されています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const HINANOSATO_LUNCH_MEMO = "立江寺から、車でおよそ20分、勝浦町に着きます。このあたりで昼食にしましょう。";

const ONZAN_MEMO_BEFORE =
  "天平年間、聖武天皇の勅願により行基が開いたと伝わる寺です。当初は女人禁制でしたが、弘法大師がこの地で修行中に母・玉依御前が訪ねてきた際、17日間の滝行のすえに女人禁制を解き、母を迎え入れたという言い伝えがあり、山号を「母養山」といいます。弘法大師のお手植えと伝わるビランジュの木が、県の天然記念物に指定されています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const ONZAN_MEMO_AFTER =
  "天平年間、聖武天皇の勅願により行基が開いたと伝わる寺です。当初は女人禁制でしたが、弘法大師がこの地で修行中に母・玉依御前が訪ねてきた際、7日間の滝行のすえに女人禁制を解き、母を迎え入れたという言い伝えがあり、山号を「母養山」といいます。弘法大師のお手植えと伝わるビランジュの木が、県の天然記念物に指定されています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const KAKURIN_MEMO_BEFORE =
  "延暦17年(798)、桓武天皇の勅願により弘法大師が開いたと伝わる山岳霊場です。修行中の弘法大師のもとに雌雄の白鶴が舞い降り、小さな金の地蔵尊を守っていたことから、その地蔵を胎内に納めた地蔵菩薩像を刻んで本尊としたと伝えられ、寺名の由来になりました。「一に焼山、二にお鶴、三に太龍」と並び称される、阿波の三大難所の一つで、文政6年(1823)建立の三重塔が残ります。山あいの道を上った先にあるため、時間に余裕を持って出かけましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const KAKURIN_MEMO_AFTER =
  "延暦17年(798)、桓武天皇の勅願により弘法大師が開いたと伝わる山岳霊場です。修行中の弘法大師のもとに雌雄の白鶴が舞い降り、小さな金の地蔵尊を守っていたことから、その地蔵を胎内に納めた地蔵菩薩像を刻んで本尊としたと伝えられ、寺名の由来になりました。「一に焼山、二にお鶴、三に太龍」と並び称される、阿波の三大難所の一つとされ、文政10年(1827)ごろに建てられたとされる三重塔が残ります。山あいの道を上った先にあるため、時間に余裕を持って出かけましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const WASHINOSATO_MEMO_BEFORE =
  "太龍寺ロープウェイの麓の駅（鷲の里駅）のそばにある道の駅です。売店があり、ロープウェイに乗る前後に立ち寄れます。ここから太龍寺までは、ロープウェイで向かいましょう。";
const WASHINOSATO_MEMO_AFTER =
  "太龍寺ロープウェイの麓の駅（鷲の里駅）のそばにある道の駅です。売店があり、ロープウェイに乗る前後に立ち寄れます。ここから太龍寺までは、ロープウェイで向かいましょう。20分おきの運行で、鷲の里駅で、次の便まで約4分待ちます。運行時間は公式の案内で確かめましょう。";

const TAIRYU_MEMO_BEFORE =
  "延暦12年(793)、桓武天皇の勅願により開かれたと伝わる山岳霊場です。弘法大師が19歳のころ、本堂近くの「舎心ヶ嶽」という岩場で、記憶力を高める修行とされる「虚空蔵求聞持法」を100日にわたり行ったと、大師自身の著作にも記されています。壮大な伽藍から「西の高野」とも呼ばれます。麓の鷲の里駅からロープウェイで、全長2,775m・西日本最長級の空中散歩を楽しみながら境内へ向かいましょう。運行時間は公式の案内で確かめましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。見学を終えたら、帰路につきましょう。";
const TAIRYU_MEMO_AFTER =
  "延暦12年(793)、桓武天皇の勅願により開かれたと伝わる山岳霊場です。弘法大師が19歳のころ、本堂近くの「舎心ヶ嶽」という岩場で、記憶力を高める修行とされる「虚空蔵求聞持法」を100日にわたり行ったと、大師自身の著作にも記されています。壮大な伽藍から「西の高野」とも呼ばれます。麓の鷲の里駅から、全長2,775mのロープウェイに乗り、山頂駅から歩いて約3分で境内へ向かいましょう。運行時間は公式の案内で確かめましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。見学を終えたら、山頂駅まで歩いて約3分、ロープウェイで鷲の里駅まで戻りましょう(約11分)。最終便の時刻は、公式の案内で確かめましょう。鷲の里駅からは、車で徳島駅へ戻り(約52分)、車を返しましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { status: true, title: true } });
  if (it.status !== "pending") throw new Error(`status=${it.status}、pendingではありません`);
  console.log(`[OK] ${it.title} (status=${it.status})`);

  const memoChecks: [string, string, string][] = [
    [SHOSAN_ID, "焼山寺", SHOSAN_MEMO_BEFORE],
    [JORAKU_ID, "常楽寺", JORAKU_MEMO_BEFORE],
    [DAINICHI_ID, "大日寺", DAINICHI_MEMO_BEFORE],
    [KOKUBUN_ID, "国分寺", KOKUBUN_MEMO_BEFORE],
    [JUROBEI_ID, "阿波十郎兵衛屋敷", JUROBEI_MEMO_BEFORE],
    [KANNON_ID, "観音寺", KANNON_MEMO_BEFORE],
    [IDOJI_ID, "井戸寺", IDOJI_MEMO_BEFORE],
    [ONZAN_ID, "恩山寺", ONZAN_MEMO_BEFORE],
    [HINANOSATO_ID, "ひなの里かつうら", "勝浦町にある物産販売所です。地元でとれた野菜や果物、お遍路の道中にうれしい軽食が並びます。ここで昼食をとりましょう。"],
    [KAKURIN_ID, "鶴林寺", KAKURIN_MEMO_BEFORE],
    [WASHINOSATO_ID, "道の駅鷲の里", WASHINOSATO_MEMO_BEFORE],
    [TAIRYU_ID, "太龍寺", TAIRYU_MEMO_BEFORE],
  ];
  for (const [id, name, before] of memoChecks) {
    const s = await prisma.spot.findUniqueOrThrow({ where: { id }, select: { memo: true } });
    if (s.memo !== before) {
      console.log(`\n[ずれ] ${name} の今のmemo:\n${s.memo}`);
      throw new Error(`${name} のmemoが想定と違います。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前のmemoはすべて想定どおりです");

  const PREVIEW: { day: number; orderNo: number; name: string; time: string; stay: number; lat: number; lng: number; legs: string; memo: string }[] = [
    { day: 1, orderNo: 1, name: "焼山寺", time: "11:33", stay: 90, lat: 33.985057, lng: 134.310411, legs: "-", memo: SHOSAN_MEMO_AFTER },
    { day: 1, orderNo: 2, name: "神山町で昼食", time: "13:27", stay: 40, lat: 33.9738675, lng: 134.367497, legs: "car/24", memo: KAMIYAMA_LUNCH_MEMO },
    { day: 1, orderNo: 3, name: "大日寺", time: "14:32", stay: 35, lat: 34.038106, lng: 134.462585, legs: "car/25", memo: DAINICHI_MEMO_AFTER },
    { day: 1, orderNo: 4, name: "常楽寺", time: "15:18", stay: 30, lat: 34.050358, lng: 134.475952, legs: "car/11", memo: JORAKU_MEMO_AFTER },
    { day: 1, orderNo: 5, name: "国分寺", time: "15:56", stay: 40, lat: 34.055554, lng: 134.473855, legs: "car/8", memo: KOKUBUN_MEMO_AFTER },
    { day: 2, orderNo: 1, name: "観音寺", time: "08:30", stay: 30, lat: 34.068509, lng: 134.474241, legs: "-", memo: KANNON_MEMO_AFTER },
    { day: 2, orderNo: 2, name: "井戸寺", time: "09:10", stay: 35, lat: 34.085172, lng: 134.485499, legs: "car/10", memo: IDOJI_MEMO_AFTER },
    { day: 2, orderNo: 3, name: "恩山寺", time: "10:16", stay: 35, lat: 33.986098, lng: 134.577861, legs: "car/31", memo: ONZAN_MEMO_AFTER },
    { day: 2, orderNo: 4, name: "立江寺", time: "11:06", stay: 40, lat: 33.967815, lng: 134.605837, legs: "car/15", memo: "(変更なし)" },
    { day: 2, orderNo: 5, name: "勝浦町で昼食", time: "12:06", stay: 40, lat: 33.9325661, lng: 134.5227516, legs: "car/20", memo: HINANOSATO_LUNCH_MEMO },
    { day: 2, orderNo: 6, name: "鶴林寺", time: "13:02", stay: 75, lat: 33.914127, lng: 134.505258, legs: "car/16", memo: KAKURIN_MEMO_AFTER },
    { day: 2, orderNo: 7, name: "道の駅鷲の里", time: "14:41", stay: 15, lat: 33.863148, lng: 134.502151, legs: "car/24", memo: WASHINOSATO_MEMO_AFTER },
    { day: 2, orderNo: 8, name: "太龍寺", time: "15:14", stay: 56, lat: 33.882508, lng: 134.521789, legs: "other/15 + walk/3", memo: TAIRYU_MEMO_AFTER },
  ];
  console.log("\n[書き込み後の最終状態(確認モードの出力)]");
  for (const p of PREVIEW) {
    console.log(`\nDay${p.day} [${p.orderNo}] ${p.name}  着:${p.time}  滞在:${p.stay}分  点:(${p.lat}, ${p.lng})  区間:${p.legs}`);
    console.log(`  memo: ${p.memo}`);
  }
  console.log(`\n1日目 終わり: 16:36 / 2日目 終わり: 16:10(太龍寺を出る時刻。16:20の便、最終16:40まで30分の余裕。例外(最終便)、決まり65・122行目)`);

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  await prisma.$transaction(async (tx) => {
    // 1) 削除
    await tx.spot.delete({ where: { id: ODORI_ID } });
    await tx.spot.delete({ where: { id: HOSHINOIWAYA_ID } });
    await tx.spotTransitLeg.delete({ where: { id: KANNON_LEG_ID } });

    // 2) 仮のorderNoへ退避(一意制約の衝突を避けるため)
    await tx.spot.update({ where: { id: DAINICHI_ID }, data: { orderNo: 901 } });
    await tx.spot.update({ where: { id: JORAKU_ID }, data: { orderNo: 902 } });
    await tx.spot.update({ where: { id: KOKUBUN_ID }, data: { orderNo: 903 } });
    await tx.spot.update({ where: { id: JUROBEI_ID }, data: { orderNo: 904 } });
    await tx.spot.update({ where: { id: ONZAN_ID }, data: { orderNo: 905 } });
    await tx.spot.update({ where: { id: TATSUE_ID }, data: { orderNo: 906 } });
    await tx.spot.update({ where: { id: HINANOSATO_ID }, data: { orderNo: 907 } });
    await tx.spot.update({ where: { id: KAKURIN_ID }, data: { orderNo: 908 } });
    await tx.spot.update({ where: { id: WASHINOSATO_ID }, data: { orderNo: 909 } });
    await tx.spot.update({ where: { id: TAIRYU_ID }, data: { orderNo: 910 } });
    await tx.spot.update({ where: { id: KANNON_ID }, data: { dayId: DAY2_ID, orderNo: 911 } });
    await tx.spot.update({ where: { id: IDOJI_ID }, data: { dayId: DAY2_ID, orderNo: 912 } });

    // 3) 本登録(最終のorderNo・時刻・滞在・memo・点)
    // --- 1日目 ---
    await tx.spot.update({ where: { id: SHOSAN_ID }, data: { visitTime: utc(11, 33), memo: SHOSAN_MEMO_AFTER } });
    await tx.spot.update({
      where: { id: JUROBEI_ID },
      data: {
        orderNo: 2,
        name: "神山町で昼食",
        lat: 33.9738675,
        lng: 134.367497,
        visitTime: utc(13, 27),
        stayDurationMin: 40,
        memo: KAMIYAMA_LUNCH_MEMO,
      },
    });
    await tx.spotTransitLeg.update({ where: { id: "4d2b8fe0-e8d1-49b3-b393-18e7b0a1520b" }, data: { transitDurationMin: 24 } });
    await tx.spot.update({ where: { id: DAINICHI_ID }, data: { orderNo: 3, visitTime: utc(14, 32), memo: DAINICHI_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "ebae16d2-94e8-43b4-b173-c53f04b0e2ba" }, data: { transitDurationMin: 25 } });
    await tx.spot.update({ where: { id: JORAKU_ID }, data: { orderNo: 4, visitTime: utc(15, 18), memo: JORAKU_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "3001043a-8161-404e-93b5-4ff6b0f98ed4" }, data: { transitDurationMin: 11 } });
    await tx.spot.update({ where: { id: KOKUBUN_ID }, data: { orderNo: 5, visitTime: utc(15, 56), memo: KOKUBUN_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "085221c1-ed8b-448f-9c8a-2bf0abe6285d" }, data: { transitDurationMin: 8 } });

    // --- 2日目 ---
    await tx.spot.update({
      where: { id: KANNON_ID },
      data: { orderNo: 1, visitTime: utc(8, 30), memo: KANNON_MEMO_AFTER },
    });
    await tx.spot.update({ where: { id: IDOJI_ID }, data: { orderNo: 2, visitTime: utc(9, 10), memo: IDOJI_MEMO_AFTER } });
    // 観音寺→井戸寺のleg(car/10)はそのまま(並びが変わらないため)

    await tx.spot.update({ where: { id: ONZAN_ID }, data: { orderNo: 3, visitTime: utc(10, 16), memo: ONZAN_MEMO_AFTER } });
    await tx.spotTransitLeg.create({ data: { spotId: ONZAN_ID, orderNo: 1, transitMode: "car", transitDurationMin: 31 } });

    await tx.spot.update({ where: { id: TATSUE_ID }, data: { orderNo: 4, visitTime: utc(11, 6) } });
    await tx.spotTransitLeg.update({ where: { id: "85a5fcf2-709e-41b9-9996-551657aebe8a" }, data: { transitDurationMin: 15 } });

    await tx.spot.update({
      where: { id: HINANOSATO_ID },
      data: {
        orderNo: 5,
        name: "勝浦町で昼食",
        lat: 33.9325661,
        lng: 134.5227516,
        visitTime: utc(12, 6),
        stayDurationMin: 40,
        memo: HINANOSATO_LUNCH_MEMO,
      },
    });
    await tx.spotTransitLeg.update({ where: { id: "52dfe674-8c36-4758-8740-5b8d607e21af" }, data: { transitDurationMin: 20 } });

    await tx.spot.update({ where: { id: KAKURIN_ID }, data: { orderNo: 6, visitTime: utc(13, 2), memo: KAKURIN_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "72d56205-8ab2-448f-af67-4d65db005341" }, data: { transitDurationMin: 16 } });

    await tx.spot.update({
      where: { id: WASHINOSATO_ID },
      data: { orderNo: 7, visitTime: utc(14, 41), stayDurationMin: 15, memo: WASHINOSATO_MEMO_AFTER },
    });
    await tx.spotTransitLeg.update({ where: { id: "dd75838e-7656-4ccb-b902-85c217d8d61e" }, data: { transitDurationMin: 24 } });

    await tx.spot.update({
      where: { id: TAIRYU_ID },
      data: { orderNo: 8, visitTime: utc(15, 14), stayDurationMin: 56, memo: TAIRYU_MEMO_AFTER },
    });
    await tx.spotTransitLeg.update({ where: { id: TAIRYU_LEG_ID }, data: { transitDurationMin: 15, transitLine: null } });
    await tx.spotTransitLeg.create({ data: { spotId: TAIRYU_ID, orderNo: 2, transitMode: "walk", transitDurationMin: 3 } });
  });

  console.log("\n書き込みました。");
}

main().finally(() => prisma.$disconnect());
