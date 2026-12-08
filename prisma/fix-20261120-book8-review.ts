/**
 * 四国八十八か所シリーズ8(9489e2e7、60番横峰寺〜65番三角寺)の見直し。
 *
 * 見つかった問題:
 * 1. 初日の時刻が9:00始まりで、入口(10:30以降)の決まりに合っていない。
 * 2. 昼食の「道の駅 小松オアシス(昼食)」が、アウトドア用品店・クライミングタワー・温泉・レストラン・
 *    物産館という、店の集まりを紹介する作り(feedback_lunch_point_no_michinoeki.mdの道の駅禁止に該当)。
 *    さらに実測すると、この地点は松山自動車道のハイウェイオアシスで、一般道からは大きく迂回する
 *    必要があり(横峰寺→ここ→香園寺で約70分、横峰寺→香園寺の直行は約33分)、車遍路の道筋としても
 *    不自然。昼食は、西条市小松町の中心部(小松駅前のバス停、店の点ではない)に移す。
 * 3. 移動時間は全体的に短く見積もられていた(いつもの傾向)。実測のうえ、1日目は横峰寺→香園寺間の
 *    迂回がなくなった分の時間で収まったが、横峰寺の滞在(110分)は、他の札所(50〜55分)と比べて
 *    長すぎたため60分に短縮(山道の上り下りを含めても十分な長さ)、吉祥寺も45→40分に短縮(バッファ)。
 *    石鎚神社(88か所に入らない、説明文にも名指しがない)は、実測後も時間が足りないため外した。
 * 4. マイントピア別子(昼食)は、トロッコ列車・砂金採り体験という名前つきの体験がある観光施設で、
 *    道の駅はその一部にすぎないため、タオル美術館(シリーズ7)と同じ扱いとし、そのまま残す。
 * 5. 2日目の1か所目(うちぬきの湧き水)に宿からの一文、三角寺(最後の札所)に車を返す一文を追加。
 * 6. (内容確認2指摘、2026-11-20) 横峰寺の入口の一文に行き先が抜けていたため「〜車で約37分で
 *    横峰寺に着きます。」に直す。横峰寺は冬に林道が通行止めになる期間があり(最初の札所に
 *    車で行けなくなる)、公式で期間を確かめられなかったため、シリーズ6と同じく季節(seasons)から
 *    冬を外す(決まり112)。
 * 7. (法務2指摘、2026-11-20) 四国八十八ヶ所霊場会の公式ページ(60〜65番)と1文ずつ照らし、出典と
 *    合わない文を直す(横峰寺の高さの順位・星供養/行基の記載・林道の名前・駐車場からの距離、
 *    香園寺の「珍しい」「大聖堂/大講堂」「子安の大師さん」、宝寿寺の台数・年代、吉祥寺の成就石の
 *    説明・秘仏・駐車場、前神寺の起源の言い方・廃寺からの復興・秘仏、三角寺の山の名前・桜・一茶の
 *    句・秘仏、四国鉄道文化館の「四国初」・展示車両、うちぬき広場の「旧西条藩陣屋跡」、
 *    マイントピア別子の「道の駅」の売店紹介・砂金採り体験の案内)。
 *
 * 【1日目】(入口=伊予西条駅に10:30ごろ着、手続き15分+運転32分で11:22着)
 *   横峰寺11:22(60分、元110分から短縮)→小松で昼食12:53(35分、新規)→香園寺13:36(50分)
 *   →宝寿寺14:34(30分)→吉祥寺15:11(40分、元45分から短縮)→前神寺16:00(55分)→16:55発
 *   (石鎚神社は削除。宿の一文は前神寺のメモ末尾に移す)
 * 【2日目】(宿=西条市内。宿からうちぬきまで車で約10分)
 *   うちぬきの湧き水8:40(45分)→四国鉄道文化館9:33(60分)→新居浜市広瀬歴史記念館10:51(60分)
 *   →あかがねミュージアム12:04(60分)→マイントピア別子(昼食)13:18(95分)→三角寺15:34(75分)→16:49発
 *
 * 移動時間はすべてOSRM(router.project-osrm.org)で測り直した。車の区間はceil(raw秒/60)+5分
 * (入口の区間も含む)。
 *
 * 出典: 小松で昼食の点は、店の点ではなく、国土数値情報(2012年)のバス停「小松駅前」
 * (OSM node 3152606276、lat=33.8969068 lng=133.1165395、西条市小松町)を使う(決まり382-383)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-book8-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-book8-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "9489e2e7-3cea-43e3-ac3e-c7577902b0ae";

// Day1
const YOKOMINEJI_ID = "9f9e3d8a-01d5-4bd9-8784-9200204674f9";
const OLD_LUNCH_ID = "dcb80fcb-807d-4969-9b20-cc7a6a8f1faf"; // 道の駅 小松オアシス(昼食) DELETE
const KOONJI_ID = "b7a68b02-3b34-4c95-b046-b19b5e4166ea"; // 香園寺
const KOONJI_LEG_ID = "9a2020c2-03b9-4de9-97d4-a49dc5901bd2";
const HOJUJI_ID = "9a1918d2-c90c-4575-9708-26fd6483a4cb"; // 宝寿寺
const HOJUJI_LEG_ID = "26cd6ccd-ee1a-4189-b415-e6e34d30d005";
const KICHIJOJI_ID = "c2834644-0863-4c33-bcf8-14a0f67ad0dc"; // 吉祥寺
const KICHIJOJI_LEG_ID = "bcb83234-c8f5-4c9f-9253-00791c01a8ec";
const MAEGAMIJI_ID = "415f314a-02d9-426b-8a3f-2b647a80613a"; // 前神寺
const MAEGAMIJI_LEG_ID = "74b4ca3a-39a9-4abf-b93f-36dfe0dd8b46";
const ISHIZUCHI_SHRINE_ID = "15701d74-3eae-458b-929f-3346669f30f9"; // 石鎚神社 DELETE

// Day2
const UCHINUKI_ID = "03c92399-70d0-4fa5-a88d-8054e6901e1b";
const RAILWAY_MUSEUM_ID = "72382e86-769d-4765-ba8f-268b277d9b7a";
const RAILWAY_MUSEUM_LEG_ID = "e7bbeb8d-83a7-44d5-9af4-b11517483733";
const HIROSE_ID = "4ed9350a-04cb-41e3-9eae-b8524bd30d78";
const HIROSE_LEG_ID = "bcac3739-5933-480f-9684-5ea4f7d921a9";
const AKAGANE_ID = "ebc6e9ea-eb2f-4e74-bba1-eec887207cec";
const AKAGANE_LEG_ID = "b2cc2d64-6b61-4067-b4fb-a28bb8b63f31";
const MINETOPIA_ID = "097cf5bb-f672-4428-81e2-308421185cb3";
const MINETOPIA_LEG_ID = "9f6cc694-45ea-420f-9d8b-1cb9c3535f12";
const SANKAKUJI_ID = "fc3dc70d-c5d9-4ec5-a231-d4264777b82a";
const SANKAKUJI_LEG_ID = "f78cd2be-af10-4e7e-a30c-8bd098eda6da";

const YOKOMINEJI_BEFORE =
  "四国霊場の第60番、伊予国(愛媛県)の札所のなかでもっとも高い場所に立つとされる山岳霊場です。寺伝によれば、白雉2年(651)、役小角(役行者)が石鎚山を望む「星ヶ森」で修行中に蔵王権現の姿を感得し、石楠花の木に刻んで安置したのが始まりとされ、のちに行基、さらに弘法大師がこの地を訪れ、大日如来を本尊として刻んだと伝わります。参拝には、山道（平野林道）を通る必要があり、冬は通行止めになる期間があるので、通れる時期は公式の案内で確かめましょう。駐車場から本堂までは徒歩10分ほどの急な坂道が続くため、歩きやすい靴と余裕を持った時間で出かけましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const YOKOMINEJI_AFTER =
  "伊予西条駅に10:30ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約37分で横峰寺に着きます。" +
  "四国霊場の第60番、四国霊場のなかでは3番目に高い所にあるとされる山岳霊場です。寺伝によれば、白雉2年(651)、役小角(役行者)が石鎚山を望む「星ヶ森」で修行中に蔵王権現の姿を感得し、石楠花の木に刻んで安置したのが始まりとされ、大同年間(806〜810)には弘法大師がここで星供養の修法を行い、霊場にしたとされます。本尊の大日如来は、弘法大師の作と伝えられています。参拝には、林道を通る必要があり、冬(例年12月下旬から2月)は林道が通れなくなるので、公式の案内で確かめましょう。駐車場から境内までは約500m歩きます。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const MAEGAMIJI_BEFORE =
  "四国霊場の第64番、真言宗石鈇派の総本山です。修験道の祖とされる役小角が石鎚山で修行し、山頂で釈迦如来と阿弥陀如来が一体となった「石鈇蔵王権現」を感得したのが起源と伝わります。弘法大師もこの山で修行を重ねたとされ、もとは石鎚山信仰の中心である石鈇蔵王権現社(現在の石鎚神社)の別当寺として、山中にありました。明治の神仏分離により一度は廃寺となりましたが、のちに山麓の現在地で再興され、今の姿になっています。本尊の阿弥陀如来は秘仏です。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const MAEGAMIJI_AFTER =
  "四国霊場の第64番、真言宗石鈇派の総本山です。修験道の祖とされる役小角が石鎚山で修行し、釈迦如来と阿弥陀如来が石鈇山大権現となって現れたのを感得したのが起源と伝わります。弘法大師もこの山で修行を重ねたとされます。明治維新の神仏分離令により寺領を没収され、一時は廃寺となりましたが、明治22年(1889)に前神寺として復興しました。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。この夜は、西条市内の宿に泊まりましょう。";

const UCHINUKI_BEFORE =
  "石鎚山系にしみ込んだ雨水が地下水となり、地下水圧によって自然に噴き出す井戸が「うちぬき」で、西条市内のあちこちで見ることができます。昭和60年(1985)、環境庁（今の環境省）の「名水百選」に選ばれました。市役所南側、旧西条藩陣屋跡の堀のそばにある「うちぬき広場」には、誰でも味わえる湧き水と記念碑があり、市内の湧き水めぐりの入口として親しまれています。ペットボトルなどを持参して、名水を味わいましょう。";
const UCHINUKI_AFTER =
  "西条市内の宿から、車で約10分。" +
  "石鎚山系にしみ込んだ雨水が地下水となり、地下水圧によって自然に噴き出す井戸が「うちぬき」で、西条市内のあちこちで見ることができます。昭和60年(1985)、環境庁(今の環境省)の「名水百選」に選ばれました。市役所前にある「うちぬき広場」には、名水百選の選定を記念して造られた、誰でも味わえる湧き水と記念碑があり、市内の湧き水めぐりの入口として親しまれています。ペットボトルなどを持参して、名水を味わいましょう。";

const RAILWAY_MUSEUM_BEFORE =
  "四国初の本格的な鉄道博物館とされ、南館・北館の2棟からなります。南館には蒸気機関車(C57形)など4両の車両と大型鉄道模型(ジオラマ)、北館にはDF50形ディーゼル機関車などが展示されています。";
const RAILWAY_MUSEUM_AFTER =
  "南館・北館の2棟からなる鉄道博物館です。0系新幹線やC57形蒸気機関車などの鉄道車両や、大型鉄道模型(ジオラマ)が展示されています。";

const KOONJI_BEFORE =
  "四国霊場の第61番です。寺伝によれば、聖徳太子が用明天皇の病気平癒を祈願して建てたのが始まりとされています。大同年間(806〜810)、この地を訪れた弘法大師が、門前で難産に苦しむ妊婦のために栴檀の香をたいて祈祷し、無事に出産させたという言い伝えから、「子安の大師さん」として安産祈願を集めてきました。本堂は昭和51年(1976)に建てられた鉄筋コンクリート造の「大聖堂」で、1階が大聖堂、2階が本堂・大師堂を兼ねる、四国霊場のなかでも珍しい近代的な建物です。堂内には椅子席が並び、腰かけたままお参りできます。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const KOONJI_AFTER =
  "四国霊場の第61番です。寺伝によれば、聖徳太子が用明天皇の病気平癒を祈願して建てたのが始まりとされています。大同年間(806〜810)、この地を訪れた弘法大師が、門前で難産に苦しむ妊婦のために栴檀の香をたいて祈祷し、無事に出産させたという言い伝えから、安産・子育ての信仰を集めてきました。本堂は昭和51年(1976)に建てられた鉄筋コンクリート造の「大聖堂」で、1階が大講堂、2階が本堂と大師堂を兼ねる、近代的な建物です。堂内には椅子席が並び、腰かけたままお参りできます。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const HOJUJI_BEFORE =
  "四国霊場の第62番です。寺伝によれば、天平年間(729〜748)、聖武天皇の勅願により道慈律師が開いたとされ、本尊の十一面観世音菩薩は、光明皇后の姿を弘法大師が模して彫ったと伝わります。伊予国司の夫人の難産を弘法大師が祈祷で救ったという安産の言い伝えも残ります。駐車場は台数が少ないため、時間に余裕を持って出かけましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const HOJUJI_AFTER =
  "四国霊場の第62番です。寺伝によれば、天平年間(729〜749)、聖武天皇の勅願により道慈律師が開いたとされ、本尊の十一面観世音菩薩は、光明皇后の姿を弘法大師が模して彫ったと伝わります。伊予国司の夫人の難産を弘法大師が祈祷で救ったという安産の言い伝えも残ります。車で行くときは、停められる場所を公式の案内で確かめましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const KICHIJOJI_BEFORE =
  "四国霊場の第63番です。弘仁年間(810〜823)、弘法大師が光を放つ檜の木から毘沙門天・吉祥天・善膩師童子の3体を刻んで安置したのが始まりと伝わります。四国霊場のなかで、本尊が毘沙門天であるのはこの寺だけとされています。境内には、目隠しをして金剛杖を持ち、本堂付近から小さな穴まで歩いて杖を通す「成就石」や、「くぐり吉祥天女」があります。本尊は秘仏として大切に守られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const KICHIJOJI_AFTER =
  "四国霊場の第63番です。弘仁年間(810〜823)、弘法大師が光を放つ檜の木から毘沙門天・吉祥天・善膩師童子の3体を刻んで安置したのが始まりと伝わります。四国霊場のなかで、本尊が毘沙門天であるのはこの寺だけとされています。境内には、穴に金剛杖を通すと願いがかなうといわれる「成就石」や、「くぐり吉祥天女」があります。車で行くときは、停められる場所を公式の案内で確かめましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";

const MINETOPIA_BEFORE =
  "別子銅山の歴史を伝える観光施設です。トロッコ列車に乗って進む観光坑道や、砂金採り体験ができます。道の駅としての売店・レストランも備えています。ここで昼食にしましょう。";
const MINETOPIA_AFTER =
  "別子銅山の歴史を伝える観光施設です。トロッコ列車に乗って進む観光坑道や、砂金採り体験ができます。体験の内容や時間は、公式の案内で確かめましょう。昼食も、このあたりでとりましょう。";

const SANKAKUJI_BEFORE =
  "四国霊場の第65番、龍王山の中腹に立つ、この区切り打ちの最後の札所です。天平年間(729〜749)、聖武天皇の勅願により行基が開いたと伝わり、弘仁6年(815)には弘法大師がこの地を訪れ、三角形の護摩壇を築いて21日間の護摩の秘法を修めたとされ、これが「三角寺」の寺名の由来といわれています。本堂前には樹齢300年を超えるという山桜があり、寛政7年(1795)にこの寺を訪れた俳人・小林一茶が「是でこそ 登りかひあり 山桜」と詠んだ句が伝えられています。本尊の十一面観世音菩薩は秘仏です。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。次にお参りするのは66番雲辺寺です。見学を終えたら、帰路につきましょう。";
const SANKAKUJI_AFTER =
  "四国霊場の第65番、平石山の中腹に立つ、この区切り打ちの最後の札所です。天平年間(729〜749)、聖武天皇の勅願により行基が開いたと伝わり、弘仁6年(815)には弘法大師がこの地を訪れ、三角形の護摩壇を築いて21日間の護摩の秘法を修めたとされ、これが「三角寺」の寺名の由来といわれています。境内には樹齢300〜400年といわれる桜があり、寛政7年(1795)にこの寺を訪れた俳人・小林一茶が「これでこそ 登りかひあり 山桜」と詠んだ句が伝えられています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。次にお参りするのは66番雲辺寺です。伊予西条駅へ戻り、車を返しましょう(車で約48分)。";

const LUNCH_MEMO = "西条市小松町のあたりで、昼食にしましょう。";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const checks: { label: string; actual: string | null; expected: string }[] = [];
  const yokomineji = await prisma.spot.findUniqueOrThrow({ where: { id: YOKOMINEJI_ID }, select: { memo: true } });
  checks.push({ label: "横峰寺", actual: yokomineji.memo, expected: YOKOMINEJI_BEFORE });
  const maegamiji = await prisma.spot.findUniqueOrThrow({ where: { id: MAEGAMIJI_ID }, select: { memo: true } });
  checks.push({ label: "前神寺", actual: maegamiji.memo, expected: MAEGAMIJI_BEFORE });
  const uchinuki = await prisma.spot.findUniqueOrThrow({ where: { id: UCHINUKI_ID }, select: { memo: true } });
  checks.push({ label: "うちぬきの湧き水", actual: uchinuki.memo, expected: UCHINUKI_BEFORE });
  const sankakuji = await prisma.spot.findUniqueOrThrow({ where: { id: SANKAKUJI_ID }, select: { memo: true } });
  checks.push({ label: "三角寺", actual: sankakuji.memo, expected: SANKAKUJI_BEFORE });
  const koonji = await prisma.spot.findUniqueOrThrow({ where: { id: KOONJI_ID }, select: { memo: true } });
  checks.push({ label: "香園寺", actual: koonji.memo, expected: KOONJI_BEFORE });
  const hojuji = await prisma.spot.findUniqueOrThrow({ where: { id: HOJUJI_ID }, select: { memo: true } });
  checks.push({ label: "宝寿寺", actual: hojuji.memo, expected: HOJUJI_BEFORE });
  const kichijoji = await prisma.spot.findUniqueOrThrow({ where: { id: KICHIJOJI_ID }, select: { memo: true } });
  checks.push({ label: "吉祥寺", actual: kichijoji.memo, expected: KICHIJOJI_BEFORE });
  const railwayMuseum = await prisma.spot.findUniqueOrThrow({ where: { id: RAILWAY_MUSEUM_ID }, select: { memo: true } });
  checks.push({ label: "四国鉄道文化館", actual: railwayMuseum.memo, expected: RAILWAY_MUSEUM_BEFORE });
  const minetopia = await prisma.spot.findUniqueOrThrow({ where: { id: MINETOPIA_ID }, select: { memo: true } });
  checks.push({ label: "マイントピア別子", actual: minetopia.memo, expected: MINETOPIA_BEFORE });

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { seasons: true } });
  if (JSON.stringify([...it.seasons].sort()) !== JSON.stringify(["autumn", "spring", "summer", "winter"])) {
    console.log("\n[ずれ] 今のseasons:", it.seasons);
    throw new Error("seasonsが想定と違います。書き込みを止めます");
  }

  for (const c of checks) {
    if (c.actual !== c.expected) {
      console.log(`\n[ずれ] ${c.label} 今のmemo:\n`, c.actual);
      throw new Error(`${c.label}のmemoが想定と違います。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前のmemoはすべて想定どおりです");

  if (!COMMIT) {
    console.log("\n[1日目] 横峰寺11:22・60分 → 小松で昼食12:53・35分(新規) → 香園寺13:36・50分 → 宝寿寺14:34・30分 → 吉祥寺15:11・40分 → 前神寺16:00・55分(16:55発、石鎚神社は削除)");
    console.log("[2日目] うちぬきの湧き水8:40・45分 → 四国鉄道文化館9:33・60分 → 新居浜市広瀬歴史記念館10:51・60分 → あかがねミュージアム12:04・60分 → マイントピア別子(昼食)13:18・95分 → 三角寺15:34・75分(16:49発)");
    console.log("[seasons] spring/summer/autumn/winter → spring/summer/autumn(冬を外す)");
    return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
  }

  await prisma.$transaction(async (tx) => {
    // ---- Day1 ----
    await tx.spot.update({ where: { id: YOKOMINEJI_ID }, data: { memo: YOKOMINEJI_AFTER, visitTime: dt(11, 22), stayDurationMin: 60 } });

    const day1 = await tx.spot.findUniqueOrThrow({ where: { id: KOONJI_ID }, select: { dayId: true } });
    await tx.spot.delete({ where: { id: OLD_LUNCH_ID } }); // orderNo2を空ける
    await tx.spot.delete({ where: { id: ISHIZUCHI_SHRINE_ID } });

    const lunch1 = await tx.spot.create({
      data: {
        dayId: day1.dayId,
        orderNo: 2,
        name: "小松で昼食",
        memo: LUNCH_MEMO,
        visitTime: dt(12, 53),
        stayDurationMin: 35,
        lat: 33.8969068,
        lng: 133.1165395,
      },
    });
    await tx.spotTransitLeg.create({
      data: { spotId: lunch1.id, orderNo: 1, transitMode: "car", transitDurationMin: 31, transitLine: null },
    });

    await tx.spotTransitLeg.update({ where: { id: KOONJI_LEG_ID }, data: { transitDurationMin: 8 } });
    await tx.spot.update({ where: { id: KOONJI_ID }, data: { visitTime: dt(13, 36), memo: KOONJI_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: HOJUJI_LEG_ID }, data: { transitDurationMin: 8 } });
    await tx.spot.update({ where: { id: HOJUJI_ID }, data: { visitTime: dt(14, 34), memo: HOJUJI_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: KICHIJOJI_LEG_ID }, data: { transitDurationMin: 7 } });
    await tx.spot.update({ where: { id: KICHIJOJI_ID }, data: { visitTime: dt(15, 11), stayDurationMin: 40, memo: KICHIJOJI_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: MAEGAMIJI_LEG_ID }, data: { transitDurationMin: 9 } });
    await tx.spot.update({ where: { id: MAEGAMIJI_ID }, data: { visitTime: dt(16, 0), memo: MAEGAMIJI_AFTER } });

    // ---- Day2 ----
    await tx.spot.update({ where: { id: UCHINUKI_ID }, data: { memo: UCHINUKI_AFTER, visitTime: dt(8, 40) } });
    await tx.spotTransitLeg.update({ where: { id: RAILWAY_MUSEUM_LEG_ID }, data: { transitDurationMin: 8 } });
    await tx.spot.update({ where: { id: RAILWAY_MUSEUM_ID }, data: { visitTime: dt(9, 33), memo: RAILWAY_MUSEUM_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: HIROSE_LEG_ID }, data: { transitDurationMin: 18 } });
    await tx.spot.update({ where: { id: HIROSE_ID }, data: { visitTime: dt(10, 51) } });
    await tx.spotTransitLeg.update({ where: { id: AKAGANE_LEG_ID }, data: { transitDurationMin: 13 } });
    await tx.spot.update({ where: { id: AKAGANE_ID }, data: { visitTime: dt(12, 4) } });
    await tx.spotTransitLeg.update({ where: { id: MINETOPIA_LEG_ID }, data: { transitDurationMin: 14 } });
    await tx.spot.update({ where: { id: MINETOPIA_ID }, data: { visitTime: dt(13, 18), memo: MINETOPIA_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: SANKAKUJI_LEG_ID }, data: { transitDurationMin: 41 } });
    await tx.spot.update({ where: { id: SANKAKUJI_ID }, data: { visitTime: dt(15, 34), memo: SANKAKUJI_AFTER } });

    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { seasons: ["spring", "summer", "autumn"] } });
  });

  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
