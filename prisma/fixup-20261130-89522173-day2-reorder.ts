/**
 * 公開中「89522173 湯畑の湯けむりと雪見の露天風呂。冬の草津でゆったり湯めぐり」
 * 2日目の「行って戻る」並びの直し(企画運営2026-11-29指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 今の並び: 5白根神社(A)→6道の駅 草津運動茶屋公園(B)→7西の河原通り(C)。AとC(白根神社・
 * 西の河原通り)は近く(344m)、間に遠い道の駅(B、片道1.4〜2.2km)をはさんで行って戻る
 * 形になっていた(しかも今の歩きの区間(31分・29分)はどちらも歩き25分の決まりを超えていた)。
 * 新しい並び: 5→7(C)→6(B)(AとCを隣にし、Bを最後に回す。行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-routeで測り直した(手段は距離と決まり(歩き25分まで)で決めた):
 *   5→7(白根神社→西の河原通り・新規): 歩343.7m/275.1秒=4.585分→ceil5分
 *   7→6(西の河原通り→道の駅・新規): 歩2162.7m/1730.2秒=28.84分で25分を超えるため歩けず、
 *     車1438.5m/144.7秒=2.41分→ceil3+5=8分のタクシーにした
 * どちらの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(spotIdの付け替えは
 * 不要。orderNoだけ6↔7を入れ替える)。
 *
 * 帰りの分(DBのleg行ではない、6(道の駅、新しい最後のスポット)の結びの文): もとの7
 * (西の河原通り)の帰り文「歩いておよそ7分の草津温泉バスターミナルまで戻り」は、道の駅
 * からの帰りの文に変わるため、measure-routeで測り直した。道の駅→バスターミナル
 * (36.6205241,138.5963667、Nominatimで確認): 歩1886.2m/1508.9秒=25.15分で25分を
 * わずかに超えるため歩けず、車1145.8m/80.8秒=1.35分→ceil2+5=7分のタクシーにした。
 * 路線バスでおよそ25分の長野原草津口駅へ、の文はそのまま。
 *
 * 開館時間の出典(法務2026-11-30指摘。道の駅の新しい到着15:05・滞在41分→15:46発が
 * 閉館時間に収まるか確認): 2階ベルツ記念館は草津町公式頁(town.kusatsu.gunma.jp/
 * s002/040/010/1485310375253/index.html)で9:00〜16:30・無休(季節による変更なしで、
 * このしおりのseasons=["winter"]でも同じ)。15:05〜15:46の滞在は収まる。令和8年12月
 * 9日(水)はメンテナンス休館(道の駅公式サイトmichinoeki-932.jp/news/171/)だが、
 * これは不定期の特定日の休館(通年の決まりではない)のため、公開中の他のしおりと同様、
 * 直す対象にはしない。
 *
 * 時刻: 5白根神社13:47(変更なし)→7西の河原通り14:22→6道の駅15:05、滞在41分→15:46発。
 * このしおりは1泊2日(最終日)なので、最後の出発は15:00〜17:00の枠(2泊以上の最終日の
 * 14:30〜15:00の枠は適用外)。
 * 滞在はすべて今の長さのまま。説明文(description)はこの2日目の並びを具体的に述べて
 * いないため変更していない。7(西の河原通り)の旅の締めくくりの文は6(道の駅)に移し、
 * 7の旧い締めくくり・つながりの文は6への案内に替えた(新しい事実は加えていない)。
 * あわせて、5(白根神社)の結び(「続いては、歩いておよそ31分の道の駅へ」)も次が7
 * (西の河原通り)に変わったことに合わせて直した(orderNo・時刻・滞在は変わらない)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "89522173-3b95-4393-a808-5ed5d465d85b";

const SPOT5_ID = "e2de01fe-ab49-4ab2-84dd-e5ceca0c6d71"; // 白根神社(orderNo・時刻は変わらない。memoの結びだけ直す)
const SPOT6_ID = "063f227b-8553-4f7b-8343-464fddea22cc"; // 道の駅 草津運動茶屋公園
const SPOT7_ID = "c0ceb352-1604-46fc-808f-e12ce6f45616"; // 西の河原通り

const LEG6_ID = "f0a60b5e-25e1-40d0-a407-a8953d1b097d";
const LEG7_ID = "46911aa5-df95-4006-934e-64c24707f22a";

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_MEMO: Record<string, string> = {
  [SPOT5_ID]:
    "地蔵の湯からは歩いておよそ6分です。白根神社は、温泉街を見下ろす高台に立つ神社です。西にそびえる草津白根山への信仰が始まりと考えられ、今も山の上に奥宮があります。祭神は、草津温泉を開いたという伝説の残る日本武尊で、明治6年(1873)に今の場所へ移されました。広い境内には、たくさんの石楠花が植えられており、季節になると花が境内を彩ります。静かに、敬意をもってお参りください。続いては、歩いておよそ31分の道の駅 草津運動茶屋公園へ向かいましょう。",
  [SPOT6_ID]:
    "白根神社からは歩いておよそ31分です。道の駅 草津運動茶屋公園は、標高1,231mに位置し、全国の道の駅の中で2番目に高い場所にあるとされています。2階のベルツ記念館では、明治時代に来日し、日本各地の温泉を研究したドイツ人医師、エルヴィン・フォン・ベルツ博士の足跡を紹介しています。国道を挟んで向かい側の施設とは、エレベーター付きの展望歩道橋で結ばれており、橋の上からは雪に覆われた草津の山々を見渡すことができます。日本の温泉研究にゆかりの深い医師の足跡と、雪景色のパノラマを楽しんでみましょう。続いては、歩いておよそ29分の西の河原通りへ向かいましょう。",
  [SPOT7_ID]:
    "道の駅からは歩いておよそ29分です。西の河原通りは、湯畑から西の河原公園へと続く、草津温泉街のメインストリートです。通り沿いには、温泉まんじゅうや温泉たまご、ご当地ソフトクリームなどを売る店が軒を連ねています。旅の最後に、雪の残る温泉街の風情を眺めながら、ゆっくりと歩いてみましょう。見学を終えたら、歩いておよそ7分の草津温泉バスターミナルまで戻り、路線バスでおよそ25分の長野原草津口駅へ向かいましょう。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT5_ID]:
    "地蔵の湯からは歩いておよそ6分です。白根神社は、温泉街を見下ろす高台に立つ神社です。西にそびえる草津白根山への信仰が始まりと考えられ、今も山の上に奥宮があります。祭神は、草津温泉を開いたという伝説の残る日本武尊で、明治6年(1873)に今の場所へ移されました。広い境内には、たくさんの石楠花が植えられており、季節になると花が境内を彩ります。静かに、敬意をもってお参りください。続いては、歩いておよそ5分の西の河原通りへ向かいましょう。",
  [SPOT6_ID]:
    "西の河原通りからはタクシーでおよそ8分です。道の駅 草津運動茶屋公園は、標高1,231mに位置し、全国の道の駅の中で2番目に高い場所にあるとされています。2階のベルツ記念館では、明治時代に来日し、日本各地の温泉を研究したドイツ人医師、エルヴィン・フォン・ベルツ博士の足跡を紹介しています。国道を挟んで向かい側の施設とは、エレベーター付きの展望歩道橋で結ばれており、橋の上からは雪に覆われた草津の山々を見渡すことができます。日本の温泉研究にゆかりの深い医師の足跡と、雪景色のパノラマを楽しんでみましょう。帰りは、タクシーでおよそ7分の草津温泉バスターミナルまで戻り、路線バスでおよそ25分の長野原草津口駅へ向かいましょう。",
  [SPOT7_ID]:
    "白根神社からは歩いておよそ5分です。西の河原通りは、湯畑から西の河原公園へと続く、草津温泉街のメインストリートです。通り沿いには、温泉まんじゅうや温泉たまご、ご当地ソフトクリームなどを売る店が軒を連ねています。雪の残る温泉街の風情を眺めながら、ゆっくりと歩いてみましょう。続いては、タクシーでおよそ8分の道の駅 草津運動茶屋公園へ向かいましょう。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; legId: string; legMode: string; legMin: number }[] = [
  { spotId: SPOT7_ID, orderNo: 6, visitTime: timeUtc(14, 22), stay: 35, oldOrderNo: 7, oldVisitTime: [15, 58], legId: LEG7_ID, legMode: "walk", legMin: 5 },
  { spotId: SPOT6_ID, orderNo: 7, visitTime: timeUtc(15, 5), stay: 41, oldOrderNo: 6, oldVisitTime: [14, 48], legId: LEG6_ID, legMode: "taxi", legMin: 8 },
];

async function main() {
  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT5_ID, ...PLAN.map((p) => p.spotId)] } } });
  if (spots.length !== 3) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

  const spot5 = byId.get(SPOT5_ID)!;
  if (spot5.memo !== OLD_MEMO[SPOT5_ID]) throw new Error("想定と違います(memo, 白根神社)");

  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    if (!s) throw new Error(`想定と違います(見つからず): ${p.spotId}`);
    if (s.orderNo !== p.oldOrderNo) throw new Error(`想定と違います(orderNo, ${s.name}): ${s.orderNo}`);
    if (s.stayDurationMin !== p.stay) throw new Error(`想定と違います(stay, ${s.name}): ${s.stayDurationMin}`);
    const [oh, om] = p.oldVisitTime;
    if (s.visitTime?.getUTCHours() !== oh || s.visitTime?.getUTCMinutes() !== om) throw new Error(`想定と違います(visitTime, ${s.name})`);
    if (s.memo !== OLD_MEMO[p.spotId]) throw new Error(`想定と違います(memo, ${s.name})`);
  }

  console.log("[確認]");
  console.log(`  5. ${spot5.name}: orderNo変更なし、memoの結びのみ直す`);
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.stay}分(変更なし)`,
    );
    console.log(`     区間: ${p.legMode} ${p.legMin}分`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: SPOT5_ID }, data: { memo: NEW_MEMO[SPOT5_ID] } });

    for (const p of PLAN) {
      await tx.spot.update({ where: { id: p.spotId }, data: { orderNo: p.orderNo + 100 } });
    }
    for (const p of PLAN) {
      await tx.spot.update({
        where: { id: p.spotId },
        data: { orderNo: p.orderNo, visitTime: p.visitTime, memo: NEW_MEMO[p.spotId] },
      });
      await tx.spotTransitLeg.update({ where: { id: p.legId }, data: { transitMode: p.legMode, transitDurationMin: p.legMin } });
    }

    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: "湯畑の湯けむりと雪見の露天風呂。冬の草津でゆったり湯めぐり",
          note: "企画運営指示(2026-11-29、行って戻る並びの直し)により、2日目5(白根神社)-6(道の駅)-7(西の河原通り)の並びを5-7-6に変更した(白根神社と西の河原通りが近い(344m)のに、間に遠い道の駅(片道1.4〜2.2km)をはさんで行って戻る並びだったため。もとの歩きの区間(31分・29分)はいずれも歩き25分の決まりを超えていた)。5→7(新規)は歩5分、7→6(新規)は歩28.84分で25分を超えるためタクシー8分(車144.7秒→ceil3+5)にした。帰りの分(6道の駅の結び)は、道の駅→バスターミナルが歩25.15分でわずかに25分を超えるため、タクシー7分(車80.8秒→ceil2+5)に直した。時刻は5白根神社13:47(変更なし)→7西の河原通り14:22→6道の駅15:05、滞在41分→15:46発。1泊2日の最終日のため最後の出発は15:00〜17:00の枠(2泊以上の最終日の枠は適用外)。滞在はすべて変更なし。説明文はこの並びを具体的に述べていないため変更なし。7の旅の締めくくりの文を6に移し、7の旧いつながりの文を6への案内に替えた。あわせて5(白根神社)の結びも直した(新しい事実は加えていない)。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
