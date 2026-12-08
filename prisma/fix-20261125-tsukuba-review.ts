/**
 * いちご狩り5本の見直し(#10那須〜#14うきはに続く最後の1本)、#15 つくば(625bdb23)。
 * つくばでいちご狩りと筑波実験植物園をめぐる日帰りプラン。
 *
 * 【直した点】
 * - いちご家つくばねファーム: 栽培品種のブランド名(「紅ほっぺ」「とちおとめ」「いばらキッス」)は
 *   決まり343(品種のブランド名は本文に書かない)にあたるため削除し、「複数の品種のいちごを
 *   栽培する」に一般化
 * - 筑波実験植物園: 「約14haの敷地」「約3,000種」は、運営元の国立科学博物館の公式サイト
 *   (https://www.kahaku.go.jp/english/kenkyu/shisetsu/jikken.html、英語版。日本語版は
 *   https://www.kahaku.go.jp/tbg/ )
 *   "Over 7,000 species of wild plants have been planted over an area of approximately
 *   14 hectares, of which about 3,000 species are on permanent display both outdoor and
 *   in greenhouses." の文字どおりの引用で確認。「約3,000種」は常設展示の数であることを
 *   明記するよう本文を調整
 * - 地図と測量の科学館: 「伊能忠敬の伊能図」「現存する世界最古とされる地球儀(1492年の
 *   ベハイムの地球儀の複製)」を、運営元の国土地理院の公式サイト
 *   (https://www.gsi.go.jp/MUSEUM/p06.html)の常設展示の案内
 *   「大日本沿海輿地全図「関東」（伊能図中図（1821年））」「現存する最古の地球儀　ベハイムの
 *   地球儀（1492年）」で確認し直した。伊能図中図の完成(1821年)は伊能忠敬の没後(1818年)の
 *   ため、「伊能忠敬の伊能図」ではなく「伊能忠敬の測量に基づく」に修正。「複製」は公式サイトの
 *   この案内文では確認できなかったため削除(現物が国内にある根拠が見つからない間は書かない)
 * - つくばエキスポセンター: 「実物大のH-IIロケット」「高さ50m」は、運営元の公式サイト
 *   (https://www.expocenter.or.jp/guide/outdoor/)の「展示である高さ50mの「H-IIロケット
 *   実物大模型」」で確認。「世界最大級とされる直径25.6mのドーム」は、同運営元の公式サイト
 *   (https://www.expocenter.or.jp/planetarium/about/)で直径25.6mは確認できたが、
 *   「世界最大」の記述は「科学万博‐つくば'85メモリアルゾーン」の展示で「ドーム径も25.6mと
 *   世界最大を誇っていました」と1985年当時の話として書かれているため、現在形の「世界最大級
 *   とされる」は使わず、1985年当時の事実として書き直した
 * - JAXA筑波宇宙センター: 「きぼう」実物大モデルは公式サイト
 *   (https://visit-tsukuba.jaxa.jp/exhibition.html)の「国際宇宙ステーション「きぼう」
 *   日本実験棟の実物大モデル」で確認。「予約をしなくても見学できます」は公式サイトのFAQ
 *   (https://visit-tsukuba.jaxa.jp/faq.html)の「以下のエリアは予約不要です。ご自由に
 *   ご見学いただけます。・展示館「スペースドーム」・プラネットキューブ・ロケット広場」「見学は
 *   無料です」で確認。「説明員による展示館ガイド」は同サイト(exhibition.html)に実施時刻
 *   (10:00/11:00/13:00/14:00/15:00/16:00、予約不要・無料)が明記されていたため、「随時」
 *   ではなく「時間を決めて」に修正
 * - つくば駅前（昼食）→「つくば駅前のあたりで昼食」に改名(決まりの「のあたりで昼食」の
 *   形に合わせる。点はTXつくば駅のOSMノード3349564794、railway=station、36.0826496,
 *   140.1111943のまま。昼食の出典は店名を含まない一般的な記述のみのため、法務2指摘の
 *   「2件以上確認できる場合の一般的な一言」を追加)
 * - 全区間をmeasure-route.tsで測り直し(車は+5分の決まり、徒歩はceil(分)とceil(距離/75)の
 *   大きい方)。地図と測量の科学館→つくば駅前(340.6秒)、つくばねファーム→筑波実験植物園
 *   (818.7秒)など、表示の小数第1位では見えない秒単位の誤差をキャッシュファイルで確認した
 *   うえでceilした
 * - いちご狩り農園の「〇〇分食べ放題」のような時間制の記載はもともとなし(確認のみ)
 *
 * 【第二版(内容確認1・法務のご指摘)】
 * - ベハイムの地球儀: 本物(1492年)はドイツ・ニュルンベルクの博物館にあり、地図と測量の科学館に
 *   あるのは複製。「複製」が公式サイト(gsi.go.jp/MUSEUM/p06.html)の常設展示案内文では確認
 *   できないため、地球儀の一文は削除。伊能図も、本物か複製かが同サイトの文では判断できないため
 *   「伊能忠敬の測量に基づく地図(伊能図)の展示」の言い方にとどめる(法務の提案どおり)
 * - つくばエキスポセンターの「世界最大」: 公式サイト(expocenter.or.jp/planetarium/about/)の
 *   「科学万博‐つくば'85メモリアルゾーン」の展示で「ドーム径も25.6mと世界最大を誇っていました」と
 *   明記されているため、1985年当時の事実としての言い方のまま据え置き(内容確認1・法務ともOK)
 * - JAXA筑波宇宙センター: 「無料」はお金の言葉(決まり226)のため削除。予約の有無は変わりうるため、
 *   「見学や展示解説の案内は、公式の案内で確かめましょう。」の形に書き直し
 * - 駅→つくばエキスポセンターの徒歩(687m): ceil(687÷75)=ceil(9.16)=10分(measure-route.tsの
 *   表示「9.2分」は丸めによる誤差)。ただし、昼食の点(つくば駅前)に車を置いたまま徒歩で
 *   エキスポセンターへ行くと、次のJAXAへの車が置き場所と合わない(内容確認1指摘)ため、
 *   昼食→エキスポセンターも車にして(car:770.4m, 106.7秒→ceil2+5=7分)、エキスポセンターの
 *   駐車場に車を置き直す形にした。これでエキスポセンター→JAXAの車(既存の12分)は車の実際の
 *   位置と一致する
 * - 昼食: 60分→45分(公式に滞在時間の目安がないため、通常の目安45分に)。短縮した分は
 *   decまりAにより延ばさず、そのまま詰める(終わりは16:31で16:30以降を確保)
 * - 昼食の出典: 出典のある店が0軒だった点を直す。TXつくば駅前の商業施設の公式サイト
 *   (https://tonarie-tsukuba.jp/restaurant/、運営会社サイト)の「レストラン&カフェ」ページで
 *   フードコート・カフェ・レストラン/居酒屋などの分類を確認(同サイトservice/ページの
 *   「tonarieQ't1Fフードコート・tonarieQ't3Fレストラン各店でご利用頂けます」も参照)。
 *   店名・施設名は本文に書かず、食の種類のみを記述。2件以上の食の種類が出典で確認できるため、
 *   決まり389の1店舗限定の2文ではなく、一般的な一言(法務2の11/24ルールに基づく)を使用
 * - いちご家つくばねファーム・筑波実験植物園の滞在70分の根拠をコメントに追記(内容確認1指摘)
 *
 * 【第三版(法務の指摘・内容確認1の試算)→第四版(企画運営の判断で地質標本館を差し替え)】
 * - 「最後の行き先を出る」時刻が16:20で、itinerary-rules.md 44行目の決まり(日帰り16:30〜17:00)を
 *   下回ることが判明(昼食60→45分・昼食→エキスポの車化により全体が前倒しになったため)。
 *   決まりA(延ばして合わせない)に従い、実在の行き先を1か所追加する
 * - 当初、産総研 地質標本館を追加する案だったが、内容確認1の指摘で、公開中のd20ff955
 *   「筑波宇宙センターとエキスポセンターを学ぶ日帰り旅」とJAXA・エキスポセンター・地質標本館・
 *   地図と測量の科学館の4か所が重なることが判明。企画運営の判断(2026-11-25)で地質標本館は
 *   使わず、d20ff955にない行き先に差し替える
 * - 洞峰公園を、つくばエキスポセンターとJAXAの間に追加。新規PlaceMaster(add-placemaster-
 *   20261125-dohokoen.tsで作成)。d20ff955とは重ならない。出典: 茨城県議会資料
 *   (https://www.pref.ibaraki.jp/gikai/report/kenyushisetsu/02/2-1.pdf、2〜3ページ
 *   「施設名　洞峰公園」の節)より直接引用:
 *   「洞峰公園は、筑波研究学園都市の開発に伴い、昭和55年に学園都市の中心部、つくば市二の宮
 *   地内（当時の谷田部町）に整備された総合公園（※）である。」
 *   「公園内には、体育館や屋内温水プール、テニスコートなどの運動施設をはじめ、子ども向けの
 *   遊具などを配置した広場、既存の自然環境を生かした洞峰沼などを有している。」
 *   (参考)洞峰公園の概要の表: 敷地面積「20.0ha」、開園年月日「昭和55年7月1日」、
 *   主な施設「体育館（バスケット、バレー、卓球、バドミントン等に使用可）／屋内温水プール
 *   （50m×9レーン）／テニスコート（6面、夜間照明完備）／新都市記念館／フィールドハウス／
 *   駐車場　など」。この表の「主な施設」に野球場・フィールドアスレチックの記載はないため、
 *   本文からは外した(以前の案はウォーカープラス等の二次情報に基づく誤りだった)
 * - 点: 決まり377(広い公園は入口・案内所などの名前つきの点)により、バス停でなくOSM
 *   node 5099551777(name="Lakeside Plaza"、name:ja="洞峰公園"、place=square、洞峰沼
 *   ほとりの広場、36.0614152,140.1229931)を使用(内容確認1指摘で、公園内の名前つきの点
 *   (洞峰公園新都市記念館way381684866・Lakeside Plaza node5099551777等)の中から選定)
 * - 区間はmeasure-route.ts(car)で実測: エキスポ→洞峰公園 3552.1m/330.3秒(5.505分)→ceil6+5=11分、
 *   洞峰公園→JAXA 1638.5m/234.1秒(3.9分)→ceil4+5=9分
 * - 休園日(毎月第一水曜日・年末年始、別の茨城県資料で確認)は具体的な曜日・日付を書かず
 *   「休園日があるため、訪れる前に公式の案内で確かめましょう」の形に。有料駐車場の情報は、
 *   決まり226(お金の言葉)を避けるため本文に書かず、既存のPARKING_NOTEの一般的な一言のみ
 * - 滞在時間: 洞峰公園30分(公式に見学目安の記載がないため、洞峰沼のまわりを歩く軽い散策の
 *   見積もり)、JAXA60分→40分(90分のFAQ目安のうち、全体の時間配分の中で展示館の見どころを
 *   絞った見積もり。内容確認1OK済み。公式サイトにスペースドーム単独の時間の記載はなく、
 *   サイト全体の時間(visit-tsukuba.jaxa.jp/guideline.html「10:00～17:00」「見学受付は
 *   9:30～16:30まで」)が適用されると判断。JAXAの最終入館16:30より前の15:58着、閉館17:00
 *   より前の16:38発で、閉館時間の制約の中に余裕をもって収まる)
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-tsukuba-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-tsukuba-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "625bdb23-f36e-489d-afd9-e3c8f85041e7";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const IDS = {
  ichigo: "90ccfc5c-fc2b-4c83-8614-51999d0ea1fd",
  garden: "d29e7a28-12cf-45f9-90c9-06db42235add",
  chizu: "c7f6cf3e-a23b-405b-ba22-6a3f8316e6ee",
  lunch: "cf1c55ca-3726-4469-b339-70b64bc77b8a",
  expo: "80ceffb6-521b-407c-a888-379a4c77d971",
  jaxa: "42199bc5-2f0f-42cf-a45d-907507531b2b",
};

const DAY_ID = "acfb0013-d6f7-4cdf-8bfc-1125d8a6539f";

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  [IDS.ichigo]: { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 70 },
  [IDS.garden]: { orderNo: 2, visitTime: dt(11, 0), stayDurationMin: 70 },
  [IDS.chizu]: { orderNo: 3, visitTime: dt(12, 20), stayDurationMin: 45 },
  [IDS.lunch]: { orderNo: 4, visitTime: dt(13, 15), stayDurationMin: 60 },
  [IDS.expo]: { orderNo: 5, visitTime: dt(14, 20), stayDurationMin: 60 },
  [IDS.jaxa]: { orderNo: 6, visitTime: dt(15, 30), stayDurationMin: 60 },
};

const expectedLegs: Record<string, { mode: string; min: number }> = {
  [IDS.garden]: { mode: "car", min: 20 },
  [IDS.chizu]: { mode: "car", min: 10 },
  [IDS.lunch]: { mode: "car", min: 10 },
  [IDS.expo]: { mode: "walk", min: 5 },
  [IDS.jaxa]: { mode: "car", min: 10 },
};

const PARKING_NOTE = "車で行くときは、停められる場所を公式の案内で確かめましょう。";

// 滞在時間の根拠: いずれも公式サイトに滞在時間の目安がないため、内容に基づく見積もり
// (JAXA筑波宇宙センターの公式FAQは「90分あれば展示館・ロケット広場・ショップを見学できる」と
// しているが、60分は、その範囲内でのより短め・控えめな見積もりとして採用)
// - いちご家つくばねファーム70分: 受付・いちご狩り体験・休憩を含めた見積もり
// - 筑波実験植物園70分: 約14haの敷地に屋外・温室を合わせて見学する時間の見積もり
// - 洞峰公園30分: 公式に見学目安の記載がないため、洞峰沼のまわりを歩く軽い散策の見積もり
// - JAXA筑波宇宙センター60分→40分: 全体の時間配分の中で、展示館の見どころを絞った見積もり
//   (最終入館16:30より前の16:00着、閉館17:00より前の16:40発)
const MEMO_ICHIGO =
  "つくば駅に9時すぎごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約23分、いちご家つくばねファームに着きます。複数の品種のいちごを栽培する観光いちご園です。開園期間や時間は季節によって変わるため、訪れる前に公式サイトで確かめましょう。駐車場があるので、車を停めて向かいましょう。いちご狩りは、この観光農園の中だけにしましょう。観光農園以外の畑には入らないようにしましょう。この後は、車で約19分、筑波実験植物園へ向かいます。";

const MEMO_GARDEN =
  `いちご家つくばねファームから、車で約19分、筑波実験植物園に着きます。国立科学博物館が、植物の多様性を調査・研究するために設けた植物園です。つくば市の研究学園地区にあり、約14haの敷地に7,000種を超える植物が植えられ、屋外と温室を合わせて約3,000種が常設展示されています。研究機関の付属施設ならではの、学術的な解説とともに植物を楽しめるのが特徴です。季節ごとの企画展やイベントも開催されています。${PARKING_NOTE}この後は、車で約11分、地図と測量の科学館へ向かいます。`;

const MEMO_CHIZU =
  `筑波実験植物園から、車で約11分、地図と測量の科学館に着きます。国土交通省・国土地理院が運営する、地図と測量をテーマにした展示施設です。屋外には、日本列島を地球の丸みのまま表した大きな模型があり、上を歩いて地球の大きさや丸さを実感できます。館内には、伊能忠敬の測量に基づく地図(伊能図)の展示や、地図の歴史や測量の仕組みを、遊びながら学べる展示が並びます。${PARKING_NOTE}この後は、車で約11分、つくば駅前へ向かい、昼食をとります。`;

const MEMO_LUNCH =
  "地図と測量の科学館から、車で約11分、つくば駅前のあたりで昼食をとります。TXつくば駅前には、飲食店の入る商業施設があり、フードコートやレストラン、カフェなど、さまざまな店で昼食をとれます。お店は時期によって営業状況が変わるため、訪れる前に確かめましょう。食事を終えたら、車で約7分、つくばエキスポセンターへ向かいます。";

const MEMO_EXPO =
  `つくば駅前のあたりから、車で約7分、つくばエキスポセンターに着きます。つくば駅から歩いても行ける科学館です。屋外には高さ50mの実物大のH-IIロケットが展示され、館内には直径25.6mのドームを持つプラネタリウムをはじめ、科学の原理を体験しながら学べる展示が並びます。1985年の科学万博当時には、世界最大のドームとされていました。${PARKING_NOTE}この後は、車で約11分、洞峰公園へ向かいます。`;

const MEMO_DOHOKOEN =
  `つくばエキスポセンターから、車で約11分、洞峰公園に着きます。昭和55年(1980)7月、筑波研究学園都市の整備にあわせてつくられた、20haの総合公園です。体育館や屋内温水プール、テニスコートなどの運動施設のほか、新都市記念館、子ども向けの遊具を配置した広場、既存の自然環境を生かした洞峰沼などがあります。休園日があるため、訪れる前に公式の案内で確かめましょう。${PARKING_NOTE}この後は、車で約9分、JAXA筑波宇宙センターへ向かいます。`;

const MEMO_JAXA =
  `洞峰公園から、車で約9分、JAXA筑波宇宙センターに着きます。日本の宇宙開発を担うJAXAの中核施設です。展示棟「スペースドーム」では、本物のロケットエンジンや、国際宇宙ステーション(ISS)の日本実験棟「きぼう」の実物大モデルなどを間近に見ることができ、時間を決めて、説明員による展示解説も行われています(施設の点検や行事などで、見学できない日もあります)。見学や展示解説の案内は、公式の案内で確かめましょう。${PARKING_NOTE}見学が終わったら、車で約11分、つくば駅へ戻り、レンタカーを返しましょう。`;

const NEW_DESCRIPTION =
  "つくば駅でレンタカーを借りてめぐる日帰りプランです。観光いちご園でいちご狩りを楽しんだあと、国立科学博物館附属の筑波実験植物園、国土地理院の地図と測量の科学館で、植物と地図の世界にふれます。つくば駅前で昼食をとり、つくばエキスポセンター、洞峰公園、JAXA筑波宇宙センターをめぐる、科学と自然を楽しむ日帰りプランです。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, orderNo: true, visitTime: true, stayDurationMin: true, transitLegs: { orderBy: { orderNo: "asc" } } },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定6件に対し実際は${spots.length}件でした。書き込みを止めます`);
  for (const s of spots) {
    const exp = expectedBefore[s.id];
    if (s.orderNo !== exp.orderNo || s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stayDurationMin) {
      throw new Error(`スポット${s.id}が想定と違います(今: orderNo=${s.orderNo}, visitTime=${s.visitTime}, stay=${s.stayDurationMin})。書き込みを止めます`);
    }
    const expLeg = expectedLegs[s.id];
    if (expLeg) {
      if (s.transitLegs.length !== 1 || s.transitLegs[0].transitMode !== expLeg.mode || s.transitLegs[0].transitDurationMin !== expLeg.min) {
        throw new Error(`スポット${s.id}の区間が想定と違います。書き込みを止めます`);
      }
    } else if (s.transitLegs.length !== 0) {
      throw new Error(`スポット${s.id}(いちご家つくばねファーム)に想定外の区間があります。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の6スポット・区間はすべて想定どおりです");

  console.log("\n[予定している内容]");
  console.log(
    "Day1(7か所): いちご家つくばねファーム9:30(70分)→筑波実験植物園10:59(70分、車19分)→地図と測量の科学館12:20(45分、車11分)→つくば駅前のあたりで昼食13:16(45分、車11分)→つくばエキスポセンター14:08(60分、車7分)→洞峰公園15:19(30分、車11分)→JAXA筑波宇宙センター15:58(40分、車9分、終わり16:38)。帰りは車で約11分、つくば駅へ(終わり16:49、レンタカー返却)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: IDS.ichigo }, data: { memo: MEMO_ICHIGO } });
    await tx.spot.update({ where: { id: IDS.garden }, data: { visitTime: dt(10, 59), memo: MEMO_GARDEN } });
    await tx.spot.update({ where: { id: IDS.chizu }, data: { memo: MEMO_CHIZU } });
    await tx.spot.update({
      where: { id: IDS.lunch },
      data: { name: "つくば駅前のあたりで昼食", visitTime: dt(13, 16), stayDurationMin: 45, memo: MEMO_LUNCH, lat: 36.08265, lng: 140.111194 },
    });
    await tx.spot.update({ where: { id: IDS.expo }, data: { visitTime: dt(14, 8), memo: MEMO_EXPO } });

    const dohokoenPm = await tx.placeMaster.findFirstOrThrow({ where: { name: "洞峰公園" }, select: { id: true } });

    // JAXAのorderNoを先に7へ上げてから洞峰公園を6に挿入(unique(dayId,orderNo)の衝突回避)
    await tx.spot.update({ where: { id: IDS.jaxa }, data: { orderNo: 7, visitTime: dt(15, 58), memo: MEMO_JAXA, stayDurationMin: 40 } });

    const dohokoen = await tx.spot.create({
      data: {
        dayId: DAY_ID,
        placeMasterId: dohokoenPm.id,
        orderNo: 6,
        name: "洞峰公園",
        lat: 36.0614152,
        lng: 140.1229931,
        visitTime: dt(15, 19),
        stayDurationMin: 30,
        memo: MEMO_DOHOKOEN,
      },
    });
    await tx.spotTransitLeg.create({ data: { spotId: dohokoen.id, orderNo: 1, transitMode: "car", transitDurationMin: 11 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.garden } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.garden, orderNo: 1, transitMode: "car", transitDurationMin: 19 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.chizu } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.chizu, orderNo: 1, transitMode: "car", transitDurationMin: 11 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.lunch } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.lunch, orderNo: 1, transitMode: "car", transitDurationMin: 11 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.expo } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.expo, orderNo: 1, transitMode: "car", transitDurationMin: 7 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.jaxa } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.jaxa, orderNo: 1, transitMode: "car", transitDurationMin: 9 } });

    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESCRIPTION } });
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
