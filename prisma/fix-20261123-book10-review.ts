/**
 * 四国八十八か所シリーズ10(af26590b、讃岐・72番曼荼羅寺〜83番一宮寺、2泊3日)の見直し
 * (docs/specs/20261120-shikoku88-review.md)。10/29仕様の決まり(初日10:45〜11:45開始、
 * 2泊以上の最終日14:30〜15:00終わり)に合わせて組み直す。内容確認2・法務2のOK(2026-11-23)。
 *
 * 主な変更:
 * - 入口を高松駅にし、初日の1か所目に入口の一文を追加
 * - 初日: 72〜76番+昼食の6か所に。海の科学館・金丸座・高燈籠は2日目へ移す(昼食の時刻が
 *   合わなくなるため)
 * - 2日目: 金刀比羅宮クラスター(金丸座・高燈籠)を午前に、四国水族館は外し、琴平駅あたりの
 *   昼食に差しかえ
 * - 3日目(2泊以上の最終日): 高松城を外し、栗林公園を「昼食」と「本体の散策」の2か所に分ける
 * - 車の移動はすべてOSRM実測のceil(秒/60)+5分で測り直し。歩きはceil(距離/75)
 * - 88shikokuhenro.jpで12か所の事実を確かめ直し、未確認の主張(74番の毘沙門天の化身・
 *   うさぎ寺、75番の屈指の高さ・樹齢1000年の楠、76番の比較文、78番弘法大師像の年号など)を
 *   削除・修正。73番は自殺を思わせる描写を避ける書き方に変更
 * - 全スポットに祈りの一文・2日目以降の1か所目には宿からの行き方を追加
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261123-book10-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261123-book10-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID = "af26590b-d3d7-40c3-af65-89a919040c00";
const DAY1_ID = "6cfd41f8-a3f4-4005-8c13-d66910468779";
const DAY2_ID = "c143b112-6302-4087-9550-4119f779eece";
const DAY3_ID = "25c7958a-15cf-4284-8b54-80e45b72ad3c";

// 削除するスポット(非お寺・時間が合わないため外す。内容確認2・法務2 2026-11-23 OK)
const DELETE_SPOT_IDS = [
  "ecc727b4-c3f9-453c-b0d3-c785afc6d025", // 海の科学館(Day1)
  "7ae0195f-575e-4460-9dbc-f6ad9b590af9", // 四国水族館(昼食)(Day2)
  "2ff0c768-98a7-4e09-b917-a80567356f42", // 高松城(玉藻公園)(Day3)
];

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { status: true, title: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);
  if (it.status !== "pending") throw new Error(`想定外のstatus(${it.status})のため止めます`);

  // 直す前のスポットが、想定どおりの場所にあるかを確かめる
  const expectedBefore: Record<string, { dayId: string; orderNo: number }> = {
    "5e6b1ceb-388b-41c8-85f4-36ff67e0383c": { dayId: DAY1_ID, orderNo: 1 }, // 曼荼羅寺
    "0db7c34a-16af-416c-83e2-78c03f803f43": { dayId: DAY1_ID, orderNo: 2 }, // 出釈迦寺
    "b880815d-ee0c-47d4-a5aa-6ce80b988f16": { dayId: DAY1_ID, orderNo: 3 }, // 甲山寺
    "98b298c5-ff8d-491f-abce-d0a960bed3b5": { dayId: DAY1_ID, orderNo: 4 }, // 善通寺
    "ff486282-56e9-4f5f-aee5-36b861e53711": { dayId: DAY1_ID, orderNo: 5 }, // 昼食(境内食事処)
    "a8aec491-4fb9-4a0e-847b-d7802323e4cc": { dayId: DAY1_ID, orderNo: 6 }, // 金倉寺
    "ecc727b4-c3f9-453c-b0d3-c785afc6d025": { dayId: DAY1_ID, orderNo: 7 }, // 海の科学館
    "1ac91d72-c677-414b-bb82-50a34ce80972": { dayId: DAY1_ID, orderNo: 8 }, // 金丸座
    "834b6e1a-c9bc-408c-b058-91c4b338a7d1": { dayId: DAY1_ID, orderNo: 9 }, // 高燈籠
    "9f509eff-92cd-4fe5-90a6-b33a3f471631": { dayId: DAY2_ID, orderNo: 1 }, // 金刀比羅宮
    "ddaccd57-150e-4aba-988c-daa155bcce40": { dayId: DAY2_ID, orderNo: 2 }, // 道隆寺
    "d61032c9-72f9-443f-9885-27283a4b71ee": { dayId: DAY2_ID, orderNo: 3 }, // 丸亀城
    "7ae0195f-575e-4460-9dbc-f6ad9b590af9": { dayId: DAY2_ID, orderNo: 4 }, // 四国水族館
    "bd79f4ad-9d1f-4573-a27d-db741bead86b": { dayId: DAY2_ID, orderNo: 5 }, // 郷照寺
    "e79a06d6-edf6-4c9e-a1e7-5fac6f373747": { dayId: DAY2_ID, orderNo: 6 }, // 天皇寺
    "323f74c3-0d41-4366-ae49-28737945d6c8": { dayId: DAY3_ID, orderNo: 1 }, // 国分寺
    "f539c757-d00b-4f3a-9e25-5deae2bef336": { dayId: DAY3_ID, orderNo: 2 }, // 白峯寺
    "826f9300-42ff-4001-b11e-175e57f17367": { dayId: DAY3_ID, orderNo: 3 }, // 根香寺
    "d22f77db-d822-445e-a0e4-e73e4b1e2f9c": { dayId: DAY3_ID, orderNo: 4 }, // 一宮寺
    "4ed15d1d-0658-488e-bb67-4541cf8d0873": { dayId: DAY3_ID, orderNo: 5 }, // 栗林公園(昼食)
    "2ff0c768-98a7-4e09-b917-a80567356f42": { dayId: DAY3_ID, orderNo: 6 }, // 高松城
  };
  const currentSpots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, dayId: true, orderNo: true, name: true },
  });
  if (currentSpots.length !== Object.keys(expectedBefore).length) {
    throw new Error(`スポットの数が想定と違います(今${currentSpots.length}件、想定${Object.keys(expectedBefore).length}件)。書き込みを止めます`);
  }
  for (const s of currentSpots) {
    const exp = expectedBefore[s.id];
    if (s.dayId !== exp.dayId || s.orderNo !== exp.orderNo) {
      throw new Error(`${s.name}(${s.id})の今の場所(dayId=${s.dayId}, orderNo=${s.orderNo})が想定(dayId=${exp.dayId}, orderNo=${exp.orderNo})と違います。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の21スポットの場所はすべて想定どおりです");

  // ===== 新しいメモ(全文) =====
  const PRAYER = "今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。";

  const MANDARAJI = `縁起によると、推古4年(596年)ごろ、讃岐の領主・佐伯家の氏寺として創建されたと伝えられています。当初は「世坂寺」と呼ばれていましたが、唐から帰国した空海が持ち帰った金剛界・胎蔵界の曼荼羅をこの寺に安置し、「曼荼羅寺」と名を改めたと伝わります。母・玉依御前の仏果菩提を祈るためだったともいわれています。かつて境内には、弘法大師がお手植えしたと伝わる「不老松」がありましたが、松食い虫の被害で、平成14年(2002年)に伐採されました。西行がこの寺に通い、本堂の前の平らな石の上で昼寝をしたと伝わる「西行の昼寝石」が残っています。${PRAYER}この夜は、琴平温泉郷の宿に泊まりましょう。`; // 法務2 2026-11-23指摘: 松は西行でなく弘法大師お手植えの「不老松」。西行は「昼寝石」のほうに

  const SHUSSHAKAJI = `幼いころの空海(真魚)は、この寺の背後にそびえる我拝師山で、仏道を究め人々を救う決意を示したという言い伝えが残ります。すると紫色の雲が湧き、釈迦如来と羽衣をまとった天女が現れて、空海を守ったとされています。その後、青年となった空海が山頂に釈迦如来を刻んで安置し、堂宇を建てたのが、この寺の始まりと伝わります。この言い伝えの現場は、今も奥の院として残っていますが、境内から50分ほどの山道を往復する必要があるため、このしおりの時間には入っていません。${PRAYER}この後は、車でおよそ7分、曼荼羅寺へ向かいましょう。`; // 内容確認2 2026-11-23: 歩きの直しで2分延びた分を補うため40→35分に

  const KOYAMAJI = `空海がこの地に伽藍を建てる場所を探していたところ、甲山の岩窟から聖者が現れ、「私は昔からここに住み、人々に幸福と利益を与えてきた」と告げたと伝わります。山の形が毘沙門天の甲冑に似ていることから「甲山寺」と名づけられたとされています。朝廷の命を受けて、ため池の満濃池の修築を監督し、朝廷から与えられた報酬の一部を本堂の建立にあてたとも伝えられています。甲山周辺は、空海が幼いころによく遊んだ故郷の地とも伝わります。${PRAYER}この後は、車でおよそ11分、出釈迦寺へ向かいましょう。`; // 内容確認2 2026-11-23指摘: 「干ばつに苦しむ人々のため」は出典にない言葉だったため削除

  const ZENTSUJI = `弘法大師空海が生まれた地と伝わる、真言宗善通寺派の総本山です。御父・佐伯善通がこの地の四町四方の土地を寄進し、師である恵果和尚が住んだ唐の青龍寺を模して伽藍を建立したと伝わり、「善通寺」の名は父の諱(善通)にちなむとされています。大同2年(807年)の創建で、弘仁4年(813年)に落慶したと伝わります。境内は、本堂(金堂)や五重塔が立つ「東院(伽藍)」と、空海の生誕地とされる「西院(誕生院)」の2つに分かれています。現在の五重塔は、弘化2年(1845年)に再建が始まり、明治35年(1902年)に完成したもので、総高は43mに及びます。西院の御影堂の地下には、明かりのない約100mの回廊を壁伝いに歩きながら「南無大師遍照金剛」と唱えて進む「戒壇めぐり」があります。${PRAYER}この後は、駐車場に戻り、車でおよそ9分、甲山寺へ向かいましょう。`;

  const LUNCH_ZENTSUJI = `善通寺のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、徒歩でおよそ10分、善通寺へ向かいましょう。`;

  const KONZOJI = `高松駅に10:30ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約41分で76番金倉寺に着きます。宝亀5年(774年)、智証大師円珍の祖父・和気道善がこの地に建立し、「自在王堂」と名づけたのが始まりと伝わります。智証大師円珍はこの寺で誕生したとされ、空海の甥にあたる人物です。唐で学んだのち天台寺門宗を開き、今もこの寺の宗派は天台寺門宗です。明治31年(1898年)から約3年、のちの陸軍大将・乃木希典がこの寺で過ごし、愛用の軍帽や肖像画などゆかりの品が伝えられています。${PRAYER}この後は、車で約13分、善通寺の近くの駐車場に車を置き、歩いて約10分、善通寺のあたりで昼食にしましょう。`; // 内容確認2 2026-11-23指摘: 歩きはrouted-footで683.7m=ceil(683.7/75)=10分(9分は誤り)

  const KOTOHIRAGU = `宿から、車で約14分で表参道の入口に着きます。大物主神を祀り、崇徳天皇をあわせ祀っています。明治の神仏分離より前は「金毘羅大権現」と呼ばれ、神社と寺院が一体になった信仰の場でした。表参道から本宮までは785段の石段が続き、参拝には往復と参拝の時間を含めて2時間ほどを見ておきましょう。本殿・幣殿・拝殿など国の重要文化財に指定されている建物も多くあります。石段は段差や傾斜がまちまちなので、歩きやすい靴で出かけましょう。籠に乗って上る「かご」の利用もできますが、乗り場や運行状況は公式の案内で確かめましょう。奥社(厳魂神社)まではさらに583段あり、往復には時間がかかるため、このしおりの時間には入っていません。${PRAYER}この後は、車でおよそ10分、旧金毘羅大芝居(金丸座)へ向かいましょう。`;

  const KANAMARUZA = `天保6年(1835年)に建てられた、現存する芝居小屋としては最古級とされる、本格的な歌舞伎劇場です。廻り舞台や「奈落」と呼ばれる舞台下の仕掛けなど、江戸時代の芝居小屋の仕組みを今に伝えており、国の重要文化財に指定されています。もとは「金毘羅大芝居」と呼ばれていましたが、明治時代ごろから「金丸座」の名でも親しまれるようになりました。公演の時期などは見学できないことがあります。開館日は公式の案内(琴平町)で確かめましょう。この後は、車でおよそ8分、高燈籠へ向かいましょう。`;

  const TAKADORO = `こんぴら参りの船人の目印として、万延元年(1860年)に建てられた、高さ27.6mの灯籠です。木造の灯籠としては日本一の高さとされています。かつては、瀬戸内海を行き交う船からもその明かりが見えたと伝えられています。この後は、車でおよそ8分、昼食へ向かいましょう。`;

  const LUNCH_KOTOHIRA = `琴平駅のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、車でおよそ22分、道隆寺へ向かいましょう。`;

  const DORYUJI = `奈良時代、この地の領主・和気道隆が、夜ごと怪しく光る周囲5mほどの桑の大木を見つけ、その木から薬師如来像を彫って草堂に安置したのが始まりと伝わります。大同2年(807年)には、道隆の子・朝祐が弘法大師に依頼し、大師が新たに約90cmの薬師如来像を彫り、胎内に道隆の像を納めて本尊にしたとされています。境内の潜徳院殿堂には、江戸時代後期にこの地で典医を務めた京極左馬造が祀られています。${PRAYER}この後は、車でおよそ14分、丸亀城へ向かいましょう。`;

  const MARUGAMEJO = `天正15年(1587年)、豊臣秀吉から讃岐一国を与えられた生駒親正が築き、江戸時代には京極家の居城となった城です。山麓から本丸まで4段に重なる石垣は、合計の高さが60mを超え、日本一の高さとされています。木造三重三階の天守は、現存12天守の一つとされています。石垣の崩落からの復旧工事が続いており、立ち入れない場所があることがあります。最新の状況は、丸亀市の公式の案内で確かめましょう。この後は、車でおよそ16分、郷照寺へ向かいましょう。`;

  const GOSHOJI = `四国霊場のなかで、真言宗と時宗の2つの法門が伝わる、特異な霊場とされています。神亀2年(725年)、行基がこの地を開き、本尊の阿弥陀如来を自ら刻んだと伝わります。大同2年(807年)には、弘法大師が自身の像を刻んで厄除けを祈願したとされています。正応元年(1288年)には、時宗の開祖・一遍上人がこの地に逗留しました。地元では「厄除うたづ大師」としても親しまれています。${PRAYER}この後は、車でおよそ18分、天皇寺へ向かいましょう。`;

  const TENNOJI = `行基がこの地を訪れ、鉱石が多く産出されるこの山を金山と名づけ、その中腹に薬師如来を本尊とする寺を建てたのが始まりと伝わります。のちに弘法大師がこの地を訪れて寺を中興し、十一面観音・阿弥陀如来・愛染明王を自ら彫ったとされています。保元の乱に敗れた崇徳天皇が讃岐に配流されたゆかりの地としても知られ、境内正面には、崇徳天皇を祀る白峰宮が今も建っています。明治の廃仏毀釈でいったん廃寺になりましたが、のちに高照院の院主たちの尽力で、今の天皇寺高照院になりました。${PRAYER}この夜は、坂出市内の宿に泊まりましょう。`; // 法務2 2026-11-23指摘: 公式は実際に廃寺になったこと、山の由来の言い方を修正

  const KOKUBUNJI = `坂出市内の宿から、車で約23分で着きます。天平13年(741年)、聖武天皇の詔を受けた行基がこの地に開いたのが、讃岐国分寺の始まりと伝わります。天正年間の兵火で、堂塔のほとんどを焼失しましたが、のちに生駒家・高松藩松平家の庇護を受けて再興されました。本堂は鎌倉時代中期の再建で、国の重要文化財に指定されています。旧境内の全域は、四国で唯一の国の特別史跡とされています。${PRAYER}この後は、車でおよそ26分、白峯寺へ向かいましょう。`;

  const SHIROMINEJI = `弘仁6年(815年)、弘法大師がこの山の山頂に如意宝珠を埋めたのが始まりと伝わります。のちに智証大師円珍が、瀬戸内海に現れた光り輝く霊木で千手観音像を彫り、本尊としたとされています。保元の乱に敗れて讃岐に流された崇徳天皇ゆかりの地で、頓証寺殿には後小松天皇の勅額を掲げる法華堂があります。境内の隣には白峯陵があり、四国で唯一の天皇の墓所とされています。${PRAYER}この後は、車でおよそ17分、根香寺へ向かいましょう。`;

  const NEGOROJI = `弘法大師がこの山(五色台の青峰)に花蔵院を開いたのが始まりと伝わります。のちに智証大師円珍が、この地の神のお告げを受けて千手観音像を彫り、千手院を開き、花蔵院と千手院があわさって根香寺になったとされています。人を襲う「牛鬼」という怪物を、弓の名手・山田蔵人高清が本尊に祈願して退治したという言い伝えが残り、その角と伝わるものが今も寺に納められ、牛鬼の像も安置されています。${PRAYER}この後は、車でおよそ33分、一宮寺へ向かいましょう。`;

  const ICHINOMIYAJI = `大宝年間(701〜704年)、義淵僧正が「大宝院」として開いた、法相宗の寺が始まりと伝わります。和銅年間に、行基がこの地の堂宇を修復し、「一宮寺」と改めたとされています。大同年間(806〜810年)には、弘法大師がこの地を訪れて聖観音像を自ら刻み、真言宗に改めたと伝わります。江戸時代、隣接する田村神社が神道だけの神社となった際、この寺は別当を解かれ、今の姿になりました。境内には、頭を入れると地獄の釜のような音がして、悪事を働いた人は頭が抜けなくなるという言い伝えの残る祠もあります。${PRAYER}この後は、車でおよそ14分、昼食へ向かいましょう。`; // 内容確認2 2026-11-23指摘: 昼食の点をバス停「栗林公園前」に変更。OSRM実測で14分

  const LUNCH_RITSURIN = `栗林公園のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、徒歩でおよそ5分、栗林公園へ向かいましょう。`;

  const RITSURIN = `6つの池と13の築山を、歩くたびに違った表情を見せる小道でつなぐ「一歩一景」の造りが特徴で、文化財に指定された庭園のなかでも最大級の広さとされています。掬月亭をはじめとする趣のある建物や、紫雲山を借景にした眺めも見どころです。広い庭園のため、この時間では一部を歩いて楽しむことになります。帰りは、車で約11分の高松駅へ戻り、レンタカーを返しましょう。`;

  if (!COMMIT) {
    console.log("\n[予定している内容]");
    console.log("Day1(6か所): 76番金倉寺(11:26,30分)→昼食/善通寺赤門前(12:19,45分)→75番善通寺(13:14,90分)→74番甲山寺(14:53,35分)→73番出釈迦寺(15:39,35分)→72番曼荼羅寺(16:21,35分、終わり16:56)");
    console.log("Day2(8か所): 金刀比羅宮(8:30,120分)→金丸座(10:40,65分)→高燈籠(11:53,15分)→昼食/琴平駅(12:16,45分)→77番道隆寺(13:23,45分)→丸亀城(14:22,50分)→78番郷照寺(15:28,35分)→79番天皇寺(16:21,35分、終わり16:56)");
    console.log("Day3(6か所): 80番国分寺(8:50,45分)→81番白峯寺(10:01,60分)→82番根香寺(11:18,30分)→83番一宮寺(12:21,45分)→昼食/栗林公園前(13:20,45分)→栗林公園(14:10,40分、終わり14:50)");
    console.log("削除: 海の科学館・四国水族館・高松城");
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  await prisma.$transaction(
    async (tx) => {
      // 1. 消すスポットのtransitLegsと本体を削除
      await tx.spotTransitLeg.deleteMany({ where: { spotId: { in: DELETE_SPOT_IDS } } });
      await tx.spot.deleteMany({ where: { id: { in: DELETE_SPOT_IDS } } });

      // 2. 残り全スポットのtransitLegsを削除(あとで正しい値を作り直す)
      const remainingIds = Object.keys(expectedBefore).filter((id) => !DELETE_SPOT_IDS.includes(id));
      await tx.spotTransitLeg.deleteMany({ where: { spotId: { in: remainingIds } } });

      // 3. 衝突を避けるため、残りスポット全部のorderNoを一時的に+1000する
      for (const id of remainingIds) {
        const cur = currentSpots.find((s) => s.id === id)!;
        await tx.spot.update({ where: { id }, data: { orderNo: cur.orderNo + 1000 } });
      }

      // 4. 既存スポットを最終の場所・時刻・滞在・メモに更新
      const updates: { id: string; dayId: string; orderNo: number; visitTime: Date; stayDurationMin: number; memo: string; lat?: number; lng?: number }[] = [
        { id: "a8aec491-4fb9-4a0e-847b-d7802323e4cc", dayId: DAY1_ID, orderNo: 1, visitTime: dt(11, 26), stayDurationMin: 30, memo: KONZOJI }, // 金倉寺
        { id: "98b298c5-ff8d-491f-abce-d0a960bed3b5", dayId: DAY1_ID, orderNo: 3, visitTime: dt(13, 14), stayDurationMin: 90, memo: ZENTSUJI }, // 善通寺
        { id: "b880815d-ee0c-47d4-a5aa-6ce80b988f16", dayId: DAY1_ID, orderNo: 4, visitTime: dt(14, 53), stayDurationMin: 35, memo: KOYAMAJI }, // 甲山寺
        { id: "0db7c34a-16af-416c-83e2-78c03f803f43", dayId: DAY1_ID, orderNo: 5, visitTime: dt(15, 39), stayDurationMin: 35, memo: SHUSSHAKAJI }, // 出釈迦寺
        { id: "5e6b1ceb-388b-41c8-85f4-36ff67e0383c", dayId: DAY1_ID, orderNo: 6, visitTime: dt(16, 21), stayDurationMin: 35, memo: MANDARAJI }, // 曼荼羅寺

        { id: "9f509eff-92cd-4fe5-90a6-b33a3f471631", dayId: DAY2_ID, orderNo: 1, visitTime: dt(8, 30), stayDurationMin: 120, memo: KOTOHIRAGU }, // 金刀比羅宮
        { id: "1ac91d72-c677-414b-bb82-50a34ce80972", dayId: DAY2_ID, orderNo: 2, visitTime: dt(10, 40), stayDurationMin: 65, memo: KANAMARUZA }, // 金丸座(Day1→Day2)
        { id: "834b6e1a-c9bc-408c-b058-91c4b338a7d1", dayId: DAY2_ID, orderNo: 3, visitTime: dt(11, 53), stayDurationMin: 15, memo: TAKADORO }, // 高燈籠(Day1→Day2)
        { id: "ddaccd57-150e-4aba-988c-daa155bcce40", dayId: DAY2_ID, orderNo: 5, visitTime: dt(13, 23), stayDurationMin: 45, memo: DORYUJI }, // 道隆寺
        { id: "d61032c9-72f9-443f-9885-27283a4b71ee", dayId: DAY2_ID, orderNo: 6, visitTime: dt(14, 22), stayDurationMin: 50, memo: MARUGAMEJO }, // 丸亀城
        { id: "bd79f4ad-9d1f-4573-a27d-db741bead86b", dayId: DAY2_ID, orderNo: 7, visitTime: dt(15, 28), stayDurationMin: 35, memo: GOSHOJI }, // 郷照寺
        { id: "e79a06d6-edf6-4c9e-a1e7-5fac6f373747", dayId: DAY2_ID, orderNo: 8, visitTime: dt(16, 21), stayDurationMin: 35, memo: TENNOJI }, // 天皇寺

        { id: "323f74c3-0d41-4366-ae49-28737945d6c8", dayId: DAY3_ID, orderNo: 1, visitTime: dt(8, 50), stayDurationMin: 45, memo: KOKUBUNJI }, // 国分寺
        { id: "f539c757-d00b-4f3a-9e25-5deae2bef336", dayId: DAY3_ID, orderNo: 2, visitTime: dt(10, 1), stayDurationMin: 60, memo: SHIROMINEJI }, // 白峯寺
        { id: "826f9300-42ff-4001-b11e-175e57f17367", dayId: DAY3_ID, orderNo: 3, visitTime: dt(11, 18), stayDurationMin: 30, memo: NEGOROJI }, // 根香寺
        { id: "d22f77db-d822-445e-a0e4-e73e4b1e2f9c", dayId: DAY3_ID, orderNo: 4, visitTime: dt(12, 21), stayDurationMin: 45, memo: ICHINOMIYAJI }, // 一宮寺
        { id: "4ed15d1d-0658-488e-bb67-4541cf8d0873", dayId: DAY3_ID, orderNo: 5, visitTime: dt(13, 20), stayDurationMin: 45, memo: LUNCH_RITSURIN, lat: 34.3293591, lng: 134.0458046 }, // 栗林公園(昼食に転用、点はバス停「栗林公園前」node2347685601に変更。内容確認2 2026-11-23指摘)
      ];
      for (const u of updates) {
        await tx.spot.update({
          where: { id: u.id },
          data: {
            dayId: u.dayId,
            orderNo: u.orderNo,
            visitTime: u.visitTime,
            stayDurationMin: u.stayDurationMin,
            memo: u.memo,
            ...(u.lat !== undefined ? { lat: u.lat } : {}),
            ...(u.lng !== undefined ? { lng: u.lng } : {}),
          },
        });
      }

      // 5. 新しいスポットを挿入
      const lunchZentsuji = await tx.spot.create({
        data: {
          dayId: DAY1_ID,
          orderNo: 2,
          name: "善通寺のあたりで昼食",
          lat: 34.2277798,
          lng: 133.7801756,
          visitTime: dt(12, 19),
          stayDurationMin: 45,
          memo: LUNCH_ZENTSUJI,
        },
      });
      const lunchKotohira = await tx.spot.create({
        data: {
          dayId: DAY2_ID,
          orderNo: 4,
          name: "琴平駅のあたりで昼食",
          lat: 34.1920034,
          lng: 133.8214374,
          visitTime: dt(12, 16),
          stayDurationMin: 45,
          memo: LUNCH_KOTOHIRA,
        },
      });
      const ritsurin = await tx.spot.create({
        data: {
          dayId: DAY3_ID,
          orderNo: 6,
          name: "栗林公園",
          lat: 34.329497,
          lng: 134.043926,
          visitTime: dt(14, 10),
          stayDurationMin: 40,
          memo: RITSURIN,
        },
      });

      // 6. transitLegsを作り直す(1日の最初のスポットには付けない)
      type Leg = { spotId: string; mode: "walk" | "car"; min: number };
      const legs: Leg[] = [
        // Day1
        { spotId: lunchZentsuji.id, mode: "car", min: 13 },
        { spotId: lunchZentsuji.id, mode: "walk", min: 10 },
        { spotId: "98b298c5-ff8d-491f-abce-d0a960bed3b5", mode: "walk", min: 10 }, // 善通寺
        { spotId: "b880815d-ee0c-47d4-a5aa-6ce80b988f16", mode: "car", min: 9 }, // 甲山寺
        { spotId: "0db7c34a-16af-416c-83e2-78c03f803f43", mode: "car", min: 11 }, // 出釈迦寺
        { spotId: "5e6b1ceb-388b-41c8-85f4-36ff67e0383c", mode: "car", min: 7 }, // 曼荼羅寺

        // Day2
        { spotId: "1ac91d72-c677-414b-bb82-50a34ce80972", mode: "car", min: 10 }, // 金丸座
        { spotId: "834b6e1a-c9bc-408c-b058-91c4b338a7d1", mode: "car", min: 8 }, // 高燈籠
        { spotId: lunchKotohira.id, mode: "car", min: 8 },
        { spotId: "ddaccd57-150e-4aba-988c-daa155bcce40", mode: "car", min: 22 }, // 道隆寺
        { spotId: "d61032c9-72f9-443f-9885-27283a4b71ee", mode: "car", min: 14 }, // 丸亀城
        { spotId: "bd79f4ad-9d1f-4573-a27d-db741bead86b", mode: "car", min: 16 }, // 郷照寺
        { spotId: "e79a06d6-edf6-4c9e-a1e7-5fac6f373747", mode: "car", min: 18 }, // 天皇寺

        // Day3
        { spotId: "f539c757-d00b-4f3a-9e25-5deae2bef336", mode: "car", min: 26 }, // 白峯寺
        { spotId: "826f9300-42ff-4001-b11e-175e57f17367", mode: "car", min: 17 }, // 根香寺
        { spotId: "d22f77db-d822-445e-a0e4-e73e4b1e2f9c", mode: "car", min: 33 }, // 一宮寺
        { spotId: "4ed15d1d-0658-488e-bb67-4541cf8d0873", mode: "car", min: 14 }, // 栗林公園のあたりで昼食(バス停「栗林公園前」)
        { spotId: ritsurin.id, mode: "walk", min: 5 },
      ];

      // 同じスポットに複数のleg(車+歩きなど)が来るときはorderNoを1,2と振る
      const countBySpot = new Map<string, number>();
      for (const l of legs) {
        const n = (countBySpot.get(l.spotId) ?? 0) + 1;
        countBySpot.set(l.spotId, n);
        await tx.spotTransitLeg.create({
          data: { spotId: l.spotId, orderNo: n, transitMode: l.mode, transitDurationMin: l.min, transitLine: null },
        });
      }
    },
    { timeout: 30000 },
  );

  console.log("\n書き込みました。");
}

main().finally(() => prisma.$disconnect());
