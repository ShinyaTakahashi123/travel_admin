/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#10 那須いちご狩り(df7271d1)。
 * 第一版(leg時刻のみ、sha 97a487...)は全面却下、第二版(全面書き直し、sha 2ded3bcc...)も
 * 内容確認2・法務2の指摘で6点ほど残り、今回が第三版。
 *
 * 第三版での直し(内容確認2・法務2 2026-11-25指摘に対応):
 * - 昼食の点: 第二版では道の駅友愛の森そのものの座標を使っていたため、那須街道のOSM上の
 *   実在のway(id 415744755)上の実在のnode(id 5895639029、37.040783,140.014559、
 *   那須街道の終端付近)に差し替え。道の駅はそのまま昼食の点にしない(企画運営2026-11-06)
 * - 殺生石→温泉神社→昼食の車の流れ: 殺生石の駐車場に車を置いて温泉神社まで歩くため、
 *   温泉神社見学後は「歩いて約4分、殺生石の駐車場まで戻り、車で約15分」の2区間
 *   (walk4+car14)にする(内容確認2指摘、#64柳川「御花」と同じ考え方)。殺生石のメモに、
 *   殺生石・温泉神社が駐車場を共有していることを明記
 * - 区間の再計測(新しい昼食の点、measure-route.ts car): 車は殺生石の駐車場から出るため、
 *   殺生石の点(37.101572,139.999027)から昼食の点まで測る必要があった(第三版では誤って
 *   温泉神社の点から測っていたのを内容確認2の指摘で修正): raw9.6分→ceil10+5=15分
 *   (歩き4分+車15分、第三版の「車で約14分」は温泉神社の点からの誤った値だった)。
 *   昼食→どうぶつ王国 raw19.3分→ceil20+5=25分(変更なし)
 * - 1か所目の書き出しを「那須塩原駅に9時前ごろ着いたら、駅の近くでレンタカーを借りて
 *   (手続きに15分ほど)、車で約19分」の形に(決まり1章、9:30到着から逆算)
 * - 駐車場の一言(「車で行くときは、停められる場所を公式の案内で確かめましょう」)を、
 *   殺生石・昼食・どうぶつ王国・ステンドグラス美術館・南ヶ丘牧場に追加(いちごの森は
 *   既存の「駐車場があるので、車を停めて向かいましょう」のままでよいとの指摘)
 * - 昼食の文: 出典のある店が1軒のため、決まり388の2文(「出かける日に開いているか、
 *   前もって確かめましょう。」「開いていないときに備えて、軽い食べものを用意しておくと
 *   安心です。」)を追加。食べものの種類(那須和牛など)は事実として残すが、店名・価格・
 *   献立名は書かない
 * - いちごの森: 「(30分食べ放題)」は料金プランの言い方(決まり228の考え方)のため本文から
 *   外し、「いちご狩りは時間が決まっているので、公式サイトで確かめましょう」に差し替え。
 *   30分食べ放題の事実は、滞在50分の根拠としてこのコメントに残す
 *   (出典: https://www.okashinoshiro.co.jp/facilities/ichigo/「いちご狩り30分食べ放題」)
 * - 殺生石: 「弓の名手たちに追いつめられて退治された」を、那須町観光協会の言い方
 *   (「勅命の軍が鏑矢で射止めた」)に合わせ「朝廷の命を受けた軍に鏑矢で射止められた」に修正
 * - 滞在の根拠(1行ずつ、公式の所要時間の記載がないものは内容に基づく見積もりと明記):
 *   那須温泉神社25分: 公式サイトに所要時間の記載なし。小規模な神社の参拝・見学時間として見積もり
 *   那須どうぶつ王国60分: 公式スケジュール(https://nasu-oukoku.com/?page_id=260)に
 *     「ザ・キャッツ(所要時間:25分)」「BROAD(所要時間:25分)」とあり、園内を回りながら
 *     ショー1つを見る時間として見積もり
 *   那須ステンドグラス美術館60分: 公式サイトに所要時間の記載なし。マナーハウス本館・礼拝堂の
 *     複数の展示室を順に見学する時間として見積もり
 *   南ヶ丘牧場50分: 公式サイトに所要時間の記載なし。体験1つ・動物とのふれあい・売店を
 *     含めた時間として見積もり
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-nasu-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-nasu-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "df7271d1-8bcb-4e05-a142-bb33e425fce1";
const DAY_ID = "468695c0-fd4b-4c20-af9c-208df69e6178";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const IDS = {
  ichigo: "cc9db79a-f746-421f-9e0c-2bddc366f314",
  sesshoseki: "b49271b8-ed6b-4853-b2b1-6e85e62fe968",
  yuzen: "10ea5230-ead0-42f4-b847-d65e07cc759c",
  oukoku: "e8cc59be-4ef5-4490-b653-c1e8f3d2243f",
  sgm: "74048eda-8707-4554-b8fd-fda99e6dc8b3",
  bokujo: "373433f2-657f-47e6-9edc-085c32a181d7",
};

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  [IDS.ichigo]: { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 70 },
  [IDS.sesshoseki]: { orderNo: 2, visitTime: dt(11, 5), stayDurationMin: 45 },
  [IDS.yuzen]: { orderNo: 3, visitTime: dt(11, 55), stayDurationMin: 25 },
  [IDS.oukoku]: { orderNo: 4, visitTime: dt(12, 35), stayDurationMin: 100 },
  [IDS.sgm]: { orderNo: 5, visitTime: dt(14, 30), stayDurationMin: 60 },
  [IDS.bokujo]: { orderNo: 6, visitTime: dt(15, 40), stayDurationMin: 50 },
};

const expectedLegs: Record<string, { mode: string; min: number }> = {
  [IDS.sesshoseki]: { mode: "car", min: 25 },
  [IDS.yuzen]: { mode: "walk", min: 5 },
  [IDS.oukoku]: { mode: "car", min: 15 },
  [IDS.sgm]: { mode: "car", min: 15 },
  [IDS.bokujo]: { mode: "car", min: 10 },
};

const PARKING_NOTE = "車で行くときは、停められる場所を公式の案内で確かめましょう。";

const MEMO_ICHIGO =
  "那須塩原駅に9時前ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約19分、那須高原農園「いちごの森」に着きます。栃木県が育成した品種のいちごなどを楽しめる観光いちご園で、ハウスは立ったまま摘み取れる高設栽培です。いちご狩りは時間が決まっているので、公式サイトで確かめましょう。開催期間は例年12月ごろから5月ごろまでですが、年や天候、当日の受け入れ状況によって変わるほか、当日先着順のため、訪れる前に公式サイトで確かめ、必要なら予約についても確認しましょう。駐車場があるので、車を停めて向かいましょう。いちご狩りは、この観光農園の中だけにしましょう。周辺には出荷用のいちご畑も広がっていますが、観光農園以外の畑には入らないようにしましょう。この後は、車で約21分、殺生石へ向かいます。";

const MEMO_SESSHOSEKI =
  `いちごの森から、車で約21分、殺生石に着きます。松尾芭蕉が「奥の細道」の道中で立ち寄ったことでも知られる、国指定名勝の巨石です。朝廷の命を受けた軍に鏑矢で射止められた九尾の狐が、化して毒石になったという伝説が伝わり、周辺は硫化水素などの火山ガスが噴出する「賽の河原」と呼ばれる荒涼とした景観が広がります。令和4年(2022)3月、石が真っ二つに割れ、慰霊祭と平和祈願祭が執り行われました。割れた状態を今も見ることができます。遊歩道は整備されていますが、ガスの噴出する場所には近づかないよう、案内表示に従いましょう。那須岳は活火山です。火山の情報や規制を、気象庁や現地の最新の案内で確かめましょう。${PARKING_NOTE}殺生石の駐車場に車を停めたまま、歩いて那須温泉神社も見学できます。この後は、歩いて約4分、那須温泉神社へ向かいます。`;

const MEMO_YUZEN =
  "殺生石から、歩いて約4分、那須温泉神社に着きます。延長5年(927)にまとめられた延喜式神名帳にもその名が記される、由緒ある神社です。第34代・舒明天皇の時代、狩人が白鹿を追ってこの地に至った際、温泉の神を名乗る翁が現れたという創建の言い伝えが残ります。大己貴命・少彦名命・誉田別命の三柱を祀っています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。見学が終わったら、歩いて約4分、殺生石の駐車場まで戻り、車で約15分、那須街道沿いのあたりへ向かい、昼食をとります。";

const MEMO_LUNCH =
  `那須温泉神社から、歩いて約4分、殺生石の駐車場まで戻り、車で約15分、那須街道沿いのあたりで昼食をとります。${PARKING_NOTE}那須和牛など地元の食材を使った料理を出す店があります。出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。食事を終えたら、車で約25分、那須どうぶつ王国へ向かいます。`;

const MEMO_OUKOKU =
  `那須街道沿いのあたりから、車で約25分、那須どうぶつ王国に着きます。カピバラなどの小動物とふれあえる屋内中心の「王国タウン」と、うさぎとのふれあいや鳥のショーなどを楽しむ屋外の「王国ファーム」からなる動物園です。冬(12月中旬ごろ〜3月中旬ごろ)は、積雪や寒さのため王国タウンのみの営業になり、王国ファームは閉鎖されます。開催期間や内容は年によって変わることがあるので、訪れる前に公式サイトの営業カレンダーで確かめましょう。${PARKING_NOTE}この後は、車で約24分、那須ステンドグラス美術館へ向かいます。`;

const MEMO_SGM =
  `那須どうぶつ王国から、車で約24分、那須ステンドグラス美術館に着きます。イギリス・コッツウォルズ地方の貴族の館(マナーハウス)をモチーフにした石造りの建物で、1800年代のアンティークステンドグラスを中心に展示しています。壁一面がステンドグラスで飾られた礼拝堂もあります。休館日があるため、訪れる前に公式サイトで確かめましょう。${PARKING_NOTE}この後は、車で約11分、南ヶ丘牧場へ向かいます。`;

const MEMO_BOKUJO =
  `那須ステンドグラス美術館から、車で約11分、南ヶ丘牧場に着きます。昭和23年(1948)創業の牧場です。牛や羊、ポニーなどの動物とふれあえるほか、バター作りやアイスクリーム作りの体験もできます。体験の内容や予約の要否は、公式サイトで確かめましょう。売店では、牧場で作ったチーズやソフトクリームも楽しめます。${PARKING_NOTE}見学が終わったら、車で約29分、那須塩原駅へ戻り、レンタカーを返しましょう。`;

const NEW_DESCRIPTION =
  "那須塩原駅でレンタカーを借りて那須高原をめぐる日帰りプランです。観光いちご園でいちご狩りを楽しんだあと、九尾の狐伝説で知られる殺生石と、隣接する古社・那須温泉神社をめぐります。昼食をとったら、那須どうぶつ王国で動物とふれあい、那須ステンドグラス美術館を見学して、南ヶ丘牧場で那須の牧場風景を楽しみます。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true, description: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, dayId: true, orderNo: true, visitTime: true, stayDurationMin: true, transitLegs: { orderBy: { orderNo: "asc" } } },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定6件に対し実際は${spots.length}件でした。書き込みを止めます`);
  for (const s of spots) {
    const exp = expectedBefore[s.id];
    if (s.dayId !== DAY_ID || s.orderNo !== exp.orderNo || s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stayDurationMin) {
      throw new Error(`スポット${s.id}が想定と違います(今: dayId=${s.dayId}, orderNo=${s.orderNo}, visitTime=${s.visitTime}, stay=${s.stayDurationMin})。書き込みを止めます`);
    }
    const expLeg = expectedLegs[s.id];
    if (expLeg) {
      if (s.transitLegs.length !== 1 || s.transitLegs[0].transitMode !== expLeg.mode || s.transitLegs[0].transitDurationMin !== expLeg.min) {
        throw new Error(`スポット${s.id}の区間が想定と違います。書き込みを止めます`);
      }
    } else if (s.transitLegs.length !== 0) {
      throw new Error(`スポット${s.id}(いちごの森)に想定外の区間があります。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の6スポット・区間はすべて想定どおりです");

  console.log("\n[予定している内容]");
  console.log(
    "Day1(7か所): いちごの森9:30(50分)→殺生石10:41(30分)→那須温泉神社11:15(25分)→那須街道沿いのあたりで昼食11:59(45分、新規)→那須どうぶつ王国13:09(60分)→那須ステンドグラス美術館14:33(60分)→南ヶ丘牧場15:44(50分、終わり16:34)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    // orderNoを大きい番号から先にずらす(unique制約を避けるため)
    await tx.spot.update({ where: { id: IDS.bokujo }, data: { orderNo: 7, visitTime: dt(15, 44), memo: MEMO_BOKUJO } });
    await tx.spot.update({ where: { id: IDS.sgm }, data: { orderNo: 6, visitTime: dt(14, 33), memo: MEMO_SGM } });
    await tx.spot.update({
      where: { id: IDS.oukoku },
      data: { orderNo: 5, name: "那須どうぶつ王国", visitTime: dt(13, 9), stayDurationMin: 60, memo: MEMO_OUKOKU },
    });

    await tx.spot.create({
      data: {
        dayId: DAY_ID,
        orderNo: 4,
        name: "那須街道沿いのあたりで昼食",
        lat: 37.040783,
        lng: 140.014559,
        visitTime: dt(11, 59),
        stayDurationMin: 45,
        memo: MEMO_LUNCH,
        transitLegs: {
          create: [
            { orderNo: 1, transitMode: "walk", transitDurationMin: 4 },
            { orderNo: 2, transitMode: "car", transitDurationMin: 15 },
          ],
        },
      },
    });

    await tx.spot.update({ where: { id: IDS.yuzen }, data: { visitTime: dt(11, 15), memo: MEMO_YUZEN } });
    await tx.spot.update({ where: { id: IDS.sesshoseki }, data: { visitTime: dt(10, 41), stayDurationMin: 30, memo: MEMO_SESSHOSEKI } });
    await tx.spot.update({ where: { id: IDS.ichigo }, data: { stayDurationMin: 50, memo: MEMO_ICHIGO } });

    // 区間の直し(measure-route.tsによる再計測・新区間)
    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.sesshoseki } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.sesshoseki, orderNo: 1, transitMode: "car", transitDurationMin: 21 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.yuzen } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.yuzen, orderNo: 1, transitMode: "walk", transitDurationMin: 4 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.oukoku } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.oukoku, orderNo: 1, transitMode: "car", transitDurationMin: 25 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.sgm } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.sgm, orderNo: 1, transitMode: "car", transitDurationMin: 24 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.bokujo } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.bokujo, orderNo: 1, transitMode: "car", transitDurationMin: 11 } });

    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESCRIPTION } });
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
