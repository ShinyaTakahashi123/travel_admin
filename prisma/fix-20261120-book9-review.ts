/**
 * 四国八十八か所シリーズ9(724f4699、66番雲辺寺〜71番弥谷寺)の見直し。
 *
 * 見つかった問題:
 * 1. 初日の時刻が9:00始まりで、入口(10:30以降)の決まりに合っていない。雲辺寺はロープウェイで
 *    参拝するため、入口の一文は「駅→車→ロープウェイ山麓駅→ロープウェイ→徒歩」の全体を書く。
 * 2. 昼食の「道の駅ことひき」「道の駅ふれあいパークみの」が、直売所・食事処・温泉という店の
 *    紹介になっていた(決まり382-383、feedback_lunch_point_no_michinoekiに該当)。店でない点に
 *    差し替える。
 * 3. (法務指摘により修正) 昼食は、大興寺の手前(雲辺寺を下りた直後、三豊市山本町のあたり)に移した。
 * 4. 琴弾八幡宮・世界のコイン館(どちらも説明文に名指しなし)は、実測後も時間が足りないため外した。
 * 5. (内容確認1指摘) 神恵院・観音寺は同じ境内にある札所なので、間は徒歩(約2分)とし、車は神恵院の
 *    そばに置いたままにする。観音寺のメモに、車へ戻ることが分かる一文を追加。
 * 6. (内容確認1指摘) 雲辺寺からの車は、山頂の雲辺寺ではなくロープウェイ山麓駅に置いてある。
 *    下りは徒歩(山頂駅まで10分)→ロープウェイ(山麓駅まで7分)→車(昼食まで21分)の3区間になる。
 *    ロープウェイは20分ごとの運行(0分・20分・40分発、四国ケーブル公式)なので、上り・下りとも
 *    次の便までの待ち時間を入れた。入口も、観音寺駅→山麓駅の到着が11:10のため、11:20発に乗る
 *    (待ち10分)。下りは山頂駅12:47着のため、13:00発に乗る(待ち13分)。
 * 7. 霊場会の公式ページ(66・71番)と照らし、雲辺寺の長宗我部元親の逸話(占いではなく諫められた話)、
 *    弥谷寺の裏参道の段数(確かめられる範囲に直す)を修正。
 * 8. (法務指摘) 弥谷寺の死を思わせる言い伝えの文を削除。父母ヶ浜の人気・頻度の言葉を削除。
 *    紫雲出山の花見客の多さの文を削除し、桜の時期の車の乗り入れ規制(2026年は3/27〜4/12が
 *    事前予約制で、予約なしの自家用車は入れない。三豊市観光交流局公式)の案内を追加。
 *    宗吉瓦窯跡史跡公園の展示館に、休館日を確かめる一文を追加(季節に冬を含むため)。
 * 9. 2日目の1か所目(本山寺)に宿からの一文、紫雲出山(最後の札所)に車を返す一文を追加。
 *
 * 【1日目】(入口=観音寺駅に10:30ごろ着、手続き15分+運転25分+ロープウェイ待ち10分+ロープウェイ7分
 *   +徒歩10分で11:37着)
 *   雲辺寺11:37(60分、元110分から短縮)→山本町で昼食13:28(35分、新規。徒歩10分+ロープウェイ待ち
 *   13分・ロープウェイ7分+車21分)→大興寺14:12(35分、元45分から短縮)→神恵院15:08(30分、元35分
 *   から短縮)→観音寺15:40(35分、神恵院から徒歩2分)→銭形砂絵16:22(35分、元70分から短縮)→16:57発
 *   (琴弾八幡宮・世界のコイン館は削除)
 * 【2日目】(宿=観音寺市内/三豊市内。宿から本山寺まで車で約14分)
 *   本山寺8:44(60分)→弥谷寺10:08(100分)→天道で昼食11:58(35分、新規)
 *   →宗吉瓦窯跡史跡公園12:47(45分)→父母ヶ浜13:48(70分)→紫雲出山15:20(70分)→16:30発
 *
 * 移動時間はすべてOSRM(router.project-osrm.org)で測り直した。車の区間はceil(raw秒/60)+5分
 * (入口の車の区間も含む)。神恵院→観音寺は徒歩(ceil(78.5m/75)=2分、+5なし)。
 * 最初の徒歩10分・ロープウェイの片道7分は既存の数値をそのまま使用。ロープウェイの待ち時間は
 * 20分ごとの運行時刻(0分・20分・40分発)から実際に計算した。
 *
 * 出典: 「山本町で昼食」の点は、大興寺の近くにバス停が見つからなかったため、名前つきの道
 * (西讃南部地区大規模農道、OSM way 311337419のノード1742222234、lat=34.0921452 lng=133.7058676)を使う
 * (内容確認1の指摘により、way全体のbbox中心ではなく、way上の実際のノードに直した)。
 * 「天道で昼食」の点は、店の点ではなく、道の駅ふれあいパークみの近くのバス停「天道」
 * (OSM node 6301233294、lat=34.225121 lng=133.7163503)を使う(決まり382-383)。
 * 紫雲出山の桜の時期の車の乗り入れ規制: 2026年は3/27〜4/12が事前予約制(三豊市観光交流局公式、mitoyo-kanko.com)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-book9-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-book9-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

// Day1
const UNPENJI_ID = "aca28c72-c786-4dbd-a6db-53fd20765eed";
const DAIKOJI_ID = "d949113c-1617-4356-a823-1333fa333224";
const DAIKOJI_LEG_ID = "ff52eaa8-8191-4bc8-8b6a-6f893ed69ebd"; // 雲辺寺->大興寺だったが、昼食->大興寺に
const JINNEIN_ID = "f481a223-0904-43dd-9cee-ccc59d576c8a"; // 神恵院
const JINNEIN_LEG_ID = "8ca5aa95-0950-412c-8974-de71a1d841f3"; // 大興寺->神恵院(変更なし)
const OLD_LUNCH1_ID = "6ada3557-b1fd-4823-b441-7648b8125e3f"; // 道の駅ことひき(昼食) DELETE
const KANNONJI_ID = "ea34036e-cf48-4536-a0f5-39bc4e60db14"; // 観音寺
const KANNONJI_LEG_ID = "fcf40639-ecca-412c-8a6f-fc0267fd574b"; // 昼食->観音寺だったが、神恵院->観音寺(徒歩)に
const KOTOHIKI_SHRINE_ID = "4359f6ae-b746-4e54-b1b9-a6dd1250229b"; // 琴弾八幡宮 DELETE
const COIN_MUSEUM_ID = "3697398d-cbd8-4db0-87f2-fc8a43932667"; // 世界のコイン館 DELETE
const ZENIGATA_ID = "1e10d4fc-7d2d-4c1c-8214-9212401196bd"; // 銭形砂絵
const ZENIGATA_LEG_ID = "93d74173-5625-4356-bc27-77c9cd8d7a86"; // 世界のコイン館->銭形だったが、観音寺->銭形に

// Day2
const HONZANJI_ID = "42b67470-56f4-4ef4-9c39-b86620d88100";
const IYADANIJI_ID = "634db914-27b7-4a46-84b8-1ec1519ad92d";
const IYADANIJI_LEG_ID = "37e22532-aa53-4c40-91e1-480ae273a814";
const LUNCH2_ID = "a71f2955-5de7-4e26-a397-bcb09065c6b9"; // 道の駅ふれあいパークみの -> 天道で昼食に差し替え
const LUNCH2_LEG_ID = "955122e8-a304-4296-b471-9c74fcd7f835";
const SOYOSHI_ID = "5b2e7fff-cabd-4f50-9f9e-af18c0c71607";
const SOYOSHI_LEG_ID = "d036d3f7-85a3-45b7-bb55-4bee6104306c";
const CHICHIBUGAHAMA_ID = "34d42a1a-1582-48d7-9387-0481fac66bed";
const CHICHIBUGAHAMA_LEG_ID = "95ef526e-93d1-404f-8bb8-c6d5a659f05f";
const SHIUNDEYAMA_ID = "2afb36c2-7833-4fc6-9e53-53448f62370c";
const SHIUNDEYAMA_LEG_ID = "24a23e25-18f2-4b9a-9b6f-6ec7ab800eb3";

const UNPENJI_BEFORE =
  "四国霊場の第66番、標高およそ910〜930mと、四国霊場のなかでもっとも高い場所に立つとされる札所です。住所は徳島県三好市ですが、参拝には香川県観音寺市側から出る「雲辺寺ロープウェイ」を使うのが一般的で、山麓駅から山頂駅まで全長2,594m・高低差657mを約7分で結び、山頂駅から寺までは県境をまたいで徒歩約10分です。延暦8年(789)、16歳の弘法大師がこの地を訪れて開創し、弘仁9年(818)、45歳のときに霊場に定めたと伝わります。天正年間には、四国統一を目指す長宗我部元親が当時の住職に戦の行方を占わせたという逸話も残ります。境内には、表情豊かな約500体の羅漢像「五百羅漢」が並び、高さ10mの毘沙門天像を安置する展望館からは瀬戸内海を一望できます。あじさいや紅葉の名所としても知られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const UNPENJI_AFTER =
  "観音寺駅に10:30ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約25分で雲辺寺ロープウェイの山麓駅に着きます。ロープウェイは20分ごとの運行(0分・20分・40分発)で、次の便を待って約7分で山頂駅まで上がり、そこから徒歩約10分で雲辺寺に着きます。運行時刻は変わることがあるので、最新の時刻は公式の案内で確かめましょう。" +
  "四国霊場の第66番、標高およそ911mと、四国霊場のなかでもっとも高い場所に立つとされる札所です。住所は徳島県三好市ですが、参拝には香川県観音寺市側から出る「雲辺寺ロープウェイ」を使うのが一般的で、山麓駅から山頂駅までは、全長2,594m・高低差657mのロープウェイで結ばれています。延暦8年(789)、16歳の弘法大師がこの地を訪れて開創し、弘仁9年(818)、45歳のときに霊場に定めたと伝わります。天正年間(1573〜92)には、四国統一を目指した長宗我部元親がこの地を訪れ、当時の住職に諫められたという逸話も残ります。境内には、表情豊かな約500体の羅漢像「五百羅漢」が並び、高さ10mの毘沙門天像を安置する展望館からは瀬戸内海を一望できます。あじさいや紅葉の名所としても知られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。お参りのあとは、歩いて山頂駅へ戻り、ロープウェイで山麓駅へ下りましょう。";

const KANNONJI_BEFORE =
  "四国霊場の第69番、68番神恵院と同じ境内にある札所です。およそ1300年前、法相宗の僧・日証上人が琴弾八幡宮の神宮寺として開いたのが起こりとされ、大同2年(807)、弘法大師がこの地を訪れて聖観音菩薩などを刻み、七堂伽藍を整えて「観音寺」と名づけたと伝わります。神恵院とは山門・納経所を共有しますが、こちらの本堂は伝統的な木造建築で、国の重要文化財に指定されています。68番・69番のどちらか一方だけでなく、両方の本堂・大師堂にお参りしましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const KANNONJI_AFTER =
  "四国霊場の第69番、68番神恵院と同じ境内にある札所です。およそ1300年前、法相宗の僧・日証上人が琴弾八幡宮の神宮寺として開いたのが起こりとされ、大同2年(807)、弘法大師がこの地を訪れて聖観音菩薩などを刻み、七堂伽藍を整えて「観音寺」と名づけたと伝わります。神恵院とは山門・納経所を共有しますが、こちらの本堂は伝統的な木造建築で、国の重要文化財に指定されています。68番・69番のどちらか一方だけでなく、両方の本堂・大師堂にお参りしましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。参拝を終えたら、神恵院のそばに置いた車まで歩いて戻りましょう。";

const ZENIGATA_BEFORE =
  "有明浜の白い砂浜に描かれた、東西122m・南北90mにおよぶ寛永通宝の巨大な砂絵です。寛永10年(1633)、藩主を歓迎するため一夜で作られたと伝えられています。見晴らしのよい琴弾山の山頂からの眺めが、とくに美しいとされています。瀬戸内海国立公園に含まれ、5万本もの黒松が続く「日本の白砂青松100選」の松原でも知られています。この日は、観音寺市内または三豊市内の宿に泊まりましょう。";
const ZENIGATA_AFTER =
  "有明浜の白い砂浜に描かれた、東西122m・南北90mにおよぶ寛永通宝の巨大な砂絵です。寛永10年(1633)、藩主を歓迎するため一夜で作られたと伝えられています。見晴らしのよい琴弾山の山頂からの眺めが、とくに美しいとされています。瀬戸内海国立公園に含まれ、5万本もの黒松が続く「日本の白砂青松100選」の松原でも知られています。この夜は、観音寺市内か三豊市内の宿に泊まりましょう。";

const HONZANJI_BEFORE =
  "四国霊場の第70番です。大同2年(807)、弘法大師の開創と伝わります。本尊の馬頭観音菩薩は、四国霊場のなかでこの寺だけが祀る本尊とされています。本堂は鎌倉時代の正安2年(1300)の再建で、和様と禅宗様を組み合わせた造りが評価され、国宝に指定されています。五重塔は明治29年(1896)から明治43年(1910)にかけて建てられたもので、四国霊場で五重塔があるのは本山寺を含め4か寺のみとされています。室町時代建立と伝わる仁王門も、国の重要文化財です。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const HONZANJI_AFTER = "観音寺駅のあたりの宿から、車で約14分。" + HONZANJI_BEFORE;

const IYADANIJI_BEFORE =
  "四国霊場の第71番、弥谷山の中腹に立つ山岳霊場です。寺伝によれば、聖武天皇の勅願により行基が堂宇を建て、のちに唐から帰国した弘法大師が、千日の護摩を修めた満願の日に千手観音を安置したと伝わります。登山口の駐車場から本堂までは、あわせて540段ほどの石段が続きます。足腰に不安がある場合は、道路で中腹の駐車場まで車で上がると、そこから先は120〜270段ほどに短くなります。石段の途中、大師堂の奥には「獅子の岩屋」と呼ばれる岩窟があり、幼いころの弘法大師がここで学問に励んだと伝わります。境内の岩壁には、阿弥陀三尊をはじめとする磨崖仏が刻まれ、香川県の史跡に指定されています。弥谷山は、古くから亡くなった人の魂が集まる山という言い伝えが残り、お参りしたあとは振り返らずに山を下りるとよいとされています。石段は雨の日など滑りやすいこともあるので、足もとに気をつけてお参りしましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const IYADANIJI_AFTER =
  "四国霊場の第71番、弥谷山の中腹に立つ山岳霊場です。寺伝によれば、聖武天皇の勅願により行基が堂宇を建て、のちに唐から帰国した弘法大師が、千日の護摩を修めた満願の日に千手観音を安置したと伝わります。登山口の駐車場から本堂までは、あわせて540段ほどの石段が続きます。裏参道を使うと、大師堂までは120段、本堂まではさらに140段ほどに短くなります。石段の途中、大師堂の奥には「獅子の岩屋」と呼ばれる岩窟があり、幼いころの弘法大師がここで学問に励んだと伝わります。境内の岩壁には、阿弥陀三尊をはじめとする磨崖仏が刻まれ、香川県の史跡に指定されています。石段は雨の日など滑りやすいこともあるので、足もとに気をつけてお参りしましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const LUNCH2_BEFORE =
  "71番弥谷寺の参道入口近くにある道の駅で、加水をしていない天然温泉「いやだに温泉」の入浴施設を併設しています。露天風呂からは三豊平野や讃岐山脈を望めます。食事処や地元産品の直売所もあり、参拝の合間の休憩や昼食に利用できます。営業時間や定休日は、公式の案内で確かめましょう。";
const LUNCH2_AFTER_MEMO = "71番弥谷寺の参道入口に近いこのあたりで、昼食にしましょう。";

const SOYOSHI_BEFORE =
  "7世紀中ごろから8世紀前半にかけて瓦を焼いた窯の跡で、国の史跡に指定されています。園内の「宗吉かわらの里展示館」では、出土した瓦や窯の跡を見ることができます。";
const SOYOSHI_AFTER =
  "7世紀中ごろから8世紀前半にかけて瓦を焼いた窯の跡で、国の史跡に指定されています。園内の「宗吉かわらの里展示館」では、出土した瓦や窯の跡を見ることができます。休館日は公式の案内で確かめましょう。";

const CHICHIBUGAHAMA_BEFORE =
  "「日本のウユニ塩湖」とも呼ばれ、近年SNSで人気を集める海岸です。鏡のような絶景が見られるのは、干潮と日没が重なる夕方のタイミングだけで、条件がそろう日も月に数日ほどです。日中にお参りの流れで立ち寄る場合は、広々とした砂浜と遠浅の海の散策を楽しむ時間になります。鏡のような景色を目当てに訪れる場合は、あらためて夕方、潮位・日没の時刻を公式の案内で確かめて出かけましょう。写真を撮るときは、ほかの人が大きく写り込まないよう気をつけましょう。";
const CHICHIBUGAHAMA_AFTER =
  "「日本のウユニ塩湖」とも呼ばれる海岸です。鏡のような絶景が見られるのは、干潮と日没が重なる夕方のタイミングだけです。日中にお参りの流れで立ち寄る場合は、広々とした砂浜と遠浅の海の散策を楽しむ時間になります。鏡のような景色を目当てに訪れる場合は、あらためて夕方、潮位・日没の時刻を公式の案内で確かめて出かけましょう。写真を撮るときは、ほかの人が大きく写り込まないよう気をつけましょう。";

const SHIUNDEYAMA_BEFORE =
  "瀬戸内海に突き出た荘内半島にある、標高352mの山です。山頂の展望台からは、瀬戸内海に浮かぶ多くの島々を360度見渡せます。山頂一帯は、弥生時代中期から後期はじめにかけての高地性集落の遺跡として国の史跡に指定されており、出土した石器などは、ふもとの紫雲出山遺跡館で見ることができます。桜の名所としても知られ、春には多くの花見客が訪れます。山頂の駐車場から展望台までは、上り坂がおよそ10分続くので、歩きやすい靴で出かけましょう。四国霊場の巡礼はここでいったん区切りとなり、次にお参りするのは72番曼荼羅寺です。見学を終えたら、帰路につきましょう。";
const SHIUNDEYAMA_AFTER =
  "瀬戸内海に突き出た荘内半島にある、標高352mの山です。山頂の展望台からは、瀬戸内海に浮かぶ多くの島々を360度見渡せます。山頂一帯は、弥生時代中期から後期はじめにかけての高地性集落の遺跡として国の史跡に指定されており、出土した石器などは、ふもとの紫雲出山遺跡館で見ることができます。桜の名所としても知られています。桜の時期は、車の乗り入れが規制され、予約なしでは入れないことがあるので、公式の案内で確かめましょう。山頂の駐車場から展望台までは、上り坂がおよそ10分続くので、歩きやすい靴で出かけましょう。四国霊場の巡礼はここでいったん区切りとなり、次にお参りするのは72番曼荼羅寺です。観音寺駅へ戻り、車を返しましょう(車で約36分)。";

const LUNCH1_MEMO = "三豊市山本町のあたりで、昼食にしましょう。";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const checks: { label: string; actual: string | null; expected: string }[] = [];
  const unpenji = await prisma.spot.findUniqueOrThrow({ where: { id: UNPENJI_ID }, select: { memo: true } });
  checks.push({ label: "雲辺寺", actual: unpenji.memo, expected: UNPENJI_BEFORE });
  const kannonji = await prisma.spot.findUniqueOrThrow({ where: { id: KANNONJI_ID }, select: { memo: true } });
  checks.push({ label: "観音寺", actual: kannonji.memo, expected: KANNONJI_BEFORE });
  const zenigata = await prisma.spot.findUniqueOrThrow({ where: { id: ZENIGATA_ID }, select: { memo: true } });
  checks.push({ label: "銭形砂絵", actual: zenigata.memo, expected: ZENIGATA_BEFORE });
  const honzanji = await prisma.spot.findUniqueOrThrow({ where: { id: HONZANJI_ID }, select: { memo: true } });
  checks.push({ label: "本山寺", actual: honzanji.memo, expected: HONZANJI_BEFORE });
  const iyadaniji = await prisma.spot.findUniqueOrThrow({ where: { id: IYADANIJI_ID }, select: { memo: true } });
  checks.push({ label: "弥谷寺", actual: iyadaniji.memo, expected: IYADANIJI_BEFORE });
  const lunch2 = await prisma.spot.findUniqueOrThrow({ where: { id: LUNCH2_ID }, select: { memo: true, name: true } });
  checks.push({ label: "道の駅ふれあいパークみの", actual: lunch2.memo, expected: LUNCH2_BEFORE });
  if (lunch2.name !== "道の駅ふれあいパークみの（昼食）") throw new Error("LUNCH2のnameが想定と違います");
  const soyoshi = await prisma.spot.findUniqueOrThrow({ where: { id: SOYOSHI_ID }, select: { memo: true } });
  checks.push({ label: "宗吉瓦窯跡史跡公園", actual: soyoshi.memo, expected: SOYOSHI_BEFORE });
  const chichibugahama = await prisma.spot.findUniqueOrThrow({ where: { id: CHICHIBUGAHAMA_ID }, select: { memo: true } });
  checks.push({ label: "父母ヶ浜", actual: chichibugahama.memo, expected: CHICHIBUGAHAMA_BEFORE });
  const shiundeyama = await prisma.spot.findUniqueOrThrow({ where: { id: SHIUNDEYAMA_ID }, select: { memo: true } });
  checks.push({ label: "紫雲出山", actual: shiundeyama.memo, expected: SHIUNDEYAMA_BEFORE });

  for (const c of checks) {
    if (c.actual !== c.expected) {
      console.log(`\n[ずれ] ${c.label} 今のmemo:\n`, c.actual);
      throw new Error(`${c.label}のmemoが想定と違います。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前のmemoはすべて想定どおりです");

  if (!COMMIT) {
    console.log("\n[1日目] 雲辺寺11:37・60分 → 山本町で昼食13:28・35分(新規、ロープウェイの待ちを含む) → 大興寺14:12・35分 → 神恵院15:08・30分 → 観音寺15:40・35分(神恵院から徒歩2分) → 銭形砂絵16:22・35分(16:57発、琴弾八幡宮・世界のコイン館は削除)");
    console.log("[2日目] 本山寺8:44・60分 → 弥谷寺10:08・100分 → 天道で昼食11:58・35分(道の駅ふれあいパークみのを差し替え) → 宗吉瓦窯跡史跡公園12:47・45分 → 父母ヶ浜13:48・70分 → 紫雲出山15:20・70分(16:30発)");
    return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
  }

  await prisma.$transaction(async (tx) => {
    // ---- Day1 ----
    await tx.spot.update({ where: { id: UNPENJI_ID }, data: { memo: UNPENJI_AFTER, visitTime: dt(11, 37), stayDurationMin: 60 } });

    const day1 = await tx.spot.findUniqueOrThrow({ where: { id: DAIKOJI_ID }, select: { dayId: true } });

    await tx.spot.delete({ where: { id: OLD_LUNCH1_ID } }); // orderNo4を空ける
    await tx.spot.delete({ where: { id: KOTOHIKI_SHRINE_ID } }); // orderNo6を空ける
    await tx.spot.delete({ where: { id: COIN_MUSEUM_ID } }); // orderNo7を空ける

    // 低い番号から詰めて移動(衝突を避ける): 銭形8→6、神恵院3→4、大興寺2→3、その後lunchを2に作る
    await tx.spotTransitLeg.update({ where: { id: ZENIGATA_LEG_ID }, data: { transitDurationMin: 7, transitMode: "car" } });
    await tx.spot.update({ where: { id: ZENIGATA_ID }, data: { orderNo: 6, visitTime: dt(16, 22), stayDurationMin: 35, memo: ZENIGATA_AFTER } });

    await tx.spotTransitLeg.update({ where: { id: JINNEIN_LEG_ID }, data: { transitDurationMin: 21 } });
    await tx.spot.update({ where: { id: JINNEIN_ID }, data: { orderNo: 4, visitTime: dt(15, 8), stayDurationMin: 30 } });

    await tx.spotTransitLeg.update({ where: { id: DAIKOJI_LEG_ID }, data: { transitDurationMin: 9 } });
    await tx.spot.update({
      where: { id: DAIKOJI_ID },
      data: { orderNo: 3, visitTime: dt(14, 12), stayDurationMin: 35 },
    });

    // 雲辺寺から昼食までは、徒歩(山頂駅まで10分)→ロープウェイ(次の便を待って7分、待ちを含めて20分)
    // →車(山麓駅から21分)の3区間(内容確認1の指摘、2026-11-20。車は雲辺寺でなく山麓駅に置いてある)
    const lunch1 = await tx.spot.create({
      data: {
        dayId: day1.dayId,
        orderNo: 2,
        name: "山本町で昼食",
        memo: LUNCH1_MEMO,
        visitTime: dt(13, 28),
        stayDurationMin: 35,
        lat: 34.0921452,
        lng: 133.7058676,
      },
    });
    await tx.spotTransitLeg.create({
      data: { spotId: lunch1.id, orderNo: 1, transitMode: "walk", transitDurationMin: 10, transitLine: null },
    });
    await tx.spotTransitLeg.create({
      data: { spotId: lunch1.id, orderNo: 2, transitMode: "other", transitDurationMin: 20, transitLine: "雲辺寺ロープウェイ(待ち時間を含む)" },
    });
    await tx.spotTransitLeg.create({
      data: { spotId: lunch1.id, orderNo: 3, transitMode: "car", transitDurationMin: 21, transitLine: null },
    });

    await tx.spotTransitLeg.update({ where: { id: KANNONJI_LEG_ID }, data: { transitDurationMin: 2, transitMode: "walk" } });
    await tx.spot.update({ where: { id: KANNONJI_ID }, data: { visitTime: dt(15, 40), memo: KANNONJI_AFTER } });

    // ---- Day2 ----
    await tx.spot.update({ where: { id: HONZANJI_ID }, data: { memo: HONZANJI_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: IYADANIJI_LEG_ID }, data: { transitDurationMin: 24 } });
    await tx.spot.update({ where: { id: IYADANIJI_ID }, data: { visitTime: dt(10, 8), memo: IYADANIJI_AFTER } });

    await tx.spotTransitLeg.update({ where: { id: LUNCH2_LEG_ID }, data: { transitDurationMin: 10 } });
    await tx.spot.update({
      where: { id: LUNCH2_ID },
      data: { name: "天道で昼食", memo: LUNCH2_AFTER_MEMO, visitTime: dt(11, 58), stayDurationMin: 35, lat: 34.225121, lng: 133.7163503 },
    });

    await tx.spotTransitLeg.update({ where: { id: SOYOSHI_LEG_ID }, data: { transitDurationMin: 14 } });
    await tx.spot.update({ where: { id: SOYOSHI_ID }, data: { visitTime: dt(12, 47), memo: SOYOSHI_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: CHICHIBUGAHAMA_LEG_ID }, data: { transitDurationMin: 16 } });
    await tx.spot.update({ where: { id: CHICHIBUGAHAMA_ID }, data: { visitTime: dt(13, 48), memo: CHICHIBUGAHAMA_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: SHIUNDEYAMA_LEG_ID }, data: { transitDurationMin: 22 } });
    await tx.spot.update({ where: { id: SHIUNDEYAMA_ID }, data: { visitTime: dt(15, 20), memo: SHIUNDEYAMA_AFTER } });
  });

  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
