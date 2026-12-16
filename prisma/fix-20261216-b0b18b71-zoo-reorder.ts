/**
 * 公開中「秩父神社と長瀞ライン下り、定番の秩父を巡る日帰りプラン」(b0b18b71)の
 * まとめ直し案・第2版(内容確認1の2026-12-16指摘4点+法務2の指摘1点+企画運営の季節判断を
 * すべて反映。確認モードのみ。内容確認1・法務2の両方のOKのあと、企画運営が確認して
 * --commitする)。
 *
 * 第1版からの変更点:
 * 【内容確認1指摘①】宝登山神社→小動物公園の移動に、神社からロープウェイ山麓駅までの
 *   徒歩が入っていなかった(第1版は「ロープウェイ+徒歩」をother12分とまとめていたが、
 *   実際は 神社→山麓駅(301m) の徒歩が別にある)。OSM(宝登山神社 node 2507884961、
 *   山麓駅 node 14218830310、山頂駅 node 14218830306)の座標で routed-foot 実測し、
 *   3区間に分ける: walk5分(神社→山麓駅、301m→ceil(301/75)=5)+other5分(ロープウェイ、
 *   公式 https://hodosan-ropeway.co.jp/zoo/ 「山頂駅から徒歩7分」と並ぶ案内「約5分」)+
 *   walk7分(山頂駅→小動物公園、500m→ceil(500/75)=7)=合計17分
 * 【内容確認1指摘②】短すぎる車区間3つを、itinerary-rules.md 413行の決まり
 *   (目安=道のりの時間+駐車5分、ceil(測定分)+5)で直す(OSRM car で実測、
 *   wt-plan-c-run/admin-site/prisma/measure-route.ts で自分でも再測定し確認):
 *   - 秩父まつり会館→羊山公園: 1828m・3.8分→ceil(3.8)+5=9分(もとは7分)
 *   - 羊山公園→長瀞岩畳: 14825m・14.8分→ceil(14.8)+5=20分(もとは15分)
 *   - 長瀞ライン下り→宝登山神社: 648m・1.3分→ceil(1.3)+5=7分(もとは5分)
 *   (秩父神社→会館の3→7分、岩畳→ライン下りの8→7分は第1版のとおりで、内容確認1も確認済み)
 * 【内容確認1指摘③】上の直しで一日が合計14分ほど後ろにずれ、宝登山山頂の滞在70分の
 *   ままだと出発16:50(旧版)→17:04相当になり、ロープウェイ最終(下記)に間に合わない
 *   おそれがあった。山頂の滞在を70分→30分に短くし、出発を16:24にする(滞在を短くする
 *   対応で、時間を延ばして帳尻を合わせる対応ではない)。
 *   ロープウェイの時刻は公式サイトの運行時刻表(https://hodosan-ropeway.co.jp/information/
 *   #timetable。HTMLの<table>で直接確認。画像ではなくテキストの表で、平日・土休日とも
 *   同じ時刻で、始発9:40〜10:00以降15分おき〜最終17:00)。季節による違いの記載はこの表には
 *   なく、「臘梅期・春・夏休み・紅葉期等含む期間は土休日時刻で運転」という注記があるのみ
 *   (もともと平日=土休日と同じ時刻なので実質差はない)。よって春・夏・秋とも最終は17:00。
 *   山頂(新しい出発16:24)から山頂駅までは335m→ceil(335/75)=5分(自分で実測)。
 *   16:24+5=16:29駅着で、最終17:00まで31分の余裕がある。
 * 【内容確認1指摘④】最後の行き先(宝登山山頂)の閉じの文に、山頂駅まで歩く分数を入れる。
 * 【法務2指摘】小動物公園メモの「ふれあい広場では、放し飼いにされているヒツジやヤギと
 *   間近にふれあえます。」は公式のどのページにも出典がないため、公式の表現
 *   (https://hodosan-ropeway.co.jp/zoo/ 「ニホンザルやホンシュウジカなどの動物たちに
 *   エサやり体験ができるほか、ウサギなどの小動物たちとふれあうことができ」、施設案内の
 *   「猿・鹿・ウサギなどの小動物がいる」)に直す。エサやり体験・おやつの値段には触れず、
 *   公式の「入園時のご注意」の一文「決められたおやつ以外の食べ物を、動物にあげないように
 *   しましょう。」を加える。
 * 【企画運営判断・季節】長瀞ライン下りは例年3月上旬〜12月上旬のみの運航(冬季は別サービス
 *   「冬季限定こたつ舟」)のため、このしおりの季節タグから「冬」を外す(seasons:
 *   spring/summer/autumn/winter → spring/summer/autumn)。冬にしか出ない文は
 *   見当たらなかった(梅園・ロウバイ園は冬〜早春に咲く花の名所だが、メモの文は「広がります」
 *   という施設の説明で、見ごろの時期を主張していないため、春・夏・秋のままでも問題ない)。
 *   小動物公園の営業時間(10:00〜16:00、入園券発売は閉園30分前)は季節により変わる場合が
 *   あると公式にあるが、具体的な季節ごとの時刻は公式サイトに記載がなく、通常の時間として
 *   公式に案内されている10:00〜16:00を基準にする(新しい到着15:02・出発15:47はどちらも
 *   範囲内で、最終入園15:30にも間に合う)。
 *
 * 【時刻の計算(最終版)】
 *   1 秩父神社 09:30(滞在40、変更なし) → walk7分(旧3分)
 *   2 秩父まつり会館 10:17(滞在35、変更なし、旧10:13) → car9分(旧7分)
 *   3 羊山公園 11:01(滞在40、変更なし、旧10:55) → car20分(旧15分)
 *   4 長瀞岩畳 12:01(滞在70、変更なし、旧11:50) → car7分(旧8分、変更なし)
 *   5 長瀞ライン下り 13:18(滞在50、変更なし、旧13:08) → car7分(旧5分)
 *   6 宝登山神社 14:15(滞在30、変更なし、旧14:03) → walk5分+other5分+walk7分=17分
 *   7 宝登山小動物公園 15:02(滞在45、変更なし。旧は8番目で15:58) → walk7分(変更なし)
 *   8 宝登山山頂 15:54(滞在70→30に短縮、旧は7番目で14:43)
 *   終わり 16:24(日帰りの終わり15:00〜17:00の範囲内。ロープウェイ最終17:00まで余裕あり)
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261216-b0b18b71-zoo-reorder.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261216-b0b18b71-zoo-reorder.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "b0b18b71-d709-4122-a5ed-effd5296f6a3";

const SANCHO_SPOT_ID = "34a0faf8-6716-42ec-b0c3-3891ec8b9bc6"; // 宝登山山頂
const ZOO_SPOT_ID = "6433e0bd-e4bd-42ce-8ab1-257123c14c0c"; // 宝登山小動物公園
const SANCHO_LEG_ID = "fa10ba26-363d-4c17-9d5c-c8b3d98e4898";
const ZOO_LEG_ID = "c780b1ce-2099-4a07-a187-cf3ee338bbd6";
const CHICHIBU_MATSURI_LEG_ID = "20912969-761d-4ba9-86c7-c2ca4e70e2f2";
const LINE_KUDARI_LEG_ID = "1d4ec6ec-c2a2-4d23-90f2-fa2614205c46";
const YOGIYAMA_LEG_ID = "1e6bc934-9631-4b42-8223-71b62ae0ec2f";
const IWADATAMI_LEG_ID = "18b91b3f-62d5-4153-aa42-aac3b06ca756";
const JINJA_LEG_ID = "ddea6b55-1953-4d83-86aa-b562dac2a34a";

const T = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "null");

// メモは全文を書きかえる(from=本番の現在の全文と完全一致することを確かめてから置きかえる)
const MEMOS = [
  {
    spotId: "ebeefe69-2b1a-4aeb-acdb-7d14fd606820",
    name: "秩父神社",
    from: "秩父鉄道秩父駅前でレンタカーを借りて、今日はまず秩父神社から始まります。秩父駅から徒歩3分ほど、崇神天皇の時代、知知夫国造に任じられた知知夫彦命が、祖神をまつったのが始まりと伝えられる、知知夫国の総鎮守です。中世以降は妙見信仰と結びつき、「秩父大宮妙見宮」として長く信仰を集めてきました。現在の社殿は江戸時代に徳川家康の寄進によって建てられたもので、名工・左甚五郎の作と伝わる「つなぎの龍」の彫刻も見どころです。今も多くの人が参拝に訪れる祈りの場です。静かに、敬意をもってお参りしましょう。この後は、歩いておよそ3分、秩父まつり会館へ向かいましょう。",
    to: "秩父鉄道秩父駅前でレンタカーを借りて、今日はまず秩父神社から始まります。秩父駅から徒歩3分ほど、崇神天皇の時代、知知夫国造に任じられた知知夫彦命が、祖神をまつったのが始まりと伝えられる、知知夫国の総鎮守です。中世以降は妙見信仰と結びつき、「秩父大宮妙見宮」として長く信仰を集めてきました。現在の社殿は江戸時代に徳川家康の寄進によって建てられたもので、名工・左甚五郎の作と伝わる「つなぎの龍」の彫刻も見どころです。今も多くの人が参拝に訪れる祈りの場です。静かに、敬意をもってお参りしましょう。この後は、歩いておよそ7分、秩父まつり会館へ向かいましょう。",
  },
  {
    spotId: "6ef19b5f-06b7-4a26-95cd-826096f5655a",
    name: "秩父まつり会館",
    from: "秩父神社から歩いておよそ3分、秩父まつり会館に着きます。昭和59年(1984)に開館した施設で、毎年12月に秩父神社の例祭として行われる秩父夜祭の山車や資料を展示しています。祭りで使われる笠鉾・屋台は国の重要有形民俗文化財、屋台行事と神楽は重要無形民俗文化財に指定されていて、平成28年(2016)にはユネスコ無形文化遺産にも登録されました。実物の山車を間近に見て、祭りの迫力を感じましょう。この後は、車でおよそ7分、羊山公園へ向かいましょう。",
    to: "秩父神社から歩いておよそ7分、秩父まつり会館に着きます。昭和59年(1984)に開館した施設で、毎年12月に秩父神社の例祭として行われる秩父夜祭の山車や資料を展示しています。祭りで使われる笠鉾・屋台は国の重要有形民俗文化財、屋台行事と神楽は重要無形民俗文化財に指定されていて、平成28年(2016)にはユネスコ無形文化遺産にも登録されました。実物の山車を間近に見て、祭りの迫力を感じましょう。この後は、車でおよそ9分、羊山公園へ向かいましょう。",
  },
  {
    spotId: "c5ac3438-7b5f-4f9d-b658-ac85eea491fa",
    name: "羊山公園",
    from: "秩父まつり会館から車でおよそ7分、羊山公園に着きます。武甲山から北へ延びる丘陵にある公園で、「羊山」の名は、戦前にここに県の綿羊種畜場が置かれていたことに由来します。その歴史にちなんだ「ふれあい牧場」では、今も羊を間近に見ることができます。羊にふれるときは、やさしく接し、ふれたあとは手を洗いましょう。見晴しの丘からは、武甲山と秩父の市街地を一望できます。春には、丘の一面が芝桜で彩られます。この後は、車でおよそ15分、長瀞岩畳へ向かいましょう。",
    to: "秩父まつり会館から車でおよそ9分、羊山公園に着きます。武甲山から北へ延びる丘陵にある公園で、「羊山」の名は、戦前にここに県の綿羊種畜場が置かれていたことに由来します。その歴史にちなんだ「ふれあい牧場」では、今も羊を間近に見ることができます。羊にふれるときは、やさしく接し、ふれたあとは手を洗いましょう。見晴しの丘からは、武甲山と秩父の市街地を一望できます。春には、丘の一面が芝桜で彩られます。この後は、車でおよそ20分、長瀞岩畳へ向かいましょう。",
  },
  {
    spotId: "575676e3-882c-450a-8d3b-f25687406526",
    name: "長瀞岩畳",
    from: "羊山公園から車でおよそ15分、長瀞岩畳に着きます。荒川の川岸に広がる、畳を敷き詰めたような平らな岩肌が特徴的なこの景勝地は、結晶片岩と呼ばれる岩石が、長い年月をかけて川の流れに磨かれてできたものです。明治時代から地質学者たちの研究対象となってきたことから「日本地質学発祥の地」ともいわれ、大正13年(1924)には国の名勝及び天然記念物に指定されました。岩肌は滑りやすい場所もあるので、水ぎわには近づきすぎないようにしましょう。岩畳沿いには食事処が並んでいるので、ここで昼食にしましょう。この後は、車でおよそ8分、長瀞ライン下りの乗船場へ向かいましょう。",
    to: "羊山公園から車でおよそ20分、長瀞岩畳に着きます。荒川の川岸に広がる、畳を敷き詰めたような平らな岩肌が特徴的なこの景勝地は、結晶片岩と呼ばれる岩石が、長い年月をかけて川の流れに磨かれてできたものです。明治時代から地質学者たちの研究対象となってきたことから「日本地質学発祥の地」ともいわれ、大正13年(1924)には国の名勝及び天然記念物に指定されました。岩肌は滑りやすい場所もあるので、水ぎわには近づきすぎないようにしましょう。岩畳沿いには食事処が並んでいるので、ここで昼食にしましょう。この後は、車でおよそ7分、長瀞ライン下りの乗船場へ向かいましょう。",
  },
  {
    spotId: "c3254dcb-16d1-43a5-b192-e29b4528eab6",
    name: "長瀞ライン下り",
    from: "長瀞岩畳から車でおよそ8分、長瀞ライン下りの乗船場に着きます。乗船したら、先ほど歩いた岩畳を、今度は川の上から眺めます。国の名勝及び天然記念物に指定された長瀞の渓谷を、船頭の巧みな棹さばきで下る舟下りです。穏やかな流れでのんびりと景色を楽しめる区間もあれば、岩にせき止められた急流でしぶきを浴びるスリリングな区間もあり、変化に富んだ渓谷美を味わえます。船頭の指示に従い、救命胴衣を着けましょう。急流ではしぶきを浴びることもあるので、濡れてもよい服装がおすすめです。この後は、車でおよそ5分、宝登山神社へ向かいましょう。",
    to: "長瀞岩畳から車でおよそ7分、長瀞ライン下りの乗船場に着きます。乗船したら、先ほど歩いた岩畳を、今度は川の上から眺めます。国の名勝及び天然記念物に指定された長瀞の渓谷を、船頭の巧みな棹さばきで下る舟下りです。穏やかな流れでのんびりと景色を楽しめる区間もあれば、岩にせき止められた急流でしぶきを浴びるスリリングな区間もあり、変化に富んだ渓谷美を味わえます。船頭の指示に従い、救命胴衣を着けましょう。急流ではしぶきを浴びることもあるので、濡れてもよい服装がおすすめです。この後は、車でおよそ7分、宝登山神社へ向かいましょう。",
  },
  {
    spotId: "01ca0e9e-59c5-449b-92d4-899db42bd160",
    name: "宝登山神社",
    from: "長瀞ライン下りの乗船場から車でおよそ5分、宝登山神社に着きます。景行天皇41年(111)、日本武尊が東征の際にこの山で火にあい、道案内をしていた山犬が火を消し止めて尊を救ったという伝承から、もとは「火止山」と呼ばれ、それが「宝登山」になったと伝えられています。神日本磐余彦尊・大山祗神・火産霊神をまつり、火と山の神として信仰を集めています。静かに、敬意をもってお参りしましょう。この後は、宝登山ロープウェイで山頂へ向かいましょう。",
    to: "長瀞ライン下りの乗船場から車でおよそ7分、宝登山神社に着きます。景行天皇41年(111)、日本武尊が東征の際にこの山で火にあい、道案内をしていた山犬が火を消し止めて尊を救ったという伝承から、もとは「火止山」と呼ばれ、それが「宝登山」になったと伝えられています。神日本磐余彦尊・大山祗神・火産霊神をまつり、火と山の神として信仰を集めています。静かに、敬意をもってお参りしましょう。この後は、歩いておよそ5分で宝登山ロープウェイの山麓駅へ行き、ロープウェイに乗って宝登山小動物公園へ向かいましょう。",
  },
  {
    spotId: ZOO_SPOT_ID,
    name: "宝登山小動物公園",
    from: "宝登山山頂から歩いてすぐ、宝登山小動物公園に着きます。ニホンザルやホンシュウジカを見ることができる動物公園で、ふれあい広場では、放し飼いにされているヒツジやヤギと間近にふれあえます。動物にふれるときは、やさしく接し、ふれたあとは手を洗いましょう。長瀞の旅はこれで終わりです。ロープウェイで下り、車を返して、帰りの電車に乗りましょう。",
    to: "宝登山神社のそばから歩いておよそ5分で宝登山ロープウェイの山麓駅に着きます。ロープウェイに乗って山頂駅まで上がり、そこから歩いておよそ7分で、宝登山小動物公園に着きます。ニホンザルやホンシュウジカなどがいる動物公園で、ウサギなどの小動物とふれあうこともできます。動物にふれるときは、やさしく接し、ふれたあとは手を洗いましょう。決められたおやつ以外の食べ物を、動物にあげないようにしましょう。この後は、歩いておよそ7分、宝登山山頂へ向かいましょう。",
  },
  {
    spotId: SANCHO_SPOT_ID,
    name: "宝登山山頂",
    from: "宝登山神社のそばから、宝登山ロープウェイに乗って山頂へ上がります。山頂には、宝登山神社の奥宮や、梅園・ロウバイ園が広がります。晴れた日には、山頂から秩父の山々を見渡せます。奥宮にも、静かに、敬意をもってお参りしましょう。遊歩道は足元が整っていない場所もあるので、歩きやすい靴で気をつけて歩きましょう。この後は、歩いて宝登山小動物公園へ向かいましょう。",
    to: "宝登山小動物公園から歩いておよそ7分で、宝登山山頂に着きます。山頂には、宝登山神社の奥宮や、梅園・ロウバイ園が広がります。晴れた日には、山頂から秩父の山々を見渡せます。奥宮にも、静かに、敬意をもってお参りしましょう。遊歩道は足元が整っていない場所もあるので、歩きやすい靴で気をつけて歩きましょう。この後は、歩いておよそ5分で山頂駅へ戻りましょう。長瀞の旅はこれで終わりです。ロープウェイで下り、車を返して、帰りの電車に乗りましょう。",
  },
];

const TIMES = [
  { spotId: "6ef19b5f-06b7-4a26-95cd-826096f5655a", name: "秩父まつり会館", old: "10:13", neu: [10, 17] as [number, number] },
  { spotId: "c5ac3438-7b5f-4f9d-b658-ac85eea491fa", name: "羊山公園", old: "10:55", neu: [11, 1] as [number, number] },
  { spotId: "575676e3-882c-450a-8d3b-f25687406526", name: "長瀞岩畳", old: "11:50", neu: [12, 1] as [number, number] },
  { spotId: "c3254dcb-16d1-43a5-b192-e29b4528eab6", name: "長瀞ライン下り", old: "13:08", neu: [13, 18] as [number, number] },
  { spotId: "01ca0e9e-59c5-449b-92d4-899db42bd160", name: "宝登山神社", old: "14:03", neu: [14, 15] as [number, number] },
  { spotId: ZOO_SPOT_ID, name: "宝登山小動物公園", old: "15:58", neu: [15, 2] as [number, number] },
  { spotId: SANCHO_SPOT_ID, name: "宝登山山頂", old: "14:43", neu: [15, 54] as [number, number] },
];

async function show(label: string) {
  const days = await prisma.day.findMany({
    where: { itineraryId: ITINERARY_ID },
    orderBy: { dayNumber: "asc" },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  console.log(`  --- ${label}`);
  for (const d of days) {
    let prevEnd: number | null = null;
    for (const s of d.spots) {
      const legSum = s.transitLegs.reduce((a, l) => a + (l.transitDurationMin ?? 0), 0);
      const t = s.visitTime ? s.visitTime.getUTCHours() * 60 + s.visitTime.getUTCMinutes() : null;
      const ok = prevEnd === null || t === null ? "" : prevEnd + legSum === t ? " ✓" : ` ✗(前の終わり+移動=${Math.floor((prevEnd + legSum) / 60)}:${String((prevEnd + legSum) % 60).padStart(2, "0")})`;
      console.log(`  [${d.dayNumber}-${s.orderNo}] ${hm(s.visitTime)}${ok} 滞在${s.stayDurationMin} ${s.name} 移動=${JSON.stringify(s.transitLegs.map((l) => [l.transitMode, l.transitDurationMin]))}`);
      prevEnd = t === null ? null : t + (s.stayDurationMin ?? 0);
    }
    if (prevEnd !== null) console.log(`  終わり ${Math.floor(prevEnd / 60)}:${String(prevEnd % 60).padStart(2, "0")}`);
  }
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const sancho = await prisma.spot.findUniqueOrThrow({ where: { id: SANCHO_SPOT_ID } });
  const zoo = await prisma.spot.findUniqueOrThrow({ where: { id: ZOO_SPOT_ID } });
  if (sancho.orderNo !== 7 || zoo.orderNo !== 8) throw new Error(`順番が想定と違います(山頂=${sancho.orderNo}, 小動物公園=${zoo.orderNo})。書き込みを止めます`);
  if (hm(sancho.visitTime) !== "14:43" || hm(zoo.visitTime) !== "15:58") throw new Error("時刻が想定と違います。書き込みを止めます");
  if (sancho.stayDurationMin !== 70) throw new Error(`山頂の滞在が想定(70)と違います: ${sancho.stayDurationMin}`);
  if (zoo.stayDurationMin !== 45) throw new Error(`小動物公園の滞在が想定(45)と違います: ${zoo.stayDurationMin}`);

  const sanchoLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: SANCHO_LEG_ID } });
  const zooLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: ZOO_LEG_ID } });
  if (sanchoLeg.spotId !== SANCHO_SPOT_ID || sanchoLeg.transitMode !== "other" || sanchoLeg.transitDurationMin !== 10) throw new Error("山頂の移動が想定と違います");
  if (zooLeg.spotId !== ZOO_SPOT_ID || zooLeg.transitMode !== "walk" || zooLeg.transitDurationMin !== 5 || zooLeg.orderNo !== 1) throw new Error("小動物公園の移動が想定と違います");

  const chichibuLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: CHICHIBU_MATSURI_LEG_ID } });
  if (chichibuLeg.transitMode !== "walk" || chichibuLeg.transitDurationMin !== 3) throw new Error("秩父まつり会館の移動が想定と違います");
  const lineKudariLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: LINE_KUDARI_LEG_ID } });
  if (lineKudariLeg.transitMode !== "car" || lineKudariLeg.transitDurationMin !== 8) throw new Error("長瀞ライン下りの移動が想定と違います");
  const yogiyamaLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: YOGIYAMA_LEG_ID } });
  if (yogiyamaLeg.transitMode !== "car" || yogiyamaLeg.transitDurationMin !== 7) throw new Error("羊山公園の移動が想定と違います");
  const iwadatamiLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: IWADATAMI_LEG_ID } });
  if (iwadatamiLeg.transitMode !== "car" || iwadatamiLeg.transitDurationMin !== 15) throw new Error("長瀞岩畳の移動が想定と違います");
  const jinjaLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: JINJA_LEG_ID } });
  if (jinjaLeg.transitMode !== "car" || jinjaLeg.transitDurationMin !== 5) throw new Error("宝登山神社の移動が想定と違います");

  for (const m of MEMOS) {
    const s = await prisma.spot.findUniqueOrThrow({ where: { id: m.spotId } });
    if ((s.memo ?? "") !== m.from) throw new Error(`${m.name} のメモが想定と違います`);
  }
  for (const t of TIMES) {
    const s = await prisma.spot.findUniqueOrThrow({ where: { id: t.spotId } });
    if (hm(s.visitTime) !== t.old) throw new Error(`${t.name} の時刻が想定(${t.old})と違います: ${hm(s.visitTime)}`);
  }
  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { seasons: true } });
  const seasonsSet = new Set(it.seasons);
  if (seasonsSet.size !== 4 || !["spring", "summer", "autumn", "winter"].every((s) => seasonsSet.has(s as any)))
    throw new Error(`季節タグが想定と違います: ${JSON.stringify(it.seasons)}`);
  console.log("[OK] 想定どおりです\n");

  console.log("[予定している内容]");
  console.log("  季節: spring/summer/autumn/winter → spring/summer/autumn(冬を外す)");
  console.log("  順番: 宝登山小動物公園(7番目) → 宝登山山頂(8番目)に入れ替え");
  console.log("  移動 宝登山神社→宝登山小動物公園: walk5分(神社→山麓駅)+other5分(ロープウェイ)+walk7分(山頂駅→動物公園)=17分(新規3区間。もとの「ロープウェイ+徒歩10分」の替わり)");
  console.log("  移動 宝登山小動物公園→宝登山山頂: walk 5分→7分(変更なし、第1版のまま)");
  console.log("  移動 秩父神社→秩父まつり会館: walk 3分→7分(変更なし)");
  console.log("  移動 秩父まつり会館→羊山公園: car 7分→9分(新規)");
  console.log("  移動 羊山公園→長瀞岩畳: car 15分→20分(新規)");
  console.log("  移動 長瀞岩畳→長瀞ライン下り: car 8分→7分(変更なし)");
  console.log("  移動 長瀞ライン下り→宝登山神社: car 5分→7分(新規)");
  console.log("  滞在 宝登山山頂: 70分→30分(短縮。ロープウェイ最終17:00に間に合わせるため)");
  for (const t of TIMES) console.log(`  時刻 ${t.name}: ${t.old} → ${hm(T(...t.neu))}`);
  for (const m of MEMOS) console.log(`  メモ ${m.name}:\n    旧: ${m.from}\n    新: ${m.to}`);

  await show("直す前");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    // 季節タグ
    const rSeason = await tx.itinerary.updateMany({ where: { id: ITINERARY_ID }, data: { seasons: ["spring", "summer", "autumn"] } });
    if (rSeason.count !== 1) throw new Error("季節タグの更新に失敗");

    // 順番の入れ替え(一時値を経由して一意制約の衝突を避ける)
    const r0a = await tx.spot.updateMany({ where: { id: ZOO_SPOT_ID, orderNo: 8 }, data: { orderNo: 99 } });
    if (r0a.count !== 1) throw new Error("順番の入れ替え(一時値)に失敗");
    const r0b = await tx.spot.updateMany({ where: { id: SANCHO_SPOT_ID, orderNo: 7 }, data: { orderNo: 8 } });
    if (r0b.count !== 1) throw new Error("順番の入れ替え(山頂→8)に失敗");
    const r0c = await tx.spot.updateMany({ where: { id: ZOO_SPOT_ID, orderNo: 99 }, data: { orderNo: 7 } });
    if (r0c.count !== 1) throw new Error("順番の入れ替え(小動物公園→7)に失敗");

    // 山頂の滞在を短縮
    const rStay = await tx.spot.updateMany({ where: { id: SANCHO_SPOT_ID, stayDurationMin: 70 }, data: { stayDurationMin: 30 } });
    if (rStay.count !== 1) throw new Error("山頂の滞在の更新に失敗");

    // 移動(リーグ)の更新
    const r1 = await tx.spotTransitLeg.updateMany({ where: { id: SANCHO_LEG_ID, transitMode: "other", transitDurationMin: 10 }, data: { transitMode: "walk", transitDurationMin: 7 } });
    if (r1.count !== 1) throw new Error("山頂の移動の更新に失敗");
    const r2 = await tx.spotTransitLeg.updateMany({ where: { id: ZOO_LEG_ID, transitMode: "walk", transitDurationMin: 5 }, data: { transitMode: "walk", transitDurationMin: 5 } });
    if (r2.count !== 1) throw new Error("小動物公園の移動(1区間目)の更新に失敗");
    const legCount = await tx.spotTransitLeg.count({ where: { spotId: ZOO_SPOT_ID } });
    if (legCount !== 1) throw new Error(`小動物公園の移動の区間数が想定(1)と違います: ${legCount}`);
    await tx.spotTransitLeg.create({ data: { spotId: ZOO_SPOT_ID, orderNo: 2, transitMode: "other", transitDurationMin: 5, transitLine: null } });
    await tx.spotTransitLeg.create({ data: { spotId: ZOO_SPOT_ID, orderNo: 3, transitMode: "walk", transitDurationMin: 7, transitLine: null } });

    const r3 = await tx.spotTransitLeg.updateMany({ where: { id: CHICHIBU_MATSURI_LEG_ID, transitDurationMin: 3 }, data: { transitDurationMin: 7 } });
    if (r3.count !== 1) throw new Error("秩父まつり会館の移動の更新に失敗");
    const r4 = await tx.spotTransitLeg.updateMany({ where: { id: LINE_KUDARI_LEG_ID, transitDurationMin: 8 }, data: { transitDurationMin: 7 } });
    if (r4.count !== 1) throw new Error("長瀞ライン下りの移動の更新に失敗");
    const r5 = await tx.spotTransitLeg.updateMany({ where: { id: YOGIYAMA_LEG_ID, transitDurationMin: 7 }, data: { transitDurationMin: 9 } });
    if (r5.count !== 1) throw new Error("羊山公園の移動の更新に失敗");
    const r6 = await tx.spotTransitLeg.updateMany({ where: { id: IWADATAMI_LEG_ID, transitDurationMin: 15 }, data: { transitDurationMin: 20 } });
    if (r6.count !== 1) throw new Error("長瀞岩畳の移動の更新に失敗");
    const r7 = await tx.spotTransitLeg.updateMany({ where: { id: JINJA_LEG_ID, transitDurationMin: 5 }, data: { transitDurationMin: 7 } });
    if (r7.count !== 1) throw new Error("宝登山神社の移動の更新に失敗");

    for (const t of TIMES) {
      const [h, mi] = t.old.split(":").map(Number);
      const r = await tx.spot.updateMany({ where: { id: t.spotId, visitTime: T(h, mi) }, data: { visitTime: T(...t.neu) } });
      if (r.count !== 1) throw new Error(`時刻 ${t.name} の更新件数が想定外: ${r.count}`);
    }
    for (const m of MEMOS) {
      const r = await tx.spot.updateMany({ where: { id: m.spotId, memo: m.from }, data: { memo: m.to } });
      if (r.count !== 1) throw new Error(`メモ ${m.name} の更新件数が想定外: ${r.count}`);
    }
  });

  await show("読み戻し");
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
