/**
 * 公開中「20af30e7 花巻温泉郷と江刺 新渡戸記念館・花巻温泉バラ園・えさし藤原の郷」
 * 2日目の「行って戻る」並びの直し(企画運営2026-11-29指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 今の並び: 5江刺の町・昼食(A)→6えさし藤原の郷(B)→7江刺の蔵まち(C)。AとC(昼食・蔵まち)
 * は近く(912m)、間に遠い藤原の郷(B、片道1.5〜1.6km)をはさんで行って戻る形になっていた。
 *
 * 【最初に検討した並び(A→C→B、藤原の郷を最後に)は不採用】法務2026-11-29指摘により、
 * 藤原の郷の閉園時刻を公式サイト(fujiwaranosato.com/information/)で確かめたところ、
 * 冬期間(11月1日〜2月末日)は9:30〜16:00・最終入園15:00だった。このしおりのseasonsは
 * summer・autumnで、11月もautumnに含まれるため、A→C→Bで藤原の郷が最後(到着15:13)に
 * なると、11月は最終入園(15:00)に間に合わない。よってこの並びは使わない。
 *
 * 【採用した並び】B→A→C(4資料館→6藤原の郷→5昼食→7蔵まち。藤原の郷を先にし、
 * 昼食と蔵まちを隣にする)。AとCが隣になり行って戻りがなくなる一方、藤原の郷は
 * 午後早い時間(12:45着)になり、冬期間の最終入園(15:00)にも十分余裕がある。
 * 7(蔵まち)は位置がそのまま(最後のスポット)なので、帰りの文(水沢江刺駅までタクシー
 * 約12分)も変える必要がない。
 *
 * 区間はすべてmeasure-routeで測り直した(法務・内容確認1 2026-11-29指摘):
 *   4→6(資料館→藤原の郷・新規): 車8084.2m/生の秒数600.1秒=10.0017分→ceil11+5=16分
 *     (表示は「10.0分」だが、キャッシュの生の秒数で確かめ、10分を超えるためceil11とした)
 *   6→5(藤原の郷→昼食・新規): 車2331m/3.9分→ceil4+5=9分
 *   5→7(昼食→蔵まち・新規): 歩912m/12.2分→ceil13分(歩き25分以内のため歩きを採用)
 *   7(蔵まち→水沢江刺駅、帰りの文・DBのleg行ではない): 車5745m/6.3分→ceil7+5=12分
 *     (位置が変わらないため、もとの「約12分」のまま。測り直しても同じ値だった)
 * どの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(spotIdの付け替えは
 * 不要。orderNoだけ5↔6を入れ替える。7は変更なし)。
 *
 * あわせて、4(資料館)の結び(「この後は、タクシーでおよそ14分の江刺の町へ向かい、
 * 昼食にしましょう。水沢から江刺の町へのバスは…」)も、次が6(藤原の郷)に変わった
 * ことに合わせて直した(内容確認1指摘。4のorderNo・時刻・滞在は変わらない)。
 *
 * 時刻: 4資料館12:29(変更なし)→6藤原の郷12:45→5昼食14:34→7蔵まち15:32、滞在70分→
 *   16:42発。最後の出発は15:00〜17:00の枠内。
 * 滞在はすべて今の長さのまま。説明文(description)は、藤原の郷が蔵まちより前のままの
 * 順(今と同じ)なので変更していない。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "20af30e7-1013-4d6e-90bb-28d40f7b2e9b";

const SPOT4_ID = "36a99ec4-5791-47db-a73d-49e5a0bdad1b"; // 奥州市武家住宅資料館(orderNo・時刻は変わらない。memoの結びだけ直す)
const SPOT5_ID = "2177cf1e-15ba-4ccd-84cd-397bdacc36bc"; // 江刺の町で昼食
const SPOT6_ID = "824d531e-eef4-4a28-b478-067cf6891411"; // えさし藤原の郷
const SPOT7_ID = "16c25574-f92a-445f-8b33-4b13128487e4"; // 江刺の蔵まちと菊田一夫記念館

const LEG5_ID = "96654180-c880-41f1-b36b-6339f4188de2";
const LEG6_ID = "a8986c55-6c52-42c8-9683-ca60c2e5adb1";
const LEG7_ID = "680a0678-c1cd-47d7-a8f8-fb4fef19758d";

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_MEMO: Record<string, string> = {
  [SPOT4_ID]:
    "高野長英記念館から歩いておよそ16分で、奥州市武家住宅資料館に着きます。江戸時代の水沢の歴史を見て学べる施設で、実際に使われていた武家の家と庭を見学できます。武家や城で使われた武具や調度品、商家や町家の日用品が並び、ガイダンス施設では、今の地図と江戸時代の初めの地図を重ねた床の展示も見られます。開館と閉館の時間、休館日は、前もって公式の案内で確かめましょう。この後は、タクシーでおよそ14分の江刺の町へ向かい、昼食にしましょう。水沢から江刺の町へのバスは、この時間に合う便がないため、タクシーを使いましょう。",
  [SPOT5_ID]:
    "武家住宅資料館から、タクシーでおよそ14分で、江刺の町に着きます。江刺では、昭和の初めごろから冬のごちそうとして、あんかけうどんが食べられてきました。タクシーを降りたところから歩いて約3分と約10分のところに、あんかけうどんを出す店があります。店ごとに休みの日や昼の時間がちがうので、出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。この後は、タクシーでおよそ9分のえさし藤原の郷へ向かいましょう。歩くと約40分かかるため、タクシーを使いましょう。",
  [SPOT6_ID]:
    "江刺の町から、タクシーでおよそ9分で、えさし藤原の郷のメインゲートに着きます。約20ヘクタールの広い敷地に、平安時代の建物を再現した大小約120棟が建つ歴史公園です。平安貴族の住まいの寝殿造を再現した「伽羅御所」や、政治の場の「政庁」などが並びます。金色堂も、建てられたころを想定し、覆いの建物のない形で再現されています。冬は閉まる時間が早くなるので、公式の案内で確かめましょう。この後は、タクシーでおよそ9分の江刺の蔵まちへ向かいましょう。歩くと約29分かかるため、タクシーを使いましょう。",
  [SPOT7_ID]:
    "えさし藤原の郷から、タクシーでおよそ9分で、江刺の蔵まちに着きます。北上川の水運で栄えた江刺の町には、今も百棟あまりの土蔵が残っています。中町の歩行者の道「蔵まちモール」を歩き、蔵の並ぶ町並みを眺めましょう。通りの近くには、明治時代の後期に建てられた赤れんがの蔵が2棟あり、東の蔵が菊田一夫記念館、西の蔵がおまつり伝承館として使われています。開館と閉館の時間、休館日は、前もって公式の案内で確かめましょう。町なかは車も通るので、気をつけて歩きましょう。帰りは、蔵まちから水沢江刺駅まで、タクシーで約12分です。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT4_ID]:
    "高野長英記念館から歩いておよそ16分で、奥州市武家住宅資料館に着きます。江戸時代の水沢の歴史を見て学べる施設で、実際に使われていた武家の家と庭を見学できます。武家や城で使われた武具や調度品、商家や町家の日用品が並び、ガイダンス施設では、今の地図と江戸時代の初めの地図を重ねた床の展示も見られます。開館と閉館の時間、休館日は、前もって公式の案内で確かめましょう。この後は、タクシーでおよそ16分のえさし藤原の郷へ向かいましょう。",
  [SPOT5_ID]:
    "えさし藤原の郷から、タクシーでおよそ9分で、江刺の町に着きます。江刺では、昭和の初めごろから冬のごちそうとして、あんかけうどんが食べられてきました。タクシーを降りたところから歩いて約3分と約10分のところに、あんかけうどんを出す店があります。店ごとに休みの日や昼の時間がちがうので、出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。この後は、歩いておよそ13分の江刺の蔵まちへ向かいましょう。",
  [SPOT6_ID]:
    "奥州市武家住宅資料館から、タクシーでおよそ16分で、えさし藤原の郷のメインゲートに着きます。約20ヘクタールの広い敷地に、平安時代の建物を再現した大小約120棟が建つ歴史公園です。平安貴族の住まいの寝殿造を再現した「伽羅御所」や、政治の場の「政庁」などが並びます。金色堂も、建てられたころを想定し、覆いの建物のない形で再現されています。冬は閉まる時間が早くなるので、公式の案内で確かめましょう。この後は、タクシーでおよそ9分の江刺の町へ向かい、昼食にしましょう。",
  [SPOT7_ID]:
    "江刺の町から、歩いておよそ13分で、江刺の蔵まちに着きます。北上川の水運で栄えた江刺の町には、今も百棟あまりの土蔵が残っています。中町の歩行者の道「蔵まちモール」を歩き、蔵の並ぶ町並みを眺めましょう。通りの近くには、明治時代の後期に建てられた赤れんがの蔵が2棟あり、東の蔵が菊田一夫記念館、西の蔵がおまつり伝承館として使われています。開館と閉館の時間、休館日は、前もって公式の案内で確かめましょう。町なかは車も通るので、気をつけて歩きましょう。帰りは、蔵まちから水沢江刺駅まで、タクシーで約12分です。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; legId: string; legMode: string; legMin: number }[] = [
  { spotId: SPOT6_ID, orderNo: 5, visitTime: timeUtc(12, 45), stay: 100, oldOrderNo: 6, oldVisitTime: [13, 37], legId: LEG6_ID, legMode: "taxi", legMin: 16 },
  { spotId: SPOT5_ID, orderNo: 6, visitTime: timeUtc(14, 34), stay: 45, oldOrderNo: 5, oldVisitTime: [12, 43], legId: LEG5_ID, legMode: "taxi", legMin: 9 },
  { spotId: SPOT7_ID, orderNo: 7, visitTime: timeUtc(15, 32), stay: 70, oldOrderNo: 7, oldVisitTime: [15, 26], legId: LEG7_ID, legMode: "walk", legMin: 13 },
];

async function main() {
  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT4_ID, ...PLAN.map((p) => p.spotId)] } } });
  if (spots.length !== 4) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

  const spot4 = byId.get(SPOT4_ID)!;
  if (spot4.memo !== OLD_MEMO[SPOT4_ID]) throw new Error("想定と違います(memo, 奥州市武家住宅資料館)");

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
  console.log(`  4. ${spot4.name}: orderNo変更なし、memoの結びのみ直す`);
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.stay}分(変更なし)`,
    );
    console.log(`     区間: ${p.legMode} ${p.legMin}分`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: SPOT4_ID }, data: { memo: NEW_MEMO[SPOT4_ID] } });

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
          title: "花巻温泉郷と江刺 新渡戸記念館・花巻温泉バラ園・えさし藤原の郷",
          note: "企画運営指示(2026-11-29、行って戻る並びの直し)により、2日目5(昼食)-6(藤原の郷)-7(蔵まち)の並びを6-5-7に変更した(昼食と蔵まちが近い(912m)のに、間に遠い藤原の郷(片道1.5〜1.6km)をはさんで行って戻る並びだったため)。最初に検討した5-7-6(藤原の郷を最後に)は不採用: 法務指摘により藤原の郷の冬期間(11月1日〜2月末日)最終入園15:00を公式サイト(fujiwaranosato.com)で確認したところ、このしおりのseasons(summer,autumn)には11月が含まれ、藤原の郷が最後(到着15:13)だと11月は入園できないため。採用した6-5-7は、藤原の郷を先に(到着12:45、どの季節でも余裕あり)、昼食と蔵まちを隣にした。4→6(新規)は車600.1秒→ceil11+5=16分(法務・内容確認1指摘で15→16分に訂正)、6→5(新規)は車3.9分→ceil4+5=9分、5→7(新規)は歩12.2分→ceil13分(25分以内のため歩き)。4(資料館)の結びも次が藤原の郷になったことに合わせて直した(内容確認1指摘)。バスの時刻表を確かめていないため、「バスはこの時間に合う便がない」という文は入れず、タクシーの一文だけにした(法務指摘、新しい事実を加えないため)。7(蔵まち)は位置が変わらないが、区間(walk13)とvisitTime(15:32)もPLANに入れて更新した(内容確認1指摘の漏れを修正)。帰りの文(水沢江刺駅までタクシー約12分、測り直しても同じ値)は変更なし。時刻は4資料館12:29(変更なし)→6藤原の郷12:45→5昼食14:34→7蔵まち15:32、滞在70分→16:42発。最後の出発は15:00〜17:00の枠内。滞在はすべて変更なし。説明文は藤原の郷が蔵まちより前のまま(順不変)のため変更なし。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
