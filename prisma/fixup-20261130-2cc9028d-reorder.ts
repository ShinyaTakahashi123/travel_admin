/**
 * 公開中「2cc9028d 富山県美術館と岩瀬の街並み、港町富山を巡る1泊2日」
 * 2日目の「行って戻る」並びの直し(企画運営2026-11-29指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 今の並び: 2岩瀬カナル会館(A)→3岩瀬大町通り(B)→4岩瀬諏訪神社(C)→5馬場家。AとC
 * (カナル会館・諏訪神社)は近く(344m)、間に遠い大町通り(B、片道約440m)をはさんで
 * 行って戻る形になっていた。新しい並び: 2→4(C)→3(B)→5(AとCを隣にし、Bを5の直前に
 * 回す。馬場家は大町通りのすぐそば(27m)にあるため、新たな行って戻りは生まれない)。
 *
 * 区間はすべてmeasure-routeで測り直した:
 *   2→4(カナル会館→諏訪神社・新規): 歩344m/4.6分→ceil5分
 *   4→3(諏訪神社→大町通り・新規): 歩442m/5.9分→ceil6分
 *   3→5(大町通り→馬場家・新規): 歩27m/0.4分→ceil1分
 * どの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(spotIdの付け替えは
 * 不要。orderNoだけ3↔4を入れ替える。5→6は変わらない)。
 *
 * 6(富山港展望台)・7(岩瀬浜)は区間・orderNoは変わらないが、5(馬場家)の到着が早まった
 * ことで到着時刻が繰り上がる(内容確認1指摘。当初のPLANに入れ忘れていた)。
 *
 * 時刻: 2カナル会館10:14(変更なし)→4諏訪神社11:19→3大町通り11:55→5馬場家13:48→
 *   6富山港展望台14:48→7岩瀬浜15:29、滞在55分→16:24発。1泊2日の最終日のため
 *   最後の出発は15:00〜17:00の枠内。
 * 滞在はすべて今の長さのまま。お昼ごはん(3大町通り)の時刻の枠はもう無いため、並びの
 * 自然な結果として受け入れた。説明文(description)はこの並びを具体的に述べていないため
 * 変更していない。2(カナル会館)の結び、4(諏訪神社)・3(大町通り)・5(馬場家)の書き出しと
 * 結びのつながりを新しい並びに合わせて直した(新しい事実は加えていない)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "2cc9028d-6456-4f57-8ed1-9bbe7496e754";

const SPOT2_ID = "09248ea0-4523-4249-9806-e39518ee0988"; // 岩瀬カナル会館(orderNo・時刻は変わらない。memoの結びだけ直す)
const SPOT3_ID = "ee6723ff-e5e2-450a-95a3-abd5f508afd0"; // 岩瀬大町通り
const SPOT4_ID = "28ad23bb-912d-4f37-a4d9-2caf52a4438f"; // 岩瀬諏訪神社
const SPOT5_ID = "091d4b15-5c6b-4848-b5ba-b29c6e4290d2"; // 馬場家(orderNo変更なし)
const SPOT6_ID = "35fe110f-7569-4ab3-ad53-e2919cabd96b"; // 富山港展望台(orderNo・区間変更なし。visitTimeのみ)
const SPOT7_ID = "9dc7b1e2-7100-405e-babe-08b0498430d3"; // 岩瀬浜(同上)

const LEG3_ID = "62ef7a9e-a945-4622-bdad-903a25b506ab"; // もと2→3(A→B)
const LEG4_ID = "cc21a980-5b7a-4de3-917e-3be2433ca4cb"; // もと3→4(B→C)
const LEG5_ID = "4de033ce-ec20-4a5c-94b8-bc0a021aa387"; // もと4→5(C→5)

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_MEMO: Record<string, string> = {
  [SPOT2_ID]:
    "中島閘門を見学したら、車で約14分の岩瀬カナル会館へ向かいましょう。岩瀬運河のほとりに立つ、平成6年(1994)開業の施設で、富岩水上ラインの発着点のひとつにもなっています。館内には、岩瀬の特産品を扱う売店や、曳山祭りの資料、地元の工芸品などを紹介する展示ラウンジがあり、自転車の貸し出しも行っています。運河を眺めながら食事を楽しめるレストランも入っているので、休憩がてら立ち寄るのにぴったりです。見学を終えたら、歩いて岩瀬大町通りへ向かいましょう。",
  [SPOT3_ID]:
    "岩瀬カナル会館を見学したら、歩いて約10分の岩瀬大町通りへ向かいましょう。ここ岩瀬は、江戸時代前期から北前船の寄港地として栄えた港町で、通りには往時の繁栄を伝える重厚な町家が軒を連ねています。明治6年の大火で町の多くが焼失したものの、その後、北前船交易で得た財力によって次々と再建されたのが、今に残るこの町並みです。通り沿いには、国指定重要文化財の「森家」をはじめ、歴史ある建物が点在しています。森家は現在、耐震補強工事のため休館中です。再開の時期は公式サイトで確かめましょう。ガラス工房やカフェ、地元の食材を使った飲食店も点在しているので、お昼ごはんを兼ねて、食べ歩きを楽しみながらそぞろ歩きましょう。富山駅からは乗り換えなしのポートラム(富山地方鉄道富山港線)で、岩瀬浜駅まで一本です。港町ならではの落ち着いた町並みを、歩いてみましょう。見学を終えたら、歩いて岩瀬諏訪神社へ向かいましょう。",
  [SPOT4_ID]:
    "岩瀬大町通りを散策したら、歩いて約6分の岩瀬諏訪神社へ向かいましょう。万治2年(1659)、神通川の氾濫で東岩瀬へ移り住んだ人々が、もとの西岩瀬にあった諏訪神社の分霊を勧請したのが始まりと伝わる神社です。毎年5月に行われる「岩瀬曳山車祭」の中心となる神社です。北前船で栄えた港町・岩瀬の人々の暮らしと、今も息づく祭りの文化を伝える神社です。今も祈りが続く神社ですので、境内では静かに、敬意をもってお参りしましょう。見学を終えたら、歩いて馬場家へ向かいましょう。",
  [SPOT5_ID]:
    "岩瀬諏訪神社を参拝したら、歩いて約6分の馬場家へ向かいましょう。北前船の船主・廻船問屋として活躍した家系で、岩瀬に残る有力な廻船問屋「岩瀬五大家」の筆頭格として知られています。現在の建物は、明治6年(1873)の東岩瀬の大火のあと、焼け残った古材も使いながら再建されたもので、平成28年(2016)には国の登録有形文化財に指定されました。板の間や畳の間、新座敷のほか、およそ30mにおよぶ土間「トオリニワ」や、33畳もの広さを持つ大広間「オイ」など、北前船で栄えた廻船問屋の暮らしぶりを伝える空間が今に残っています。前蔵や米蔵など、当時の蔵も見学できます。時間帯によっては、館内でのガイドの説明も行われているので、詳しくは現地で確かめましょう。見学を終えたら、歩いて富山港展望台へ向かいましょう。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT2_ID]:
    "中島閘門を見学したら、車で約14分の岩瀬カナル会館へ向かいましょう。岩瀬運河のほとりに立つ、平成6年(1994)開業の施設で、富岩水上ラインの発着点のひとつにもなっています。館内には、岩瀬の特産品を扱う売店や、曳山祭りの資料、地元の工芸品などを紹介する展示ラウンジがあり、自転車の貸し出しも行っています。運河を眺めながら食事を楽しめるレストランも入っているので、休憩がてら立ち寄るのにぴったりです。見学を終えたら、歩いて岩瀬諏訪神社へ向かいましょう。",
  [SPOT3_ID]:
    "岩瀬諏訪神社を参拝したら、歩いて約6分の岩瀬大町通りへ向かいましょう。ここ岩瀬は、江戸時代前期から北前船の寄港地として栄えた港町で、通りには往時の繁栄を伝える重厚な町家が軒を連ねています。明治6年の大火で町の多くが焼失したものの、その後、北前船交易で得た財力によって次々と再建されたのが、今に残るこの町並みです。通り沿いには、国指定重要文化財の「森家」をはじめ、歴史ある建物が点在しています。森家は現在、耐震補強工事のため休館中です。再開の時期は公式サイトで確かめましょう。ガラス工房やカフェ、地元の食材を使った飲食店も点在しているので、お昼ごはんを兼ねて、食べ歩きを楽しみながらそぞろ歩きましょう。富山駅からは乗り換えなしのポートラム(富山地方鉄道富山港線)で、岩瀬浜駅まで一本です。港町ならではの落ち着いた町並みを、歩いてみましょう。見学を終えたら、歩いて馬場家へ向かいましょう。",
  [SPOT4_ID]:
    "岩瀬カナル会館を見学したら、歩いて約5分の岩瀬諏訪神社へ向かいましょう。万治2年(1659)、神通川の氾濫で東岩瀬へ移り住んだ人々が、もとの西岩瀬にあった諏訪神社の分霊を勧請したのが始まりと伝わる神社です。毎年5月に行われる「岩瀬曳山車祭」の中心となる神社です。北前船で栄えた港町・岩瀬の人々の暮らしと、今も息づく祭りの文化を伝える神社です。今も祈りが続く神社ですので、境内では静かに、敬意をもってお参りしましょう。見学を終えたら、歩いて岩瀬大町通りへ向かいましょう。",
  [SPOT5_ID]:
    "岩瀬大町通りを散策したら、歩いて約1分の馬場家へ向かいましょう。北前船の船主・廻船問屋として活躍した家系で、岩瀬に残る有力な廻船問屋「岩瀬五大家」の筆頭格として知られています。現在の建物は、明治6年(1873)の東岩瀬の大火のあと、焼け残った古材も使いながら再建されたもので、平成28年(2016)には国の登録有形文化財に指定されました。板の間や畳の間、新座敷のほか、およそ30mにおよぶ土間「トオリニワ」や、33畳もの広さを持つ大広間「オイ」など、北前船で栄えた廻船問屋の暮らしぶりを伝える空間が今に残っています。前蔵や米蔵など、当時の蔵も見学できます。時間帯によっては、館内でのガイドの説明も行われているので、詳しくは現地で確かめましょう。見学を終えたら、歩いて富山港展望台へ向かいましょう。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; legId: string | null; legMin: number | null }[] = [
  { spotId: SPOT4_ID, orderNo: 3, visitTime: timeUtc(11, 19), stay: 30, oldOrderNo: 4, oldVisitTime: [13, 22], legId: LEG4_ID, legMin: 5 },
  { spotId: SPOT3_ID, orderNo: 4, visitTime: timeUtc(11, 55), stay: 112, oldOrderNo: 3, oldVisitTime: [11, 24], legId: LEG3_ID, legMin: 6 },
  { spotId: SPOT5_ID, orderNo: 5, visitTime: timeUtc(13, 48), stay: 55, oldOrderNo: 5, oldVisitTime: [13, 58], legId: LEG5_ID, legMin: 1 },
  { spotId: SPOT6_ID, orderNo: 6, visitTime: timeUtc(14, 48), stay: 30, oldOrderNo: 6, oldVisitTime: [14, 58], legId: null, legMin: null },
  { spotId: SPOT7_ID, orderNo: 7, visitTime: timeUtc(15, 29), stay: 55, oldOrderNo: 7, oldVisitTime: [15, 39], legId: null, legMin: null },
];

async function main() {
  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT2_ID, ...PLAN.map((p) => p.spotId)] } } });
  if (spots.length !== 6) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

  const spot2 = byId.get(SPOT2_ID)!;
  if (spot2.memo !== OLD_MEMO[SPOT2_ID]) throw new Error("想定と違います(memo, 岩瀬カナル会館)");

  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    if (!s) throw new Error(`想定と違います(見つからず): ${p.spotId}`);
    if (s.orderNo !== p.oldOrderNo) throw new Error(`想定と違います(orderNo, ${s.name}): ${s.orderNo}`);
    if (s.stayDurationMin !== p.stay) throw new Error(`想定と違います(stay, ${s.name}): ${s.stayDurationMin}`);
    const [oh, om] = p.oldVisitTime;
    if (s.visitTime?.getUTCHours() !== oh || s.visitTime?.getUTCMinutes() !== om) throw new Error(`想定と違います(visitTime, ${s.name})`);
    if (p.spotId in OLD_MEMO && s.memo !== OLD_MEMO[p.spotId]) throw new Error(`想定と違います(memo, ${s.name})`);
  }

  console.log("[確認]");
  console.log(`  2. ${spot2.name}: orderNo変更なし、memoの結びのみ直す`);
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.stay}分(変更なし)`,
    );
    console.log(p.legId ? `     区間: walk ${p.legMin}分` : `     区間: 変更なし`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: SPOT2_ID }, data: { memo: NEW_MEMO[SPOT2_ID] } });

    for (const p of PLAN) {
      await tx.spot.update({ where: { id: p.spotId }, data: { orderNo: p.orderNo + 100 } });
    }
    for (const p of PLAN) {
      await tx.spot.update({
        where: { id: p.spotId },
        data: {
          orderNo: p.orderNo,
          visitTime: p.visitTime,
          ...(p.spotId in NEW_MEMO ? { memo: NEW_MEMO[p.spotId] } : {}),
        },
      });
      if (p.legId) {
        await tx.spotTransitLeg.update({ where: { id: p.legId }, data: { transitDurationMin: p.legMin! } });
      }
    }

    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: "富山県美術館と岩瀬の街並み、港町富山を巡る1泊2日",
          note: "企画運営指示(2026-11-29、行って戻る並びの直し)により、2日目2(カナル会館)-3(大町通り)-4(諏訪神社)の並びを2-4-3に変更した(カナル会館と諏訪神社が近い(344m)のに、間に遠い大町通り(片道約440m)をはさんで行って戻る並びだったため)。馬場家(5)が大町通りのすぐそば(27m)にあるため、大町通りを4番目に置いても新たな行って戻りは生まれない。2→4(新規)は歩5分、4→3(新規)は歩6分、3→5(新規)は歩1分。6(展望台)・7(岩瀬浜)は区間・orderNo変更なしだが到着時刻は繰り上がる(内容確認1指摘、当初PLANへの入れ忘れを修正)。時刻は2カナル会館10:14(変更なし)→4諏訪神社11:19→3大町通り11:55→5馬場家13:48→6富山港展望台14:48→7岩瀬浜15:29、滞在55分→16:24発。1泊2日の最終日のため最後の出発は15:00〜17:00の枠内。滞在はすべて変更なし。説明文はこの並びを具体的に述べていないため変更なし。2(カナル会館)の結び、4・3・5の書き出しと結びのつながりを新しい並びに合わせて直した(新しい事実は加えていない)。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
