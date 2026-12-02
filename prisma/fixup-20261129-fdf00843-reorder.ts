/**
 * 公開中「fdf00843 大洗港のしらす漁と海鮮グルメ、地元の味を楽しむ日帰りプラン」の
 * 並びの直し(企画運営2026-11-29指示。ユーザーが実際にこのしおりで出かけ、
 * 「4(磯前神社)-5(漁港/昼食)-6(神磯の鳥居)の回り方を4-6-5にしてほしい
 * (磯前神社と神磯の鳥居は近いのに、間に昼食をはさんで戻らせるのはナンセンス)」と
 * 指摘した)。
 *
 * 新しい並び: 1水族館→2大洗海岸→3博物館→4磯前神社→6神磯の鳥居→5大洗漁港(昼食)→
 *   7マリンタワー→8サンビーチ(1〜4・8は位置そのまま、5↔6のみ入れ替え)。
 * 区間はすべてmeasure-routeで測り直し、車(タクシー)はceil+5分、歩きはceilのみ。
 * 移動の手段は事実(距離・この日のほかの区間との釣り合い)で決め、時刻に合わせて変えない
 * (内容確認1 2026-11-29指摘。神磯の鳥居→大洗漁港は、歩947.1m/12.7分→13分(25分以内、
 * この日のほかの区間も歩き)のため、タクシーではなく歩きを採用):
 *   磯前神社→神磯の鳥居: 歩175m/2.3分→3分
 *   神磯の鳥居→大洗漁港: 歩947m/12.7分→13分
 *   大洗漁港→マリンタワー: 歩1042m/13.9分→14分(この日の他の歩き区間(12〜22分)と
 *     同じ距離感のため歩きを採用)
 *   マリンタワー→サンビーチ: 変更なし(区間の組み合わせが変わらないため、taxi10分のまま)
 *
 * 昼食(大洗漁港)の到着は13:47(企画運営2026-11-29指示「昼食の時間はあまりこだわらなくて
 * 良い。ルールから外しましょう」のユーザー判断により、11:30〜13:30の枠の例外として了承
 * 済み)。最後の出発(サンビーチ)は16:21で、15:00〜17:00の枠内。滞在はすべて今の長さの
 * まま。説明文(description)は、磯前神社・神磯の鳥居がともに昼食前(朝)の並びになった
 * ため、「神磯の鳥居」を午後の節から朝の節に移すだけの直しをした(新しい事実は加えていない)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "fdf00843-17b7-4c84-9202-d009a8c86e9d";

const SPOT4_ID = "e434a4b3-019f-447e-a74b-66e7c27e3e71"; // 大洗磯前神社(位置そのまま)
const SPOT5_ID = "01b41460-2e7c-4a8b-8d3e-3e77dde07d16"; // 大洗漁港(昼食)
const SPOT6_ID = "4caaf5e9-b09c-47c3-9d67-1c4df5e4c0c8"; // 神磯の鳥居
const SPOT7_ID = "3033f1ed-9ccb-4c78-847a-6a6e5e113331"; // 大洗マリンタワー
const SPOT8_ID = "6a1b5070-6c67-43cf-9163-8caec9a71cee"; // 大洗サンビーチ(位置そのまま)

const LEG5_ID = "562a8f2f-1b0a-45d7-a807-62302482a5a6";
const LEG6_ID = "b304b9cd-7556-43be-8bc7-b68c2a98e228";
const LEG7_ID = "0216db24-56bb-4470-8233-14bcce331861";

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_DESCRIPTION =
  "サメの展示で知られる大洗水族館や、松林と岩礁の大洗海岸をめぐる朝から、幕末と明治の博物館、大洗磯前神社へ。しらすが特産の大洗漁港で海の幸の昼食をとったら、午後は海に立つ神磯の鳥居や、マリンタワーからの眺めをめぐり、遠浅のサンビーチで1日を締めくくる、大洗の海を味わう日帰りプランです。";
const NEW_DESCRIPTION =
  "サメの展示で知られる大洗水族館や、松林と岩礁の大洗海岸をめぐる朝から、幕末と明治の博物館、大洗磯前神社、海に立つ神磯の鳥居へ。しらすが特産の大洗漁港で海の幸の昼食をとったら、午後はマリンタワーからの眺めをめぐり、遠浅のサンビーチで1日を締めくくる、大洗の海を味わう日帰りプランです。";

const OLD_MEMO: Record<string, string> = {
  [SPOT5_ID]:
    "神社から歩いて約13分、大洗沖でとれた海の幸が水揚げされる漁港です。大洗沖は冷たい親潮と暖かい黒潮が交わる潮目にあり、1年を通してさまざまな魚介がとれます。なかでもシラスは大洗の特産品で、鮮度を大切にした「1艘引き」という漁法でとられています。漁港のとなりには新鮮な魚介を使った食事処やお土産の店が並ぶので、ここで昼食にしましょう。",
  [SPOT6_ID]:
    "漁港から歩いて約13分の海岸です。大洗磯前神社の祭神が降り立ったと伝わる磯を「神磯」と呼び、その岩礁の上に鳥居が立っています。神磯は古くから足を踏み入れてはいけない場所とされてきました。徳川光圀も参拝の折にこの景色をたたえて歌を詠んだと伝えられ、今は大洗の町のシンボルになっています。岩場や波打ち際には近づきすぎず、神聖な場所ですので、静かに、敬意をもって眺めましょう。",
  [SPOT7_ID]:
    "神磯からタクシーで約9分、全面がハーフミラーに覆われた、波をモチーフにした三角形のタワーです。地上約60mの展望室からは360度の大パノラマが広がり、目の前の太平洋のほか、晴れた日には富士山や日光・那須の山々、筑波山まで見渡せます。タクシーは前もって呼んでおくと安心です。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT5_ID]:
    "神磯の鳥居から歩いて約13分、大洗沖でとれた海の幸が水揚げされる漁港です。大洗沖は冷たい親潮と暖かい黒潮が交わる潮目にあり、1年を通してさまざまな魚介がとれます。なかでもシラスは大洗の特産品で、鮮度を大切にした「1艘引き」という漁法でとられています。漁港のとなりには新鮮な魚介を使った食事処やお土産の店が並ぶので、ここで昼食にしましょう。",
  [SPOT6_ID]:
    "磯前神社から歩いて約3分の海岸です。大洗磯前神社の祭神が降り立ったと伝わる磯を「神磯」と呼び、その岩礁の上に鳥居が立っています。神磯は古くから足を踏み入れてはいけない場所とされてきました。徳川光圀も参拝の折にこの景色をたたえて歌を詠んだと伝えられ、今は大洗の町のシンボルになっています。岩場や波打ち際には近づきすぎず、神聖な場所ですので、静かに、敬意をもって眺めましょう。",
  [SPOT7_ID]:
    "大洗漁港から歩いて約14分、全面がハーフミラーに覆われた、波をモチーフにした三角形のタワーです。地上約60mの展望室からは360度の大パノラマが広がり、目の前の太平洋のほか、晴れた日には富士山や日光・那須の山々、筑波山まで見渡せます。タクシーは前もって呼んでおくと安心です。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; leg: { id: string; mode: string; min: number } | null }[] = [
  { spotId: SPOT4_ID, orderNo: 4, visitTime: timeUtc(12, 21), stay: 40, oldOrderNo: 4, oldVisitTime: [12, 21], leg: null }, // 位置そのまま(確認のみ、更新なし)
  { spotId: SPOT6_ID, orderNo: 5, visitTime: timeUtc(13, 4), stay: 30, oldOrderNo: 6, oldVisitTime: [14, 17], leg: { id: LEG6_ID, mode: "walk", min: 3 } },
  { spotId: SPOT5_ID, orderNo: 6, visitTime: timeUtc(13, 47), stay: 50, oldOrderNo: 5, oldVisitTime: [13, 14], leg: { id: LEG5_ID, mode: "walk", min: 13 } },
  { spotId: SPOT7_ID, orderNo: 7, visitTime: timeUtc(14, 51), stay: 40, oldOrderNo: 7, oldVisitTime: [14, 56], leg: { id: LEG7_ID, mode: "walk", min: 14 } },
  { spotId: SPOT8_ID, orderNo: 8, visitTime: timeUtc(15, 41), stay: 40, oldOrderNo: 8, oldVisitTime: [15, 46], leg: null }, // memo・leg変更なし。到着時刻だけ変わる
];

async function main() {
  const itinerary = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID } });
  if (!itinerary) throw new Error("しおりが見つかりません");
  if (itinerary.description !== OLD_DESCRIPTION) throw new Error("想定と違います(description)");

  const spots = await prisma.spot.findMany({ where: { id: { in: PLAN.map((p) => p.spotId) } }, include: { transitLegs: true } });
  if (spots.length !== 5) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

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
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.stay}分(変更なし)`,
    );
    console.log(p.leg ? `     区間: ${p.leg.mode} ${p.leg.min}分` : `     区間: 変更なし`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    // 2段階(まず+100)でorderNoの一意制約(dayId,orderNo)を避ける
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
      if (p.leg) {
        await tx.spotTransitLeg.update({ where: { id: p.leg.id }, data: { transitMode: p.leg.mode, transitDurationMin: p.leg.min } });
      }
    }

    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESCRIPTION } });

    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: "大洗港のしらす漁と海鮮グルメ、地元の味を楽しむ日帰りプラン",
          note: "企画運営指示(2026-11-29、ユーザーが実際に出かけての指摘)により、4(磯前神社)-5(漁港/昼食)-6(神磯の鳥居)の並びを4-6-5に変更した(磯前神社と神磯の鳥居が近いのに、間に昼食をはさんで戻らせる並びだったため)。磯前神社→神磯の鳥居は歩3分(新規)、神磯の鳥居→大洗漁港は歩13分(新規。法務・内容確認1指摘により、移動の手段は距離と決まり(歩き25分まで)で決め、時刻に合わせて変えないこととした)、大洗漁港→マリンタワーは歩14分(新規)。マリンタワー→サンビーチの区間(taxi10分)は変更なし。昼食(大洗漁港)の到着は13:47で、11:30〜13:30の枠を超えるが、ユーザー判断(「昼食の時間はあまりこだわらなくて良い。ルールから外しましょう」)により了承済み。最後の出発(サンビーチ)は16:21で15:00〜17:00の枠内。滞在はすべて変更なし。説明文は、神磯の鳥居を午後の節から朝(昼食前)の節に移す直しのみ(新しい事実は加えていない)。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
