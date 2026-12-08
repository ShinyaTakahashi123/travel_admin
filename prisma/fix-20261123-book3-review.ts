/**
 * 四国八十八か所シリーズ3(ba669bf2、土佐・22番平等寺〜33番雪蹊寺、2泊3日)の見直し
 * (docs/specs/20261120-shikoku88-review.md)。10/29仕様の決まりに合わせて組み直す。
 * 内容確認1・法務のOK(2026-11-23)。
 *
 * 主な変更:
 * - 入口を阿南駅に(近くにレンタカー店を確認)。初日22〜24番+日和佐駅あたりの昼食の6か所に。
 *   むろと廃校水族館・室戸世界ジオパークセンターを外す(時間が足りないため)
 * - 2日目: 道の駅キラメッセ室戸・鯨館(昼食)を、鯨館の展示内容が公式で確認できなかったため
 *   昼食だけ(点はバス停「平尾第一」)に変更。ほかの7か所は変更なし
 * - 3日目(2泊以上の最終日): 牧野植物園の昼食の点を正門に変更、入園が要る旨を明記
 * - モネの庭が12〜2月休園のため、季節(seasons)から冬を外す
 * - 車の移動はOSRM実測ceil(秒/60)+5分、歩きはceil(距離/75)で測り直し
 * - 88shikokuhenro.jpで12か所の事実を確かめ直し、未確認の主張を削除・修正
 * - 各スポットのメモに、前のスポットからの移動の書き出しと、次への移動の結びを追加
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261123-book3-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261123-book3-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID = "ba669bf2-10a6-4994-8360-a83c633e88e8";
const DAY1_ID = "6937ba6d-9926-4122-b77f-cf6ed34c629b";
const DAY2_ID = "d990e60c-d709-477b-a8c2-22fb3c476442";
const DAY3_ID = "6a716cec-90e8-4f00-ada6-72a2bc78cc79";

const DELETE_SPOT_IDS = [
  "2b1c79eb-f9e5-410b-aa51-73e2e293bfb4", // むろと廃校水族館(Day1)
  "26588775-4456-4d74-9511-6769ffaf21df", // 室戸世界ジオパークセンター(Day1)
];

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { status: true, title: true, seasons: true } });
  console.log(`[確認] title=${it.title} status=${it.status} seasons=${it.seasons}`);
  if (it.status !== "pending") throw new Error(`想定外のstatus(${it.status})のため止めます`);

  const expectedBefore: Record<string, { dayId: string; orderNo: number }> = {
    "fc78b9a0-a0a1-4467-8805-6d379bec7c30": { dayId: DAY1_ID, orderNo: 1 }, // 平等寺
    "55dbf255-7075-4ad7-8aaa-85d04a2288a0": { dayId: DAY1_ID, orderNo: 2 }, // 薬王寺
    "2b1c79eb-f9e5-410b-aa51-73e2e293bfb4": { dayId: DAY1_ID, orderNo: 3 }, // むろと廃校水族館
    "eb2a8995-d875-4074-88c7-7772c480c10c": { dayId: DAY1_ID, orderNo: 4 }, // 室戸岬
    "2f389970-1d33-439d-8e04-5276d6ac36a2": { dayId: DAY1_ID, orderNo: 5 }, // 最御崎寺
    "3f6bcb62-d443-4e7c-b98c-01f1144de048": { dayId: DAY1_ID, orderNo: 6 }, // 御厨人窟
    "26588775-4456-4d74-9511-6769ffaf21df": { dayId: DAY1_ID, orderNo: 7 }, // 室戸世界ジオパークセンター
    "74af13a8-97ad-41ae-ae8f-afc694b09b0f": { dayId: DAY2_ID, orderNo: 1 }, // 津照寺
    "c8af6ead-a932-45d7-8e73-b4877216e2d9": { dayId: DAY2_ID, orderNo: 2 }, // 金剛頂寺
    "a64bc8d0-1309-4ae7-b31c-503d7fc99628": { dayId: DAY2_ID, orderNo: 3 }, // 御田八幡宮
    "2b319c6e-2896-4498-8055-fc033f68d6a6": { dayId: DAY2_ID, orderNo: 4 }, // 道の駅キラメッセ室戸・鯨館(昼食)
    "7bf35b06-9a45-4c7e-b694-43290122e92b": { dayId: DAY2_ID, orderNo: 5 }, // モネの庭
    "733625f1-9ec6-4572-9090-ede6f45b675a": { dayId: DAY2_ID, orderNo: 6 }, // 神峯寺
    "ca2d225c-e74c-4c25-98b0-df1a36528cc3": { dayId: DAY2_ID, orderNo: 7 }, // 伊尾木洞
    "e809b94f-5a02-40a1-a349-98cf267eb41e": { dayId: DAY2_ID, orderNo: 8 }, // 野良時計
    "8713f03f-f4ce-484d-a26c-6577d81c8fcb": { dayId: DAY3_ID, orderNo: 1 }, // 大日寺
    "a8e7a5ba-c6a9-4cb1-abbf-1e98a4102437": { dayId: DAY3_ID, orderNo: 2 }, // 国分寺
    "03cf4881-a9c0-4a12-98e7-8b7043576312": { dayId: DAY3_ID, orderNo: 3 }, // 善楽寺
    "f5a71628-1964-4eaa-bdde-e785d291128a": { dayId: DAY3_ID, orderNo: 4 }, // 竹林寺
    "23262495-c19b-4014-94b9-f20fa3f71946": { dayId: DAY3_ID, orderNo: 5 }, // 牧野植物園(昼食)
    "87d37385-2a42-4ac8-9787-656af9f66d8e": { dayId: DAY3_ID, orderNo: 6 }, // 禅師峰寺
    "3d0204ef-1dd0-4912-88ab-88728c025ca1": { dayId: DAY3_ID, orderNo: 7 }, // 雪蹊寺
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
  console.log("[OK] 直す前の22スポットの場所はすべて想定どおりです");

  const PRAYER = "今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。";

  const BYODOJI = `阿南駅に10時30分ごろ着いたら、駅から歩いて約7分のレンタカーの店で車を借りて(手続きに15分ほど)、車で約25分で22番平等寺に着きます。弘仁5年(814年)、弘法大師がこの地で禅定に入っていたところ、心に薬師如来の姿が浮かんだと伝わります。井戸を掘ると、乳のように白い水が湧き出し、その水で身を清めて百日間の護摩行を終えたのち、薬師如来像を木に刻んで本尊にしたとされます。大師が掘ったと伝わるこの井戸の水は、日照りでも涸れることがなく、「弘法の霊水」として知られています。${PRAYER}この後は、車でおよそ27分、薬王寺へ向かいましょう。`;

  const YAKUOJI = `平等寺から車で約27分。神亀3年(726年)、聖武天皇の勅願により行基が開いたと伝わる寺です。弘仁6年(815年)、42歳の弘法大師が自身と人々の厄除けを祈って、厄除薬師如来像を彫ったとされ、古くから厄除けの寺として知られています。文治4年(1188年)の火災で諸堂を焼失した際、本尊が光を放ちながら飛び去り、奥の院・玉厨子山へ自ら避難したと伝わります。のちに後嵯峨天皇が伽藍を再建して新しい薬師如来像を迎えると、避難していた本尊も光とともに戻り、後ろ向きに厨子へ入ったとされ、「後ろ向き薬師」と呼ばれる秘仏になっています。仁王門をくぐった先には、女厄坂(33段)・男厄坂(42段)・還暦厄坂(61段)と呼ばれる石段が続きます。石段の先には瑜祇塔と呼ばれる塔があり、時間があれば、展望台まで足をのばして日和佐の海を眺めましょう。${PRAYER}この後は、車でおよそ9分、日和佐駅のあたりで昼食にしましょう。`;

  const LUNCH_HIWASA = `薬王寺から車で約9分。日和佐駅のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、室戸岬まで車で2時間ほどの長い移動です。途中で休みを取りながら向かいましょう。`;

  const MUROTOMISAKI = `日和佐駅のあたりから車で約2時間。太平洋に突き出た室戸岬は、大地の動きがつくり出した海岸段丘や奇岩が広がる景勝地で、「室戸ユネスコ世界ジオパーク」の中心地の一つです。明治32年(1899年)に初めて灯がともった室戸岬灯台も、岬のそばに立っています。岬には、坂本龍馬とともに幕末に活躍した中岡慎太郎の像も建っています。遊歩道の岩場は滑りやすく、波が高い日もあるので、足もとと波に気をつけて歩きましょう。この後は、車でおよそ9分、最御崎寺へ向かいましょう。`;

  const HOTSUMISAKIJI = `室戸岬から車で約9分。大同2年(807年)、弘法大師が勅命を受けて開いたと伝わる、阿波(徳島県)から土佐(高知県)へ入って最初の札所です。地元では、26番金剛頂寺の「西寺」に対して「東寺」とも呼ばれています。弘法大師は若いころ、この室戸岬の洞窟にこもり、虚空蔵求聞持法の修行に打ち込んだと伝わります。${PRAYER}この後は、車でおよそ10分、御厨人窟へ向かいましょう。`;

  const MIKURODO = `最御崎寺から車で約10分。弘法大師が若いころ、虚空蔵求聞持法の修行に打ち込んだと伝わる洞窟です。最御崎寺の境内とは別の、岬の海沿いにある場所にあります。隣には神明窟もあります。過去には落石により見学できなかった時期もあり、見学できる範囲や時間は変わることがあるので、訪れる前に室戸市や室戸ジオパークの公式の案内で確かめましょう。冬は日の入りが早いので、明るいうちに見学しましょう。${PRAYER}この夜は、室戸岬のあたりの宿に泊まりましょう。`;

  const SHINSHOJI = `宿から、車で約13分で着きます。大同2年(807年)、弘法大師が室津の小山の形を宝珠に見立てて霊地と感じ、地蔵菩薩を自ら刻んで本尊にしたと伝わる寺です。慶長7年(1602年)、土佐藩の初代藩主・山内一豊が室津沖で嵐に遭った際、どこからともなく現れた大僧が船の楫を取って港へ導き、気づくと姿が見えなくなっていたと伝わります。本堂で本尊の地蔵菩薩の体が濡れていたことから、地蔵が僧の姿になって船を救ったとされ、「楫取地蔵」とも呼ばれるようになりました。港から続く石段の先には、朱塗りの鐘楼門兼仁王門が立っています。${PRAYER}この後は、車でおよそ15分、金剛頂寺へ向かいましょう。`;

  const KONGOCHOJI = `津照寺から車で約15分。大同2年(807年)、弘法大師が平城天皇の勅願を受けて、薬師如来像を自ら彫って開いたと伝わる寺です。地元では、24番最御崎寺の「東寺」に対して「西寺」とも呼ばれています。創建のころは女人禁制とされ、女性は数キロ離れた行当岬から本堂を遥拝していたと伝わります。飢えに苦しむ人々のために大師が炊いた米が尽きることなく増え続けたという「一粒万倍の釜」の言い伝えも残ります。${PRAYER}この後は、車でおよそ16分、御田八幡宮へ向かいましょう。`;

  const MITAHACHIMANGU = `金剛頂寺から車で約16分。室戸市吉良川町の鎮守・御田八幡宮です。この一帯には、1997年に国の重要伝統的建造物群保存地区に選定された町並みが残り、土佐漆喰の白壁に水切り瓦を施した、炭の集散地として栄えた時代の建物が今も立ち並びます。参道前には、保存地区の拠点「吉良川まちなみ館」があり、町並みの歴史を紹介しています。あわせて周辺を歩いてみましょう。${PRAYER}この後は、車でおよそ8分、道の駅キラメッセ室戸のあたりで昼食にしましょう。`;

  const LUNCH_KIRAMESSE = `御田八幡宮から車で約8分。道の駅キラメッセ室戸のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、車でおよそ22分、モネの庭へ向かいましょう。`;

  const MONET_GARDEN = `道の駅のあたりから車で約22分。フランス・ジヴェルニーにある「モネの庭」財団の指導のもと、モネの精神とともに再現し、平成12年(2000年)に開園した庭園です。水の庭・花の庭・ボルディゲラの庭の3つに分かれており、水の庭には睡蓮の咲く池と太鼓橋があります。本家ジヴェルニーの庭では、睡蓮や橋が、モネが親しんだ浮世絵の色使いに合わせてデザインされたとされます。例年、冬は休園しています。開いている時期や休園日は、公式の案内で確かめましょう。この後は、車でおよそ27分、神峯寺へ向かいましょう。`;

  const KONOMINEJI = `モネの庭から車で約27分。神功皇后が戦勝を祈願して天照大神を祀ったのが始まりと伝わる神社に、天平2年(730年)、聖武天皇の勅を受けた行基が十一面観音像を彫って本尊とし、神仏を合わせて祀ったとされます。大同4年(809年)ごろ、弘法大師が伽藍を建て「観音堂」と名づけたと伝わります。明治初めの神仏分離で一時廃寺となり、本尊は26番金剛頂寺に預けられましたが、明治中期に霊場として復興し、大正元年(1912年)に正式な認可を得ました。駐車場から山門まで坂道を上り、山門から本堂まではさらに石段が続きます。急な石段が続くので、歩きやすい靴で、ゆっくり上りましょう。${PRAYER}この後は、車でおよそ24分、伊尾木洞へ向かいましょう。`;

  const IOKIDO = `神峯寺から車で約24分。安芸市伊尾木にある洞窟です。暖地性のシダ植物が群生する「伊尾木洞シダ群落」として、国の天然記念物に指定されています。洞内には川が流れているので、濡れてもよい靴で歩きましょう。この後は、車でおよそ12分、野良時計へ向かいましょう。`;

  const NORADOKEI = `伊尾木洞から車で約12分。安芸市土居にある、明治時代に地元の地主が手作りで設置したと伝わる時計台です。今も個人の住居の敷地内にあるため、中には入らず、道から眺めましょう。この夜は、安芸市内の宿に泊まりましょう。`;

  const DAINICHIJI = `安芸市内の宿から、車で約40分で着きます。天平年間(729〜749年)、聖武天皇の勅願により行基が大日如来像を彫って開いたと伝わる寺です。弘仁6年(815年)、この地を訪れた弘法大師が、楠の大木に自らの爪で薬師如来像を彫ったとされ、奥の院に祀られています。本尊の金剛界大日如来坐像(像高約146cm)は、四国では最大級ともいわれ、脇侍の聖観音立像(智証大師作と伝わる)とともに、国の重要文化財に指定されています。${PRAYER}この後は、車でおよそ21分、国分寺へ向かいましょう。`;

  const KOKUBUNJI3 = `大日寺から車で約21分。天平13年(741年)ごろ、聖武天皇が「金光明最勝王経」を書写して納め、全国68か所に建てた国分寺の一つとして、行基がこの地に開いたと伝わります。弘仁6年(815年)、この地を訪れた弘法大師が毘沙門天像を彫り、星供の秘法を修めたとされます。永禄元年(1558年)、長宗我部国親・元親親子が再建した金堂は、今も国の重要文化財です。明暦元年(1655年)には土佐2代藩主・山内忠義が仁王門を寄進しました(現在の門は昭和初めの再建)。境内一帯は国の史跡に指定されています。平安時代の歌人・紀貫之が国司として滞在した土佐国府の跡地も近くにあり、「土佐日記」ゆかりの地として知られています。${PRAYER}この後は、車でおよそ14分、善楽寺へ向かいましょう。`;

  const ZENRAKUJI = `国分寺から車で約14分。大同年間(806〜810年)、弘法大師がこの地を訪れ、土佐国一宮・高鴨大明神の別当寺として開いたと伝わる寺です。明治の廃仏毀釈で寺の運営が一変し、苦難の時期を経て昭和4年(1929年)に再興されました。平成6年(1994年)1月1日、正式に第30番の霊場と定められました。${PRAYER}この後は、車でおよそ19分、竹林寺へ向かいましょう。`;

  const CHIKURINJI = `善楽寺から車で約19分。神亀元年(724年)ごろ、聖武天皇が中国・五台山で文殊菩薩に出会う夢を見たことから、行基にこの地を五台山になぞらえて開かせ、自ら文殊菩薩像を彫らせたと伝わる寺です。鎌倉時代の禅僧・夢窓国師が手がけたと伝わる庭園は、国の名勝に指定されています。五重塔は昭和55年(1980年)の建立で、県内で唯一の五重塔とされています。宝物館には、藤原時代から鎌倉時代にかけての仏像17体が、国の重要文化財として収められています。${PRAYER}この後は、徒歩でおよそ4分、牧野植物園のあたりで昼食にしましょう。`;

  const LUNCH_MAKINO = `竹林寺から徒歩で約4分。入園してから、園内の食事処で昼食にしましょう。園を見て回る時間はこの旅では取っていません。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、車でおよそ16分、禅師峰寺へ向かいましょう。`;

  const ZENJIBUJI = `牧野植物園のあたりから車で約16分。大同2年(807年)ごろ、行基が聖武天皇の勅命を受けて開いたと伝わる寺です。のちにこの地を訪れた弘法大師が、天竺の補陀落山のような霊地と感じ、虚空蔵求聞持法の護摩を修め、十一面観音像を自ら彫って本尊にしたとされます。航海の安全を守る「船魂の観音」として、漁師や船乗りの信仰を集めてきました。参勤交代で浦戸湾から船出した土佐藩主たちも、この寺に寄って航海の無事を祈ったと伝わります。境内には奇岩が点在しています。${PRAYER}この後は、車でおよそ20分、雪蹊寺へ向かいましょう。`;

  const SEKKEIJI = `禅師峰寺から車で約20分。弘仁6年(815年)ごろ、弘法大師が「高福寺」として開いたと伝わる寺です。鎌倉時代には、仏師・運慶とその長男・湛慶がこの地で本尊の薬師如来像などを手がけたと伝えられ、境内の宝物館には、運慶・湛慶や弟子たちの作とされる仏像16体が、国の重要文化財として収められています。荒廃していた寺は、戦国時代に土佐を統一した長宗我部元親が、月峰和尚を招いて再興したと伝わります。のちに、元親の法号にちなんで「雪蹊寺」と改められたとされています。四国霊場八十八ヶ所のなかでも、数少ない臨済宗の寺の一つです。${PRAYER}見学を終えたら、車で約14分の高知駅へ戻り、レンタカーを返しましょう。`;

  if (!COMMIT) {
    console.log("\n[予定している内容]");
    console.log("Day1(6か所): 22番平等寺11:17(25分)→23番薬王寺12:09(25分)→日和佐駅のあたりで昼食12:43(40分)→室戸岬15:21(30分)→24番最御崎寺16:00(35分)→御厨人窟16:45(15分、終わり17:00)");
    console.log("Day2(8か所): 25番津照寺9:00(40分)→26番金剛頂寺9:55(45分)→御田八幡宮10:56(39分)→道の駅キラメッセ室戸のあたりで昼食11:43(40分)→モネの庭12:45(70分)→27番神峯寺14:22(50分)→伊尾木洞15:36(30分)→野良時計16:18(25分、終わり16:43)");
    console.log("Day3(7か所): 28番大日寺8:30(35分)→29番国分寺9:26(40分)→30番善楽寺10:20(30分)→31番竹林寺11:09(65分)→牧野植物園のあたりで昼食12:18(45分)→32番禅師峰寺13:19(40分)→33番雪蹊寺14:19(35分、終わり14:54)");
    console.log("削除: むろと廃校水族館・室戸世界ジオパークセンター");
    console.log("季節: 冬を外す(モネの庭が12〜2月休園のため)");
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

      // 3. 季節から冬を外す
      await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { seasons: { set: ["spring", "summer", "autumn"] } } });

      // 4. 既存スポットを最終の時刻・滞在・メモ(・座標)に更新。orderNoは変わらない
      const updates: { id: string; visitTime: Date; stayDurationMin: number; memo: string; lat?: number; lng?: number; name?: string }[] = [
        { id: "fc78b9a0-a0a1-4467-8805-6d379bec7c30", visitTime: dt(11, 17), stayDurationMin: 25, memo: BYODOJI }, // 平等寺
        { id: "55dbf255-7075-4ad7-8aaa-85d04a2288a0", visitTime: dt(12, 9), stayDurationMin: 25, memo: YAKUOJI }, // 薬王寺
        { id: "eb2a8995-d875-4074-88c7-7772c480c10c", visitTime: dt(15, 21), stayDurationMin: 30, memo: MUROTOMISAKI }, // 室戸岬
        { id: "2f389970-1d33-439d-8e04-5276d6ac36a2", visitTime: dt(16, 0), stayDurationMin: 35, memo: HOTSUMISAKIJI }, // 最御崎寺
        { id: "3f6bcb62-d443-4e7c-b98c-01f1144de048", visitTime: dt(16, 45), stayDurationMin: 15, memo: MIKURODO }, // 御厨人窟

        { id: "74af13a8-97ad-41ae-ae8f-afc694b09b0f", visitTime: dt(9, 0), stayDurationMin: 40, memo: SHINSHOJI }, // 津照寺
        { id: "c8af6ead-a932-45d7-8e73-b4877216e2d9", visitTime: dt(9, 55), stayDurationMin: 45, memo: KONGOCHOJI }, // 金剛頂寺
        { id: "a64bc8d0-1309-4ae7-b31c-503d7fc99628", visitTime: dt(10, 56), stayDurationMin: 39, memo: MITAHACHIMANGU }, // 御田八幡宮
        {
          id: "2b319c6e-2896-4498-8055-fc033f68d6a6",
          visitTime: dt(11, 43),
          stayDurationMin: 40,
          memo: LUNCH_KIRAMESSE,
          lat: 33.3058083,
          lng: 134.1101761,
          name: "道の駅キラメッセ室戸のあたりで昼食",
        }, // 道の駅(鯨館の見学はなく昼食のみ。点をバス停「平尾第一」に)
        { id: "7bf35b06-9a45-4c7e-b694-43290122e92b", visitTime: dt(12, 45), stayDurationMin: 70, memo: MONET_GARDEN }, // モネの庭
        { id: "733625f1-9ec6-4572-9090-ede6f45b675a", visitTime: dt(14, 22), stayDurationMin: 50, memo: KONOMINEJI }, // 神峯寺
        { id: "ca2d225c-e74c-4c25-98b0-df1a36528cc3", visitTime: dt(15, 36), stayDurationMin: 30, memo: IOKIDO }, // 伊尾木洞
        { id: "e809b94f-5a02-40a1-a349-98cf267eb41e", visitTime: dt(16, 18), stayDurationMin: 25, memo: NORADOKEI }, // 野良時計

        { id: "8713f03f-f4ce-484d-a26c-6577d81c8fcb", visitTime: dt(8, 30), stayDurationMin: 35, memo: DAINICHIJI }, // 大日寺
        { id: "a8e7a5ba-c6a9-4cb1-abbf-1e98a4102437", visitTime: dt(9, 26), stayDurationMin: 40, memo: KOKUBUNJI3 }, // 国分寺
        { id: "03cf4881-a9c0-4a12-98e7-8b7043576312", visitTime: dt(10, 20), stayDurationMin: 30, memo: ZENRAKUJI }, // 善楽寺
        { id: "f5a71628-1964-4eaa-bdde-e785d291128a", visitTime: dt(11, 9), stayDurationMin: 65, memo: CHIKURINJI }, // 竹林寺
        {
          id: "23262495-c19b-4014-94b9-f20fa3f71946",
          visitTime: dt(12, 18),
          stayDurationMin: 45,
          memo: LUNCH_MAKINO,
          lat: 33.5484807,
          lng: 133.5778576,
          name: "牧野植物園のあたりで昼食",
        }, // 牧野植物園(点を正門に)
        { id: "87d37385-2a42-4ac8-9787-656af9f66d8e", visitTime: dt(13, 19), stayDurationMin: 40, memo: ZENJIBUJI }, // 禅師峰寺
        { id: "3d0204ef-1dd0-4912-88ab-88728c025ca1", visitTime: dt(14, 19), stayDurationMin: 35, memo: SEKKEIJI }, // 雪蹊寺
      ];
      for (const u of updates) {
        await tx.spot.update({
          where: { id: u.id },
          data: {
            visitTime: u.visitTime,
            stayDurationMin: u.stayDurationMin,
            memo: u.memo,
            ...(u.lat !== undefined ? { lat: u.lat } : {}),
            ...(u.lng !== undefined ? { lng: u.lng } : {}),
            ...(u.name !== undefined ? { name: u.name } : {}),
          },
        });
      }

      // 5. 日和佐駅のあたりで昼食(新規スポット、Day1のorderNo3に挿入)
      const lunchHiwasa = await tx.spot.create({
        data: {
          dayId: DAY1_ID,
          orderNo: 3,
          name: "日和佐駅のあたりで昼食",
          lat: 33.7290455,
          lng: 134.5306322,
          visitTime: dt(12, 43),
          stayDurationMin: 40,
          memo: LUNCH_HIWASA,
        },
      });

      // 6. transitLegsを作り直す(1日の最初のスポットには付けない)
      type Leg = { spotId: string; mode: "walk" | "car"; min: number };
      const legs: Leg[] = [
        // Day1
        { spotId: "55dbf255-7075-4ad7-8aaa-85d04a2288a0", mode: "car", min: 27 }, // 薬王寺
        { spotId: lunchHiwasa.id, mode: "car", min: 9 },
        { spotId: "eb2a8995-d875-4074-88c7-7772c480c10c", mode: "car", min: 118 }, // 室戸岬
        { spotId: "2f389970-1d33-439d-8e04-5276d6ac36a2", mode: "car", min: 9 }, // 最御崎寺
        { spotId: "3f6bcb62-d443-4e7c-b98c-01f1144de048", mode: "car", min: 10 }, // 御厨人窟

        // Day2
        { spotId: "c8af6ead-a932-45d7-8e73-b4877216e2d9", mode: "car", min: 15 }, // 金剛頂寺
        { spotId: "a64bc8d0-1309-4ae7-b31c-503d7fc99628", mode: "car", min: 16 }, // 御田八幡宮
        { spotId: "2b319c6e-2896-4498-8055-fc033f68d6a6", mode: "car", min: 8 }, // 道の駅のあたりで昼食
        { spotId: "7bf35b06-9a45-4c7e-b694-43290122e92b", mode: "car", min: 22 }, // モネの庭
        { spotId: "733625f1-9ec6-4572-9090-ede6f45b675a", mode: "car", min: 27 }, // 神峯寺
        { spotId: "ca2d225c-e74c-4c25-98b0-df1a36528cc3", mode: "car", min: 24 }, // 伊尾木洞
        { spotId: "e809b94f-5a02-40a1-a349-98cf267eb41e", mode: "car", min: 12 }, // 野良時計

        // Day3
        { spotId: "a8e7a5ba-c6a9-4cb1-abbf-1e98a4102437", mode: "car", min: 21 }, // 国分寺
        { spotId: "03cf4881-a9c0-4a12-98e7-8b7043576312", mode: "car", min: 14 }, // 善楽寺
        { spotId: "f5a71628-1964-4eaa-bdde-e785d291128a", mode: "car", min: 19 }, // 竹林寺
        { spotId: "23262495-c19b-4014-94b9-f20fa3f71946", mode: "walk", min: 4 }, // 牧野植物園のあたりで昼食
        { spotId: "87d37385-2a42-4ac8-9787-656af9f66d8e", mode: "car", min: 16 }, // 禅師峰寺
        { spotId: "3d0204ef-1dd0-4912-88ab-88728c025ca1", mode: "car", min: 20 }, // 雪蹊寺
      ];
      for (const l of legs) {
        await tx.spotTransitLeg.create({
          data: { spotId: l.spotId, orderNo: 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null },
        });
      }
    },
    { timeout: 30000 },
  );

  console.log("\n書き込みました。");
}

main().finally(() => prisma.$disconnect());
