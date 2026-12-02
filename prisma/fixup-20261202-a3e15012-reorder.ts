/**
 * 公開中「a3e15012 フラワーロードと運河クルーズ、定番のハウステンボス日帰りプラン」
 * 1日目の「行って戻る」並びの直し(企画運営2026-11-29指示→2026-12-02再指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 今の並び: 4ドムトールン(A)→5パレス ハウステンボス(B)→6アムステルダムシティ(C)。AとC
 * (ドムトールン・アムステルダムシティ)は近く(195m)、間に遠いパレス(B、片道約650m)を
 * はさんで行って戻る形になっていた。新しい並び: 4→6(C)→5(AとCを隣にし、Bを最後に
 * 回す。行き先・滞在(パレス・アムステルダムシティ)は変えない)。
 *
 * 【昼食の時間について(法務指摘・企画運営判断2026-12-02)】今の本番では、ドムトールン
 * 11:30+45分=12:15発→歩15分→パレス13:25着で、この間の約55分が昼食の時間だった(区間の
 * すきまに隠れていた)。並びを4→6→5に変えると、ドムトールン→アムステルダムシティが
 * 歩3分で着いてしまい、昼食の時間がなくなる。企画運営の判断により、ドムトールンの
 * 滞在を45→100分にのばし、区間のすきまにあった昼食(約55分)を滞在に入れて見える形にした。
 * 昼食の一文(「このあたりで昼食にしましょう。」)はドムトールンのmemoにそのまま残す。
 *
 * 区間はmeasure-routeで測り直した(法務が再確認済み):
 *   4→6(ドムトールン→アムステルダムシティ・新規): 歩195m/2.6分→ceil3分
 *   6→5(アムステルダムシティ→パレス・新規): 歩653m/8.7分→ceil9分
 * どの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(spotIdの付け替えは
 * 不要。orderNoだけ5↔6を入れ替える)。
 *
 * 時刻: 4ドムトールン11:30着・滞在100分(45→100)→13:10発→歩3分→6アムステルダムシティ
 *   13:13着・滞在60分(変更なし)→14:13発→歩9分→5パレス14:22着・滞在105分(変更なし)
 *   →16:07発。最後の出発は15:00〜17:00の枠内。
 * パレスの営業時間(法務が公式で確認): https://www.huistenbosch.co.jp/opentime/facility/
 *   「パレス ハウステンボス 10:00～20:00 ※バロック式庭園（本苑）18:00クローズ／
 *   ハウステンボス美術館 10:00～18:00 ※最終受付17:30」。14:22着・16:07発なら、庭園・
 *   美術館とも間に合う(このページは当日の営業時間の表で季節により変わることがあるが、
 *   18時より前に出るため余裕がある)。
 *
 * memo: 6(アムステルダムシティ)の書き出しに「昼食のあとは、」を加え(昼食の直後に来る
 * ため。内容確認1指摘)、結びを「この後は、園の南にあるパレス ハウステンボスへ
 * 向かいましょう。」に直した。5(パレス)の書き出しを「アムステルダムシティから、」に
 * 直し、結びに「ハウステンボスの一日を締めくくりましょう。」を追加した(1日の最後に
 * 来るため)。「ヨーロッパの街角を歩くような気分で、」は宮殿・庭園には合わないため
 * 削除した(法務指摘)。
 * 説明文(description)の行き先の順も、新しい並びに合わせて「アムステルダムシティ→
 * パレス」に入れ替えた(言葉は変えず順だけ変更。法務指摘)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "a3e15012-77c4-44cc-a9c8-122166b98c68";

const SPOT4_ID = "110af0b6-25bc-4e90-a3df-81f21c134f03"; // ドムトールン
const SPOT5_ID = "0fcd677a-0496-4626-b4ad-02758754f12c"; // パレス ハウステンボス
const SPOT6_ID = "33cf1174-338d-4cf8-8cae-ac8e862a639b"; // アムステルダムシティの街並み

const LEG5_ID = "d92cc0dc-9d08-41a6-b54a-d6616d96a292"; // もと4→5(A→B)。新しくは6→5
const LEG6_ID = "a61b4fb5-99c3-449f-b749-11280f0c4c3c"; // もと5→6(B→C)。新しくは4→6

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_DESC =
  "朝は車で、国の重要文化財の旧佐世保無線電信所（針尾送信所）へ。そのあとハウステンボスに入り、風車と花畑のフラワーロード、運河をめぐるクルーザー、地上80mの展望室があるドムトールン、オランダの宮殿を再現したパレス ハウステンボス、花時計のあるアムステルダムシティの街並みを歩いてめぐる日帰りプランです。";
const NEW_DESC =
  "朝は車で、国の重要文化財の旧佐世保無線電信所（針尾送信所）へ。そのあとハウステンボスに入り、風車と花畑のフラワーロード、運河をめぐるクルーザー、地上80mの展望室があるドムトールン、花時計のあるアムステルダムシティの街並み、オランダの宮殿を再現したパレス ハウステンボスを歩いてめぐる日帰りプランです。";

const OLD_MEMO: Record<string, string> = {
  [SPOT5_ID]:
    "昼食のあとは、園の南にあるパレス ハウステンボスへ。オランダ王室の特別な承認を受けて、ウィレム＝アレクサンダー国王が住まいとしている宮殿の外観を忠実に再現した建物で、「ハウステンボス」という名前もこの宮殿に由来します。宮殿の後ろに広がるバロック式庭園は、18世紀に設計されながら実現しなかった「幻の庭園」をよみがえらせたものです。館内の美術館では、さまざまな展示が行われています。",
  [SPOT6_ID]:
    "パレス ハウステンボスから歩いて、園の中ほどのアムステルダムシティへ。広場のまわりには、オランダのゴーダ市を再現した街並みが広がり、スタッドハウスの建物のまわりは季節の花で彩られています。花時計も人気の撮影スポットです。人が多い場所なので、まわりに気をつけて歩きましょう。ヨーロッパの街角を歩くような気分で、ハウステンボスの一日を締めくくりましょう。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT5_ID]:
    "アムステルダムシティから、園の南にあるパレス ハウステンボスへ。オランダ王室の特別な承認を受けて、ウィレム＝アレクサンダー国王が住まいとしている宮殿の外観を忠実に再現した建物で、「ハウステンボス」という名前もこの宮殿に由来します。宮殿の後ろに広がるバロック式庭園は、18世紀に設計されながら実現しなかった「幻の庭園」をよみがえらせたものです。館内の美術館では、さまざまな展示が行われています。ハウステンボスの一日を締めくくりましょう。",
  [SPOT6_ID]:
    "昼食のあとは、ドムトールンから歩いて、園の中ほどのアムステルダムシティへ。広場のまわりには、オランダのゴーダ市を再現した街並みが広がり、スタッドハウスの建物のまわりは季節の花で彩られています。花時計も人気の撮影スポットです。人が多い場所なので、まわりに気をつけて歩きましょう。この後は、園の南にあるパレス ハウステンボスへ向かいましょう。",
};

const PLAN: {
  spotId: string;
  name: string;
  oldOrderNo: number;
  newOrderNo: number;
  oldVisitTime: [number, number];
  newVisitTime: [number, number];
  oldStay: number;
  newStay: number;
  legId?: string;
  oldLegMin?: number;
  newLegMin?: number;
}[] = [
  { spotId: SPOT4_ID, name: "ドムトールン", oldOrderNo: 4, newOrderNo: 4, oldVisitTime: [11, 30], newVisitTime: [11, 30], oldStay: 45, newStay: 100 },
  { spotId: SPOT6_ID, name: "アムステルダムシティの街並み", oldOrderNo: 6, newOrderNo: 5, oldVisitTime: [15, 30], newVisitTime: [13, 13], oldStay: 60, newStay: 60, legId: LEG6_ID, oldLegMin: 20, newLegMin: 3 },
  { spotId: SPOT5_ID, name: "パレス ハウステンボス", oldOrderNo: 5, newOrderNo: 6, oldVisitTime: [13, 25], newVisitTime: [14, 22], oldStay: 105, newStay: 105, legId: LEG5_ID, oldLegMin: 15, newLegMin: 9 },
];

async function main() {
  const it = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { id: true, title: true, status: true, description: true } });
  if (!it) throw new Error("しおりが見つかりません");
  if (it.status !== "published") throw new Error(`想定外の状態です: ${it.status}`);
  if (it.description !== OLD_DESC) throw new Error("想定と違います(description)");

  const spots = await prisma.spot.findMany({ where: { id: { in: PLAN.map((p) => p.spotId) } } });
  if (spots.length !== 3) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    if (!s) throw new Error(`想定と違います(見つからず): ${p.spotId}`);
    if (s.orderNo !== p.oldOrderNo) throw new Error(`想定と違います(orderNo, ${s.name}): ${s.orderNo}`);
    if (s.stayDurationMin !== p.oldStay) throw new Error(`想定と違います(stay, ${s.name}): ${s.stayDurationMin}`);
    const [oh, om] = p.oldVisitTime;
    if (s.visitTime?.getUTCHours() !== oh || s.visitTime?.getUTCMinutes() !== om) throw new Error(`想定と違います(visitTime, ${s.name})`);
    if (p.spotId in OLD_MEMO && s.memo !== OLD_MEMO[p.spotId]) throw new Error(`想定と違います(memo, ${s.name})`);
    if (p.legId) {
      const leg = await prisma.spotTransitLeg.findUnique({ where: { id: p.legId } });
      if (!leg || leg.transitDurationMin !== p.oldLegMin) throw new Error(`想定と違います(leg, ${s.name})`);
    }
  }

  console.log("[確認]");
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.name}: orderNo ${p.oldOrderNo}→${p.newOrderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.newVisitTime[0]}:${String(p.newVisitTime[1]).padStart(2, "0")}, 滞在${p.oldStay}→${p.newStay}分`,
    );
    if (p.legId) console.log(`     区間: ${p.oldLegMin}分→${p.newLegMin}分`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    for (const p of PLAN) {
      await tx.spot.update({ where: { id: p.spotId }, data: { orderNo: p.newOrderNo + 100 } });
    }
    for (const p of PLAN) {
      await tx.spot.update({
        where: { id: p.spotId },
        data: {
          orderNo: p.newOrderNo,
          visitTime: timeUtc(p.newVisitTime[0], p.newVisitTime[1]),
          stayDurationMin: p.newStay,
          ...(p.spotId in NEW_MEMO ? { memo: NEW_MEMO[p.spotId] } : {}),
        },
      });
      if (p.legId && p.newLegMin !== undefined) {
        await tx.spotTransitLeg.update({ where: { id: p.legId }, data: { transitDurationMin: p.newLegMin } });
      }
    }
    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESC } });

    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: "フラワーロードと運河クルーズ、定番のハウステンボス日帰りプラン",
          note: "企画運営指示(2026-11-29、行って戻る並びの直し)により、1日目4(ドムトールン)-5(パレス)-6(アムステルダムシティ)の並びを4-6-5に変更した(ドムトールンとアムステルダムシティが近い(195m)のに、間に遠いパレス(片道約650m)をはさんで行って戻る並びだったため)。4→6(新規)は歩3分、6→5(新規)は歩9分。並びを変えると、もと区間のすきま(約55分)に隠れていた昼食の時間がなくなるため、企画運営の判断により、ドムトールンの滞在を45→100分にのばし、昼食の時間を滞在に入れて見える形にした(昼食の一文はドムトールンのmemoにそのまま残した)。時刻: 4ドムトールン11:30着・滞在100分→13:10発→6アムステルダムシティ13:13着・滞在60分(変更なし)→14:13発→5パレス14:22着・滞在105分(変更なし)→16:07発(最後の出発は15:00〜17:00の枠内)。パレスの営業時間は公式(https://www.huistenbosch.co.jp/opentime/facility/、パレス10:00-20:00・庭園18:00クローズ・美術館10:00-18:00最終受付17:30)で14:22着・16:07発が間に合うことを確認した。memo: 6の書き出しに「昼食のあとは、」を加え結びをパレスへの案内に直し、5の書き出しをアムステルダムシティからに直し結びに締めくくりの一文を加えた(「ヨーロッパの街角を歩くような気分で、」は宮殿・庭園に合わないため削除)。説明文の行き先の順もアムステルダムシティ→パレスに入れ替えた(言葉は変えず順のみ)。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
