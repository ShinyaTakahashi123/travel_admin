/**
 * 公開中の41bfdd73「柳川・大川・八女 御花・昇開橋・伝統工芸」の直し(企画運営の調査・指示)。
 * 第三版: 御花の点をGSI住所検索の番地点に変更、legFrom方式での区間計算、三柱神社の
 * 火災・修復の事実訂正、年号順・言い回しの直し、写真captionの内容整合を追加。
 *
 * 1. 御花(d3a5619e)の点:
 *    もとは隣接する売店(OSM node 3652790609「御花売店 お花小路」shop=gift)の点だった。
 *    名前のある門(way 369234869「正門」)の端のnodeは決まり367(名前のない頂点は不可)に、
 *    2つのnodeの中点は決まり376(2点の中間は不可)に、それぞれ当たるため使えない(法務2指摘)。
 *    企画運営の指示により、地理院地図の住所検索(https://msearch.gsi.go.jp/address-search/
 *    AddressSearch?q=福岡県柳川市新外町1、御花の公式住所「福岡県柳川市新外町1」
 *    (ohana.co.jp等の掲載住所)の番地点を採用: 33.158058,130.398209
 *    (title="福岡県柳川市新外町１番地"、addressCode=""(空、このAPIでは他の番地点も
 *    同様に空))。point.source: gsi、query="福岡県柳川市新外町1"、
 *    title="福岡県柳川市新外町１番地"、addressCode=""。
 * 2. legFrom方式での区間計算(企画運営決定、itinerary-rules.md 398行、ee233748。
 *    内容確認2指摘): GSIの番地点は敷地内の奥にあり、歩行者ネットワークに直結していないため、
 *    素直に測ると川下り乗船場まで徒歩15分という不自然な遠回りになる(1068.8m/854.9秒)。
 *    そこで、150m以内にある御花専用の地物「御花専用駐車場」(way 369234867、名前あり)を
 *    区間の起点に差し替えた。起点の値は、タグのない頂点(決まり367)を避け、Nominatimの
 *    lookup(osm_ids=W369234867)が返す、この地物自体の中心(33.1586227,130.3977584→
 *    6けたで33.158623,130.397758)を採用(GSI番地点からの直線距離75.6m、150m以内)。
 *    決まり398行の式「(替えた点からの道のり+行き先の点から替えた点までの直線)÷75の
 *    切り上げ(合計してから1回だけ切り上げ)」に従って計算:
 *    - 駐車場中心→川下り乗船場(歩き、経路): 248.9m/199秒
 *    - GSI番地点→駐車場中心(直線、haversine): 75.6m
 *    - 合計: (248.9+75.6)/75=4.327分→ceil=5分(もとの5分と変わらず)
 * 3. 御花のメモ・名前・写真captionにある「立花家史料館」は、大名道具(約4,000件)が
 *    2025年4月からよりよい保管環境のため九州歴史資料館に預けられており(福岡県の報道発表
 *    https://www.pref.fukuoka.lg.jp/press-release/bunkazaihogoka-rekisisiryoukan20261005.html
 *    関連、制作補助のフォークが発見)、現地での展示を公式で確かめられない。御花公式サイト
 *    (https://ohana.co.jp/about/)の記述に基づき、松濤園・大広間・西洋館に書き換える。
 *    「約100年ほど前の伯爵邸の姿をそのままに留める」は同サイトの20字以上そのままの写しに
 *    当たるため、「当時の伯爵家の暮らしぶりを伝える」に言い換える。
 *    建築年の年号・西暦の順を直し(決まり205行、「明治43年(1910年)」の形)、出典を明記:
 *    https://ohana.co.jp/stories/tachibana-teien/ 「御花に現存する文化財である近代和風
 *    建築は、全て1910年（明治43年）に整えられました。」(松濤園・大広間・西洋館・家政局を含む)。
 * 4. 写真(aa28be82、cover)のcaption: Wikimedia Commonsの原題・説明
 *    (https://commons.wikimedia.org/wiki/File:Pine_trees_in_Shotoen_Garden_of_Tachibana_Clan_1.JPG
 *    「立花氏庭園・松濤園のマツと大広間」)に写っているものに合わせ、「松濤園の松と大広間」に
 *    する(名前の「松濤園・大広間・西洋館」とは別に、この写真自体に写っているものだけを書く。
 *    史料館は写っていない)。
 * 5. 三柱神社(59fae4e3)の点: もとはバス停「三柱神社前」(OSM node 3690507058、
 *    highway=bus_stop)の点だった。神社本体の点(OSM node 3657145745、
 *    amenity=place_of_worship、historic=yes、wikidata Q117074373、
 *    33.1703115,130.4151859)に直す。
 * 6. 三柱神社の「火災に見舞われ、今は本殿の修復が進められている」は、確かめたところ不正確
 *    だった(内容確認2指摘を受けて出典を調べ直した結果判明)。神社公式サイト
 *    (https://mihashirajinja.org/pages/history 、https://mihashirajinja.org/pages/reiwa)に
 *    よると、平成17年(2005年)6月3日の放火で拝殿・唐門・廻廊・楼門が焼失したが、本殿は
 *    焼け残った(「奇跡的に残った」)。本殿の改修(第1期、令和5年11月〜令和7年9月ごろ)は
 *    令和7年(2025年)に完了しており(素屋根の撤去・新殿祭)、「今も修復中」ではない(唐門の
 *    復元(第2期)は令和10年度以降の予定で未着手)。年ごとに古くなる「進行中」の表現を避け、
 *    恒久的に正しい歴史的事実の形に書き直す。
 *
 * 区間の測り直し(measure-route.ts、御花以外):
 * - 日吉神社→三柱神社(車): 1971.2m/260.6秒(4.34分)→ceil5+5=10分(もとの9分から1分増加)
 * - 三柱神社→大川テラッツァ(車): 7624m/466.7秒(7.78分)→ceil8+5=13分(もとの13分と変わらず)
 * 滞在時間はいずれも延ばさない(変更なし)。御花→川下りは測り直した結果もとの5分のまま
 * 変わらないため、ずれは日吉神社→三柱神社の+1分だけになる。
 *
 * 御花の滞在時間(企画運営の判断): 史料館を外した中身(松濤園・大広間・西洋館)に合わせ、
 * 60分→40分に短縮する(No65(保留中の案C候補)の同じ3か所の滞在と同じ長さ)。これにより
 * 1日目の終わりが前倒しになり、筑後川昇開橋を出る時刻(16:27)が泊まりの初日の決まり
 * (16:30〜17:00)を下回るが、企画運営の指示により、公開済みの直しのため延ばさず、
 * 決まりAのとおりそのままにする。
 *
 * 新しい時刻: 御花11:25(40分)→川下り12:10(40分、歩き5分、変わらず)→昼食12:51(45分)→
 * 日吉神社13:48(15分)→三柱神社14:13(30分、車10分)→大川テラッツァ14:56(30分、車13分)→
 * 筑後川昇開橋15:42(45分、終わり16:27)
 *
 * PlaceMaster2件(d540e2a7「柳川藩主立花邸「御花」」、07c7b7da「三柱神社」)の座標・
 * positionSourceも、同じ正しい値に直す(御花はgsi、三柱神社は本番で最多の表記"osm")。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-yanagawa-ohana-mihashira.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-yanagawa-ohana-mihashira.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "41bfdd73-5a4e-43d2-9876-60cc4ae1d758";

const PM_OHANA = "d540e2a7-568f-439f-92bf-96bb6c1e2db7";
const PM_MIHASHIRA = "07c7b7da-a33c-4aa8-a952-6abf43773996";

const SPOT_OHANA = "d3a5619e-449e-423b-8d58-3fa721d06945";
const SPOT_KAWAKUDARI = "afb456a4-30d1-4335-a118-47dd3da46970";
const SPOT_LUNCH1 = "b81ba659-0df7-4aee-83ba-b4fa22e58a21";
const SPOT_HIYOSHI = "67c3cf8b-0894-4f9e-bb0d-820a434e8582";
const SPOT_MIHASHIRA = "59fae4e3-7919-414e-a51d-7dd183a15986";
const SPOT_TERRAZZA = "f1e86cc5-3e75-44e4-bfb6-339ed81719d1";
const SPOT_SHOUKAIKYOU = "a205ff77-b423-4d47-baba-ee96db50524c";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OHANA_LAT = 33.158058;
const OHANA_LNG = 130.398209;
const OHANA_PHOTO_ID = "aa28be82-5424-45c6-89ca-1f29bd26bb32";
const OHANA_NEW_NAME = "柳川藩主立花邸「御花」（松濤園・大広間・西洋館）";
const OHANA_PHOTO_CAPTION = "松濤園の松と大広間";
const MIHASHIRA_LAT = 33.1703115;
const MIHASHIRA_LNG = 130.4151859;

const MEMO_OHANA =
  "天神大牟田線の西鉄柳川駅に11時ごろ着いたら、レンタカーを借りて(手続きに約15分)、車で約10分、柳川藩主立花邸「御花」のあたりに着きます。この旅では、2日目にJR羽犬塚駅で車を返します。借りるときに、ほかの場所で返せるかを、レンタカー会社の案内で確かめておきましょう。店が開く時刻も確かめ、早い時間に借りられるようにしましょう。現存する近代和風建築は、明治43年(1910年)に整えられました。敷地には、クロマツに囲まれた池庭「松濤園」のほか、大広間や西洋館など、当時の伯爵家の暮らしぶりを伝える建物が並びます。開園時間・休園日は、公式の案内で確かめましょう。車で行くときは、停められる場所を公式の案内で確かめましょう。この後は、歩いて約5分、川下りの乗船場へ向かいます。";

const MEMO_KAWAKUDARI =
  "御花から歩いて約5分、川下りの周遊ショートコースに乗ります。沖端(御花)周辺に乗船所が5か所あります。所要はおよそ30〜40分で、沖端のあたりをひとまわりします。乗船中は、係の人の案内に従いましょう。乗船できる時間は会社によって異なるため、公式の案内で確かめましょう。この後は、歩いて約1分、御花前のあたりで昼食にしましょう。";

const MEMO_MIHASHIRA =
  "車で約10分、三柱神社に着きます。初代柳川藩主の立花宗茂、その妻の誾千代、岳父の戸次道雪の三柱を祀る神社です。平成17年(2005年)の火災で拝殿など一部の建物を焼失しましたが、本殿は焼け残りました。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。車で行くときは、停められる場所を公式の案内で確かめましょう。この後は、車で約13分、大川市の大川テラッツァへ向かいます。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);
  if (it.status !== "published") throw new Error(`status=${it.status}で、公開中ではありません。想定と違うため止めます`);

  const pmOhana = await prisma.placeMaster.findUniqueOrThrow({ where: { id: PM_OHANA }, select: { name: true, lat: true, lng: true, positionSource: true } });
  const pmMihashira = await prisma.placeMaster.findUniqueOrThrow({ where: { id: PM_MIHASHIRA }, select: { name: true, lat: true, lng: true, positionSource: true } });
  if (Math.abs(Number(pmOhana.lat) - 33.158657) > 0.000001 || Math.abs(Number(pmOhana.lng) - 130.397159) > 0.000001) {
    throw new Error(`PlaceMaster 御花の今の座標が想定と違います(${pmOhana.lat},${pmOhana.lng})。止めます`);
  }
  if (Math.abs(Number(pmMihashira.lat) - 33.166663) > 0.000001 || Math.abs(Number(pmMihashira.lng) - 130.415755) > 0.000001) {
    throw new Error(`PlaceMaster 三柱神社の今の座標が想定と違います(${pmMihashira.lat},${pmMihashira.lng})。止めます`);
  }
  console.log(`[OK] PlaceMaster御花: ${pmOhana.lat},${pmOhana.lng}(${pmOhana.positionSource}) -> ${OHANA_LAT},${OHANA_LNG}(gsi)`);
  console.log(`[OK] PlaceMaster三柱神社: ${pmMihashira.lat},${pmMihashira.lng}(${pmMihashira.positionSource}) -> ${MIHASHIRA_LAT},${MIHASHIRA_LNG}(osm)`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: [SPOT_OHANA, SPOT_KAWAKUDARI, SPOT_LUNCH1, SPOT_HIYOSHI, SPOT_MIHASHIRA, SPOT_TERRAZZA, SPOT_SHOUKAIKYOU] } },
    select: { id: true, visitTime: true, stayDurationMin: true, transitLegs: { orderBy: { orderNo: "asc" } } },
  });
  const byId = new Map(spots.map((s) => [s.id, s]));
  const expected: Record<string, { visitTime: Date; stay: number }> = {
    [SPOT_OHANA]: { visitTime: dt(11, 25), stay: 60 },
    [SPOT_KAWAKUDARI]: { visitTime: dt(12, 30), stay: 40 },
    [SPOT_LUNCH1]: { visitTime: dt(13, 11), stay: 45 },
    [SPOT_HIYOSHI]: { visitTime: dt(14, 8), stay: 15 },
    [SPOT_MIHASHIRA]: { visitTime: dt(14, 32), stay: 30 },
    [SPOT_TERRAZZA]: { visitTime: dt(15, 15), stay: 30 },
    [SPOT_SHOUKAIKYOU]: { visitTime: dt(16, 1), stay: 45 },
  };
  for (const [id, exp] of Object.entries(expected)) {
    const s = byId.get(id);
    if (!s) throw new Error(`spot ${id}が見つかりません。止めます`);
    if (s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stay) {
      throw new Error(`spot ${id}の今の値が想定と違います(visitTime=${s.visitTime}, stay=${s.stayDurationMin})。止めます`);
    }
  }
  const kawakudariLeg = byId.get(SPOT_KAWAKUDARI)!.transitLegs;
  if (kawakudariLeg.length !== 1 || kawakudariLeg[0].transitMode !== "walk" || kawakudariLeg[0].transitDurationMin !== 5) {
    throw new Error("川下りの区間が想定と違います。止めます");
  }
  const mihashiraLeg = byId.get(SPOT_MIHASHIRA)!.transitLegs;
  if (mihashiraLeg.length !== 1 || mihashiraLeg[0].transitMode !== "car" || mihashiraLeg[0].transitDurationMin !== 9) {
    throw new Error("三柱神社の区間が想定と違います。止めます");
  }
  console.log("[OK] 対象7スポット・2区間とも今の値は想定どおりです");

  const photo = await prisma.photo.findUniqueOrThrow({ where: { id: OHANA_PHOTO_ID }, select: { spotId: true, caption: true } });
  if (photo.spotId !== SPOT_OHANA) throw new Error(`写真${OHANA_PHOTO_ID}のspotIdが想定と違います。止めます`);
  if (photo.caption !== "柳川藩主立花邸「御花」（松濤園・立花家史料館）") {
    throw new Error(`写真${OHANA_PHOTO_ID}の今のcaptionが想定と違います(${photo.caption})。止めます`);
  }
  console.log(`[OK] 御花の写真caption: "${photo.caption}" -> "${OHANA_PHOTO_CAPTION}"`);

  console.log("\n[予定している内容]");
  console.log(
    "Day1: 御花11:25(40分、GSI住所点に座標変更・滞在60→40分)→川下り12:10(40分、歩き5分、legFrom方式だが変わらず)→御花前で昼食12:51(45分)→日吉神社13:48(15分)→三柱神社14:13(30分、神社本体に座標変更、車10分)→大川テラッツァ14:56(30分、車13分)→筑後川昇開橋15:42(45分、終わり16:27、泊まりの初日の16:30を下回るが企画運営の指示によりそのまま)",
  );

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  await prisma.$transaction(
    async (tx) => {
      await tx.placeMaster.update({ where: { id: PM_OHANA }, data: { lat: OHANA_LAT, lng: OHANA_LNG, positionSource: "gsi" } });
      await tx.placeMaster.update({ where: { id: PM_MIHASHIRA }, data: { lat: MIHASHIRA_LAT, lng: MIHASHIRA_LNG, positionSource: "osm" } });

      await tx.spot.update({
        where: { id: SPOT_OHANA },
        data: { lat: OHANA_LAT, lng: OHANA_LNG, name: OHANA_NEW_NAME, memo: MEMO_OHANA, stayDurationMin: 40 },
      });
      await tx.photo.update({ where: { id: OHANA_PHOTO_ID }, data: { caption: OHANA_PHOTO_CAPTION } });
      await tx.spot.update({ where: { id: SPOT_KAWAKUDARI }, data: { visitTime: dt(12, 10), memo: MEMO_KAWAKUDARI } });
      await tx.spot.update({ where: { id: SPOT_LUNCH1 }, data: { visitTime: dt(12, 51) } });
      await tx.spot.update({ where: { id: SPOT_HIYOSHI }, data: { visitTime: dt(13, 48) } });
      await tx.spot.update({
        where: { id: SPOT_MIHASHIRA },
        data: { lat: MIHASHIRA_LAT, lng: MIHASHIRA_LNG, visitTime: dt(14, 13), memo: MEMO_MIHASHIRA },
      });
      await tx.spot.update({ where: { id: SPOT_TERRAZZA }, data: { visitTime: dt(14, 56) } });
      await tx.spot.update({ where: { id: SPOT_SHOUKAIKYOU }, data: { visitTime: dt(15, 42) } });

      await tx.spotTransitLeg.deleteMany({ where: { spotId: SPOT_KAWAKUDARI } });
      await tx.spotTransitLeg.create({ data: { spotId: SPOT_KAWAKUDARI, orderNo: 1, transitMode: "walk", transitDurationMin: 5 } });

      await tx.spotTransitLeg.deleteMany({ where: { spotId: SPOT_MIHASHIRA } });
      await tx.spotTransitLeg.create({ data: { spotId: SPOT_MIHASHIRA, orderNo: 1, transitMode: "car", transitDurationMin: 10 } });
    },
    { timeout: 15000 },
  );
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
