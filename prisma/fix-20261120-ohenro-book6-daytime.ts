/**
 * 四国八十八か所シリーズ6(ab370353、44〜51番、1泊2日)の見直し。
 * docs/specs/20261120-shikoku88-review.md
 *
 * 直す理由(1日目): 始まりが9:00で、泊まりの初日の決まり(10:45〜11:45)に合っていない。
 * 入口(松山駅)からの到着時刻にすると17時を超えるため、お寺以外の久万高原町立久万美術館を
 * 外した(タイトル・説明文に出てこない行き先)。昼食(道の駅天空の郷さんさん→久万高原町で
 * 昼食に改名、点を国道33号の線上に変更)を岩屋寺の前に動かした(もとの並びだと昼食が14時
 * すぎになり決まりから外れるため)。
 *
 * 直す理由(2日目): 時刻は変えない前提だったが、内容確認2の測り直しで、ほぼ全区間が
 * もとの分数より実際は長いことが分かった。杖ノ淵公園(お寺以外、法務2の指摘で祈りの一文も
 * 外す)を外して直行にし、松山城は車で天守まで行けない(山上のため)ため、車+ロープウェイ・
 * リフト+徒歩の3区間に組み直した。これにより、冬(12〜3月)は天守の閉館(16:30)の都合で
 * 日が立ち行かないため、季節(seasons)から冬を外した(決まり112、2026-11-20・内容確認2・
 * 法務2との相談)。
 *
 * お寺(大寶寺・岩屋寺・浄瑠璃寺・八坂寺・西林寺・浄土寺・繁多寺・石手寺)は1つも外していない。
 *
 * 出典(88shikokuhenro.jp、各寺・施設の公式)で見つかった事実の誤り・出典にない記述の直し:
 *   大寶寺: 「久寿2年(1155)」→公式は仁平2年(1152)。「長宗我部元親」の名は公式になし。
 *     「仁王門の金剛力士像が久万高原町指定文化財」は出典確認できず削除
 *   岩屋寺: 「山を譲り受けて開いた」→公式は「全山を献上された」。「金剛界峰・胎蔵界峰」の
 *     名称は出典確認できず削除。「大正9年建立」→公式は「再建」
 *   浄瑠璃寺: 人名「平岡通倚」→公式「平岡道倚」。「伽藍を整え」→公式「寺塔を再興」。
 *     「樹齢600年3本」→公式「樹齢約1,000年」(本数の記載なし)
 *   八坂寺: 「鎌倉時代後期」の時代特定、「本堂の着工・完成年」「山門の天井に極楽図」は
 *     出典確認できず削除・ぼかし
 *   西林寺: 「松平定直」→公式「松平壱岐守」。「奥の院」は公式の語でないため削除。
 *     「福授地蔵菩薩」→公式「福授地蔵」
 *   杖ノ淵公園: 行き先から外す(お寺以外・時間の都合)。お参りの一文も、法務2の指摘により
 *     お堂・祠が公式で確認できないため使わない
 *   浄土寺: 「行基が開いた」は誤り。公式は「恵明上人が開創、本尊は行基が彫造」。
 *     人名「河野通宣」→公式「河野道宣」。「南無阿弥陀仏の6文字」→公式「6体の阿弥陀小化仏」
 *   繁多寺: 「光明寺として開いた」「弘法大師が寺名を改めた」は出典確認できず削除。
 *     「66の坊」→公式「36坊」。「聖天堂」→公式「歓喜天堂」。「平成18年再建」
 *     「令和6年の史跡追加指定」は出典確認できず削除
 *   石手寺: 「太守」→公式「豪族」。「衛門三郎」→公式「右衛門三郎」。ガイド口調の
 *     「四国遍路のなかでも見どころの多い寺として知られています」を削除
 *   道後温泉本館: 「夏目漱石が通い、その体験をもとに」は公式より踏み込みすぎ。「訪れ」に
 *
 * 内容確認2・法務2の両OK(2026-11-20)のあとに実行。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-ohenro-book6-daytime.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-ohenro-book6-daytime.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "ab370353-b93e-4a33-ac0e-9326b7e76a4b";

const DAIHO_ID = "f4bceb86-c1ad-4b40-8c2d-cb34f9561978";
const IWAYA_ID = "e802470c-1889-4ea2-b6da-40c13cc4ac1d";
const LUNCH1_ID = "66a00464-793f-47e5-99f1-892811d84f49";
const KUMA_MUSEUM_ID = "3db8dd98-31d9-490f-8d85-6690bfc1e4ba"; // 削除
const JORURI_ID = "62a18415-4be3-42f6-87b6-77137aa730e9";
const YASAKA_ID = "84d26ca1-09c7-44ba-90e5-2135415c6ef9";

const SAIRIN_ID = "b1b5e882-ba19-4bcb-9246-5a9f8460f99b";
const TSUENOBUCHI_ID = "dcf0144f-032e-4352-989d-faff41ed3392"; // 削除
const JODO_ID = "837b92de-9c8a-44c2-9de2-cffbe1b7a98f";
const HANTA_ID = "177a5c59-f4ab-4d9d-ba44-d5dafb343ebf";
const ISHITE_ID = "e07f5577-3214-4b4a-bdcb-ae3fc22e8ddf";
const DOGO_ID = "8b3397b6-4cdd-4599-a34e-bc452735264f";
const KOEN_ID = "30293370-861c-4308-ae99-fb3cae6dc71f";
const MATSUYAMAJO_ID = "7291b8ab-bccc-4bb5-8f88-e417ebc8b2d5";

function utc(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const DAIHO_MEMO_BEFORE =
  "四国霊場の第44番、88ヶ所のちょうど半分にあたることから「中札所」とも呼ばれる寺です。寺伝によれば、百済から渡ってきた聖僧が携えていた十一面観音像がこの山中に安置されたのが始まりで、大宝元年(701)、安芸国から来た明神右京・隼人の兄弟がこれを見つけて草庵を建てたと伝わります。文武天皇の勅命により堂宇が建てられ、当時の元号「大宝」にちなんで寺号としたとされています。久寿2年(1155)、天正年間(1573〜1592)の長宗我部元親の兵火、明治7年(1874)と、たびたび火災に見舞われながらもそのつど再建されてきました。仁王門の金剛力士像は久万高原町の指定文化財です。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const DAIHO_MEMO_AFTER =
  "松山駅に10時半ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約43分。四国霊場の第44番、88ヶ所のちょうど半分にあたることから「中札所」とも呼ばれる寺です。寺伝によれば、百済から渡ってきた聖僧が携えていた十一面観音像がこの山中に安置されたのが始まりで、大宝元年(701)、安芸国から来た明神右京・隼人の兄弟がこれを見つけて草庵を建てたと伝わります。文武天皇の勅命により堂宇が建てられ、当時の元号「大宝」にちなんで寺号としたとされています。仁平2年(1152)の全焼、天正年間(1573〜1592)の兵火、明治7年(1874)の火災と、たびたび見舞われながらもそのつど再建されてきました。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const IWAYA_MEMO_BEFORE =
  "四国霊場の第45番、山全体を本尊とする山岳霊場です。弘仁6年(815)、霊地を求めて山中に分け入った弘法大師が、法華仙人という女性の行者に出会い、この山を譲り受けて開いたと伝わります。向かって右の金剛界峰、左の胎蔵界峰と呼ばれる荒々しい岩峰に挟まれ、お堂が巨岩の中腹にはめ込まれるように建つ姿は、四国霊場のなかでも際立った景観です。大師堂は大正9年(1920)の建立で、西洋建築の意匠を取り入れた近代仏堂として国の重要文化財に指定されています。山門から本堂までは石段と坂道が続き、「遍路ころがし」と呼ばれる急な参道のため、歩きやすい靴で時間に余裕を持ってお参りしましょう。奥の院には鎖場・梯子を使う修行の場もありますが、一般の参拝では立ち入りません。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const IWAYA_MEMO_AFTER =
  "四国霊場の第45番、山全体を本尊とする山岳霊場です。弘仁6年(815)、霊地を求めて山中に分け入った弘法大師に、法華仙人という女性の行者がこの山を献上したと伝わります。荒々しい岩峰に挟まれ、お堂が巨岩の中腹にはめ込まれるように建つ姿は、四国霊場のなかでも際立った景観です。大師堂は大正9年(1920)の再建で、西洋建築の意匠を取り入れた近代仏堂として国の重要文化財に指定されています。本堂までは石段の上りが続くので、歩きやすい靴で、足もとに気をつけて歩きましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const JORURI_MEMO_BEFORE =
  "四国霊場の第46番、久万高原の山を下りて松山市街に入って最初の札所です。和銅元年(708)、行基が薬師如来を本尊として堂宇を建てたのが始まりと伝わり、大同2年(807)には弘法大師がこの寺を再興したとも伝えられています。室町時代末期に武将・平岡通倚が伽藍を整え、正徳5年(1715)の山火事で焼失したのち、天明5年(1785)に住職・堯音が復興しました。境内から続く遍路道は「伊予遍路道 浄瑠璃寺道」として国の史跡に指定されています。樹齢600年を超えるというイブキビャクシン3本は松山市の天然記念物で、牡丹や蓮の花も楽しめます。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const JORURI_MEMO_AFTER =
  "四国霊場の第46番、久万高原の山を下りて松山市街に入って最初の札所です。和銅元年(708)、行基が薬師如来を本尊として堂宇を建てたのが始まりと伝わり、大同2年(807)には弘法大師がこの寺を再興したとも伝えられています。室町時代末期に武将・平岡道倚が寺塔を再興し、正徳5年(1715)の山火事で焼失したのち、天明5年(1785)に住職・堯音が復興しました。境内から続く遍路道は「伊予遍路道 浄瑠璃寺道」として国の史跡に指定されています。樹齢1,000年ともいわれるイブキビャクシンは松山市の天然記念物です。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const YASAKA_MEMO_BEFORE =
  "四国霊場の第47番、46番浄瑠璃寺のすぐ近くに立つ寺です。大宝元年(701)、役行者が開き、伊予の国司・越智玉興が文武天皇の勅願で堂宇を建てたと伝わります。8つの坂を切り開いて建てられたことが寺名の由来とされています。鎌倉時代後期には熊野権現信仰の中心地として12の坊と48の末寺を持つ大寺院でしたが、天正年間の兵火で焼失し、現在の本堂は昭和47年(1972)に着工、昭和59年(1984)に完成したものです。山門は屋根付きの橋のような珍しい造りで、天井に極楽図が描かれています。境内の閻魔堂には極楽と地獄を描いた仏画が納められ、極楽往生を願うお札を授与しています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。この日は、道後温泉周辺の宿に泊まりましょう。";
const YASAKA_MEMO_AFTER =
  "四国霊場の第47番、46番浄瑠璃寺のすぐ近くに立つ寺です。大宝元年(701)、役行者が開き、伊予の国司・越智玉興が文武天皇の勅願で堂宇を建てたと伝わります。坂道を切り開いて建てたことが寺名の由来とされています。かつては熊野権現信仰の中心地として12の坊と48の末寺を持つ大寺院でしたが、天正年間の兵火で焼失し、現在の本堂はのちに再建されたものです。境内の閻魔堂には「極楽の途」「地獄の途」があり、極楽と地獄を描いた仏画が納められています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。この日は、道後温泉周辺の宿に泊まりましょう。";

const SAIRIN_MEMO_BEFORE =
  "四国霊場の第48番です。天平13年(741)、聖武天皇の勅願により行基が国司・越智玉純とともに一宮の別当寺として堂宇を建てたのが始まりと伝わり、大同2年(807)に弘法大師が現在地へ移したとされています。寛永年間(1624〜1644)の火災で堂塔を焼失したのち、元禄13年(1700)に松山藩主・松平定直らの支援で一部が再建され、宝永4年(1707)に本堂・鐘楼堂が再興されました。大師堂・仁王門は江戸時代末期に復興されています。奥の院「杖ノ淵」は、日照りに苦しむ人々のために弘法大師が持っていた杖で地面を突いたところ清水が湧き出たと伝わる湧水地で、今も水をたたえています。境内には福授地蔵菩薩も祀られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const SAIRIN_MEMO_AFTER =
  "宿から、車で14分ほど。四国霊場の第48番です。天平13年(741)、聖武天皇の勅願により行基が国司・越智玉純とともに一宮の別当寺として堂宇を建てたのが始まりと伝わり、大同2年(807)に弘法大師が現在地へ移したとされています。寛永年間(1624〜1644)の火災で堂塔を焼失したのち、元禄13年(1700)に松山藩主・松平壱岐守らの支援で一部が再建され、宝永4年(1707)に本堂・鐘楼堂が再興されました。大師堂・仁王門は江戸時代末期に復興されています。寺の西南300mにある「杖の淵」は、日照りに苦しむ人々のために弘法大師が持っていた杖で地面を突いたところ清水が湧き出たと伝わる遺跡とされ、昭和60年(1985)に全国の名水百選にも選ばれました。境内には福授地蔵も祀られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const JODO_MEMO_BEFORE =
  "四国霊場の第49番です。天平勝宝年間(749〜757)、孝謙天皇の勅願により行基が刻んだ釈迦如来像を本尊として開いたと伝わります。平安時代中期、「南無阿弥陀仏」の念仏を広めた空也上人が天徳年間(957〜960)にこの寺に滞在し、布教にあたったと伝えられています。本堂は文明年間(1469〜1487)に伊予の豪族・河野通宣が再建したもので、国の重要文化財です。なかでも寺宝の木造空也上人立像は、鉦を打ちながら「南無阿弥陀仏」の6文字が小さな仏の姿になって口から現れる様子を表した鎌倉時代の彫刻の名品として知られ、国の重要文化財に指定されています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const JODO_MEMO_AFTER =
  "四国霊場の第49番です。天平勝宝年間(749〜757)、孝謙天皇の勅願によって恵明上人が開いたと伝わり、本尊の釈迦如来像は行基が刻んだとされています。平安時代中期、「南無阿弥陀仏」の念仏を広めた空也上人が天徳年間(957〜960)にこの寺に滞在し、布教にあたったと伝えられています。本堂は文明年間(1469〜1487)に伊予の豪族・河野道宣が再建したもので、国の重要文化財です。なかでも寺宝の木造空也上人立像は、鉦を打ちながら念仏を唱える口から六体の阿弥陀小化仏が現れる姿を表した鎌倉時代の彫刻の名品として知られ、国の重要文化財に指定されています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const HANTA_MEMO_BEFORE =
  "四国霊場の第50番です。天平勝宝年間(749〜757)、孝謙天皇の勅願により行基が「光明寺」として開いたと伝わり、のちにこの地を訪れた弘法大師が修行し、現在の寺名に改めたとされています。源頼義による再興を経て、江戸時代には徳川4代将軍・家綱の念持仏であった歓喜天像を祀ったことから将軍家の帰依を受け、最盛期には66の坊と100余りの末寺を持つ大寺院になりました。歓喜天をまつる聖天堂は平成18年(2006)に再建され、商売繁盛を願う人々の信仰を集めています。境内から続く「伊予遍路道」は、令和6年(2024)に国の史跡に追加指定されました。桜や藤、紅葉の名所としても知られ、境内の高台からは松山城や瀬戸内海を望むことができます。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const HANTA_MEMO_AFTER =
  "四国霊場の第50番です。天平勝宝年間(749〜757)、孝謙天皇の勅願によって行基が開いたと伝わります。源頼義による再興を経て、江戸時代には徳川4代将軍・家綱の念持仏であった歓喜天像を祀ったことから将軍家の帰依を受け、最盛期には36の坊と100余りの末寺を持つ大寺院になりました。歓喜天をまつる歓喜天堂は、商売繁盛を願う人々の信仰を集めています。境内の高台からは松山城や瀬戸内海を望むことができます。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const ISHITE_MEMO_BEFORE =
  "四国霊場の第51番、四国遍路のなかでも見どころの多い寺として知られています。神亀5年(728)、伊予国の太守・越智玉純が熊野十二社権現を祀り、翌年、行基が薬師如来を本尊として開いたと伝わります。鎌倉時代末期の文保2年(1318)、河野通継が建てた仁王門は、四国霊場のなかで数少ない国宝の一つです。本堂・三重塔・訶梨帝母天堂・鐘楼・護摩堂など、多くの建物が国の重要文化財に指定されており、四国霊場のなかでも指定文化財の点数がとりわけ多い寺として知られています。寛平4年(892)、寺の名を「石手寺」に改めたいわれとして「衛門三郎」の伝説が伝わります。強欲だった衛門三郎が托鉢の弘法大師を追い返したことを悔い、大師に会ってわびようと四国を巡ったと伝わります。のちに伊予の国司の家に生まれた子が「衛門三郎」と刻まれた石を握っていたことから、寺の名を改めたという言い伝えで、今も四国遍路の始まりを語る物語として親しまれています。本堂裏から大師堂裏へ抜ける「マントラ洞窟」は、金剛界・胎蔵界の曼荼羅の世界を表した全長約160mの洞窟で、内部は暗く段差もあるため、足もとに気をつけて歩きましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const ISHITE_MEMO_AFTER =
  "四国霊場の第51番です。神亀5年(728)、伊予国の豪族・越智玉純が熊野12社権現を祀り、翌年、行基が薬師如来を本尊として開いたと伝わります。文保2年(1318)に建てられた仁王門は、国宝に指定されています。境内のほとんどの堂塔が、国宝や国の重要文化財に指定されています。寛平4年(892)、寺の名を「石手寺」に改めたいわれとして「衛門三郎」の伝説が伝わります。強欲だった衛門三郎が托鉢の弘法大師を追い返したことを悔い、大師に会ってわびようと四国を巡ったと伝わります。のちに河野家に生まれた子が「衛門三郎再来」と書かれた石を握っていたことから、寺の名を改めたという言い伝えで、今も四国遍路の始まりを語る物語として親しまれています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const DOGO_MEMO_BEFORE =
  "明治27年(1894)に建てられた木造3階建ての共同浴場で、平成6年(1994)、現役の公衆浴場としては全国で初めて国の重要文化財に指定されたとされます。平成31年(2019)から営業を続けながらの保存修理工事が行われ、令和6年(2024)に全館での営業を再開しています。明治28年(1895)、松山中学校の英語教師として赴任した夏目漱石がこの湯に通い、その体験をもとに書いた小説「坊っちゃん」によって全国に知られるようになりました。3階には、漱石が正岡子規と過ごしたと伝わる「坊っちゃんの間」も残されています。周辺の商店街には食事処が立ち並んでおり、ここで昼食にしましょう。";
const DOGO_MEMO_AFTER =
  "明治27年(1894)に建てられた共同浴場で、平成6年(1994)、現役の公衆浴場としては全国で初めて国の重要文化財に指定されたとされます。平成31年(2019)から営業を続けながらの保存修理工事が行われ、令和6年(2024)に全館での営業を再開しています。明治28年(1895)、松山中学校の英語教師として赴任した夏目漱石がこの湯を訪れ、のちに書いた小説「坊っちゃん」によって全国に知られるようになりました。3階には、漱石が正岡子規と過ごしたと伝わる「坊っちゃんの間」も残されています。周辺の商店街には食事処が立ち並んでおり、ここで昼食にしましょう。";

const LUNCH_KUMA_MEMO = "大寶寺から、車でおよそ8分、久万高原町の国道沿いに着きます。このあたりで昼食にしましょう。";

const KOEN_MEMO_BEFORE =
  "14世紀前半から16世紀後半にかけて、伊予の守護・河野氏がおよそ250年にわたって居城とした湯築城の跡地です。発掘調査にもとづいて復元された武家屋敷が園内に立ち並び、当時の暮らしぶりをうかがうことができます。平成14年(2002)に国の史跡に指定され、日本100名城にも選ばれています。春には桜の名所としてもにぎわいます。";
const KOEN_MEMO_AFTER =
  "中世の伊予国の守護・河野氏が、14世紀前半から16世紀末まで居城とした湯築城の跡です。発掘の成果をもとに間取りを推定し、当時の工法で復元した武家屋敷が園内に立ち並び、当時の暮らしぶりをうかがうことができます。平成14年(2002)に国の史跡に指定され、日本100名城にも選ばれています。";

const MATSUYAMAJO_MEMO_BEFORE =
  "伊予松山藩の初代藩主・加藤嘉明が、慶長7年(1602)から約25年かけて築いた城です。日本に12しかない「現存天守」の一つで、野原櫓・乾櫓など21棟が国の重要文化財に指定されています。天明4年(1784)に落雷で焼失した天守は、江戸時代末期に再建されました。山麓と天守のある山頂を結ぶロープウェイ・リフトに乗って登りましょう。四国霊場の巡礼はここでいったん区切りとなり、次にお参りするのは52番太山寺です。見学を終えたら、帰路につきましょう。";
const MATSUYAMAJO_MEMO_AFTER =
  "伊予松山藩の初代藩主・加藤嘉明が、慶長7年(1602)から約25年かけて築いた城です。日本に12しかない「現存天守」の一つで、野原櫓・乾櫓など21棟が国の重要文化財に指定されています。天明4年(1784)に落雷で焼失した天守は、江戸時代末期に再建されました。駐車場からロープウェイ乗り場まで歩いて約2分、ロープウェイは10分おきの運行です。山頂の長者ヶ平から天守入口までは、歩いて約10分かかります。四国霊場の巡礼はここでいったん区切りとなり、次にお参りするのは52番太山寺です。見学を終えたら、歩いて長者ヶ平まで戻り、ロープウェイで下りて、車で松山駅へ戻り(約12分)、車を返しましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { status: true, title: true } });
  if (it.status !== "pending") throw new Error(`status=${it.status}、pendingではありません`);
  console.log(`[OK] ${it.title} (status=${it.status})`);

  const memoChecks: [string, string, string][] = [
    [DAIHO_ID, "大寶寺", DAIHO_MEMO_BEFORE],
    [IWAYA_ID, "岩屋寺", IWAYA_MEMO_BEFORE],
    [JORURI_ID, "浄瑠璃寺", JORURI_MEMO_BEFORE],
    [YASAKA_ID, "八坂寺", YASAKA_MEMO_BEFORE],
    [SAIRIN_ID, "西林寺", SAIRIN_MEMO_BEFORE],
    [JODO_ID, "浄土寺", JODO_MEMO_BEFORE],
    [HANTA_ID, "繁多寺", HANTA_MEMO_BEFORE],
    [ISHITE_ID, "石手寺", ISHITE_MEMO_BEFORE],
    [DOGO_ID, "道後温泉本館", DOGO_MEMO_BEFORE],
    [KOEN_ID, "道後公園", KOEN_MEMO_BEFORE],
    [MATSUYAMAJO_ID, "松山城", MATSUYAMAJO_MEMO_BEFORE],
  ];
  for (const [id, name, before] of memoChecks) {
    const s = await prisma.spot.findUniqueOrThrow({ where: { id }, select: { memo: true } });
    if (s.memo !== before) {
      console.log(`\n[ずれ] ${name} の今のmemo:\n${s.memo}`);
      throw new Error(`${name} のmemoが想定と違います。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前のmemoはすべて想定どおりです");

  const PREVIEW = [
    { day: 1, orderNo: 1, name: "大寶寺", time: "11:28", stay: 60, legs: "-", memo: DAIHO_MEMO_AFTER },
    { day: 1, orderNo: 2, name: "久万高原町で昼食", time: "12:36", stay: 40, legs: "car/8", memo: LUNCH_KUMA_MEMO },
    { day: 1, orderNo: 3, name: "岩屋寺", time: "13:31", stay: 90, legs: "car/15", memo: IWAYA_MEMO_AFTER },
    { day: 1, orderNo: 4, name: "浄瑠璃寺", time: "15:42", stay: 35, legs: "car/41", memo: JORURI_MEMO_AFTER },
    { day: 1, orderNo: 5, name: "八坂寺", time: "16:25", stay: 30, legs: "car/8", memo: YASAKA_MEMO_AFTER },
    { day: 2, orderNo: 1, name: "西林寺", time: "09:00", stay: 45, legs: "-", memo: SAIRIN_MEMO_AFTER },
    { day: 2, orderNo: 2, name: "浄土寺", time: "09:54", stay: 55, legs: "car/9", memo: JODO_MEMO_AFTER },
    { day: 2, orderNo: 3, name: "繁多寺", time: "10:58", stay: 40, legs: "car/9", memo: HANTA_MEMO_AFTER },
    { day: 2, orderNo: 4, name: "石手寺", time: "11:48", stay: 60, legs: "car/10", memo: ISHITE_MEMO_AFTER },
    { day: 2, orderNo: 5, name: "道後温泉本館", time: "12:57", stay: 55, legs: "car/9", memo: DOGO_MEMO_AFTER },
    { day: 2, orderNo: 6, name: "道後公園", time: "14:03", stay: 40, legs: "walk/11", memo: KOEN_MEMO_AFTER },
    { day: 2, orderNo: 7, name: "松山城", time: "15:24", stay: 66, legs: "car/9+walk/2+other/30", memo: MATSUYAMAJO_MEMO_AFTER },
  ];
  console.log("\n[最終時刻(確認用)]");
  for (const p of PREVIEW) {
    console.log(`\nDay${p.day} [${p.orderNo}] ${p.name} 着:${p.time} 滞在:${p.stay}分 区間:${p.legs}`);
    console.log(`  memo: ${p.memo}`);
  }
  console.log("  1日目終わり: 16:55 / 2日目終わり: 16:30");
  console.log("  松山城→東雲口の帰り: 徒歩10分+ロープウェイ(10分おき)で下山。17:30閉館まで余裕あり(決まり65)");
  console.log("  seasons: spring, summer, autumn (冬を外す。理由は松山城天守の冬季閉館16:30)");

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  await prisma.$transaction(async (tx) => {
    // 削除
    await tx.spot.delete({ where: { id: KUMA_MUSEUM_ID } });
    await tx.spot.delete({ where: { id: TSUENOBUCHI_ID } });

    // 季節から冬を外す
    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { seasons: ["spring", "summer", "autumn"] } });

    // 仮のorderNoへ退避
    await tx.spot.update({ where: { id: LUNCH1_ID }, data: { orderNo: 900 } });
    await tx.spot.update({ where: { id: IWAYA_ID }, data: { orderNo: 901 } });
    await tx.spot.update({ where: { id: JORURI_ID }, data: { orderNo: 902 } });
    await tx.spot.update({ where: { id: YASAKA_ID }, data: { orderNo: 903 } });
    await tx.spot.update({ where: { id: JODO_ID }, data: { orderNo: 904 } });
    await tx.spot.update({ where: { id: HANTA_ID }, data: { orderNo: 905 } });
    await tx.spot.update({ where: { id: ISHITE_ID }, data: { orderNo: 906 } });
    await tx.spot.update({ where: { id: DOGO_ID }, data: { orderNo: 907 } });
    await tx.spot.update({ where: { id: KOEN_ID }, data: { orderNo: 908 } });
    await tx.spot.update({ where: { id: MATSUYAMAJO_ID }, data: { orderNo: 909 } });

    // 1日目 本登録
    await tx.spot.update({ where: { id: DAIHO_ID }, data: { visitTime: utc(11, 28), memo: DAIHO_MEMO_AFTER } });
    await tx.spot.update({
      where: { id: LUNCH1_ID },
      data: { orderNo: 2, name: "久万高原町で昼食", lat: 33.6595998, lng: 132.8998823, visitTime: utc(12, 36), memo: LUNCH_KUMA_MEMO },
    });
    await tx.spotTransitLeg.update({ where: { id: "7a4c8eb7-1bc8-4516-9f33-75a1e05063e4" }, data: { transitDurationMin: 8 } });

    await tx.spot.update({ where: { id: IWAYA_ID }, data: { orderNo: 3, visitTime: utc(13, 31), memo: IWAYA_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "cf442e62-a95b-4a29-a609-53bacbc0563a" }, data: { transitDurationMin: 15 } });

    await tx.spot.update({ where: { id: JORURI_ID }, data: { orderNo: 4, visitTime: utc(15, 42), stayDurationMin: 35, memo: JORURI_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "91573e0d-3fb3-4209-a289-08bece1c7412" }, data: { transitDurationMin: 41 } });

    await tx.spot.update({ where: { id: YASAKA_ID }, data: { orderNo: 5, visitTime: utc(16, 25), stayDurationMin: 30, memo: YASAKA_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "d1e05521-3d20-4f7d-bbc2-26b15196c389" }, data: { transitDurationMin: 8 } });

    // 2日目 本登録
    await tx.spot.update({ where: { id: SAIRIN_ID }, data: { memo: SAIRIN_MEMO_AFTER } }); // 時刻不変(9:00/45分)

    await tx.spot.update({ where: { id: JODO_ID }, data: { orderNo: 2, visitTime: utc(9, 54), memo: JODO_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "5ac62b8b-8c2c-49a9-ba92-ab922cb27516" }, data: { transitDurationMin: 9 } });

    await tx.spot.update({ where: { id: HANTA_ID }, data: { orderNo: 3, visitTime: utc(10, 58), memo: HANTA_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "de009937-6044-4efc-873a-de5d989ceea2" }, data: { transitDurationMin: 9 } });

    await tx.spot.update({ where: { id: ISHITE_ID }, data: { orderNo: 4, visitTime: utc(11, 48), memo: ISHITE_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "36d2d460-ea3e-45a5-af38-fbc2991f3736" }, data: { transitDurationMin: 10 } });

    await tx.spot.update({ where: { id: DOGO_ID }, data: { orderNo: 5, visitTime: utc(12, 57), memo: DOGO_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "4ad22584-6f0a-4eb1-948a-069821b1e463" }, data: { transitDurationMin: 9 } });

    await tx.spot.update({ where: { id: KOEN_ID }, data: { orderNo: 6, visitTime: utc(14, 3), memo: KOEN_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "2a8715c7-5a23-410b-b9b6-faf0e440859e" }, data: { transitDurationMin: 11 } });

    await tx.spot.update({ where: { id: MATSUYAMAJO_ID }, data: { orderNo: 7, visitTime: utc(15, 24), stayDurationMin: 66, memo: MATSUYAMAJO_MEMO_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: "bac5f7f9-585c-4561-9d00-a2f869cd41f3" }, data: { transitMode: "car", transitDurationMin: 9 } });
    await tx.spotTransitLeg.create({ data: { spotId: MATSUYAMAJO_ID, orderNo: 2, transitMode: "walk", transitDurationMin: 2 } });
    await tx.spotTransitLeg.create({ data: { spotId: MATSUYAMAJO_ID, orderNo: 3, transitMode: "other", transitDurationMin: 30 } });
  });

  console.log("\n書き込みました。");
}

main().finally(() => prisma.$disconnect());
