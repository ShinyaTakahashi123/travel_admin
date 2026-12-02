/**
 * 公開中「c50525bc 富岡・甘楽 富岡製糸場・一之宮貫前神社・楽山園」
 * 1日目の「行って戻る」並びの直し(企画運営2026-11-29指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 今の並び: 1富岡製糸場(A)→2セカイト(B)→3龍光寺(C)→4昼食(上州富岡駅のあたり)。AとC
 * (製糸場・龍光寺)は近く(702m)、間に遠いセカイト(B、片道約670〜580m)をはさんで
 * 行って戻る形になっていた。新しい並び: 1→3(C)→2(B)→4(AとCを隣にし、Bを4の直前に
 * 回す。昼食はセカイトのすぐそば(100m)にあるため、新たな行って戻りは生まれない)。
 *
 * 区間はすべてmeasure-routeで測り直した:
 *   1→3(製糸場→龍光寺・新規): 歩702m/9.4分→ceil10分
 *   3→2(龍光寺→セカイト・新規): 歩672m/9.0分→ceil9分
 *   2→4(セカイト→昼食・新規): 歩100m/1.3分→ceil2分
 * どの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(spotIdの付け替えは
 * 不要。orderNoだけ2↔3を入れ替える。4以降は変わらない)。
 *
 * 時刻: 1製糸場9:30(変更なし)→3龍光寺10:55→2セカイト11:24→4昼食11:56→5岡部温故館
 *   13:05→6貫前神社13:42→7楽山園14:47→8資料館15:38→9こんにゃくパーク16:25、滞在20分→
 *   16:45発。最後の出発は15:00〜17:00の枠内。
 * 滞在はすべて今の長さのまま。昼食の時刻はもう枠がないため、並びの自然な結果として
 * 受け入れた。説明文(description)はこの並びを具体的に述べていないため変更していない。
 * 1(製糸場)の結び、3(龍光寺)・2(セカイト)・4(昼食)の書き出しと結びのつながりを
 * 新しい並びに合わせて直した(新しい事実は加えていない)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "c50525bc-99e7-4dfc-90ec-12236b2b16ac";

const SPOT1_ID = "53748b82-51a7-4a20-9120-b3ae39b0e90e"; // 富岡製糸場(orderNo・時刻は変わらない。memoの結びだけ直す)
const SPOT2_ID = "012450ab-46e9-4694-b647-983524baa628"; // 群馬県立世界遺産センター「セカイト」
const SPOT3_ID = "53af9832-f49c-457e-912a-ddb423f2b60a"; // 龍光寺
const SPOT4_ID = "41e0d055-7a39-4b88-a4b2-2385e766a7b4"; // 上州富岡駅のあたりで昼食
const SPOT5_ID = "cb6af346-d0a2-4c35-887d-c405ca3671db"; // 富岡市立岡部温故館(orderNo・区間変更なし。visitTimeのみ)
const SPOT6_ID = "76ff2750-c050-46dd-af29-c24769f5f0a4"; // 一之宮貫前神社(同上)
const SPOT7_ID = "b39ad403-8012-492b-9bdb-6f1514af27fe"; // 楽山園(同上)
const SPOT8_ID = "5ca015cf-9083-466f-a3e7-66217fe78305"; // 甘楽町歴史民俗資料館(同上)
const SPOT9_ID = "cb5dab44-cb44-46d5-956b-65df20486f97"; // こんにゃくパーク(同上)

const LEG2_ID = "61712944-504f-4a75-a675-d491101510f1"; // もと1→2(A→B)
const LEG3_ID = "53d81fff-3c21-4fba-ae7b-9b5881fa98dc"; // もと2→3(B→C)
const LEG4_ID = "cd1647f5-5eac-44ad-93ca-f7da4ca4fe55"; // もと3→4(C→4)

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_MEMO: Record<string, string> = {
  [SPOT1_ID]:
    "高崎駅でレンタカーを借りて(手続きに約15分)、そこから車で約33分、宮本町駐車場に着きます。富岡製糸場に専用の駐車場はないため、周辺の市営駐車場を利用します(公式の案内で確かめましょう)。そこから歩いて約9分で富岡製糸場に着きます。明治のはじめ、生糸を海外に輸出しようとした政府が、西洋の技術を取り入れて建てた工場で、世界文化遺産として登録されています。国宝の東置繭所・西置繭所は繭を貯蔵した倉庫で、国宝の繰糸所は繭から糸を取る作業が行われた建物です。当時は世界最大規模とされる器械製糸工場でした。開場時間・休場日は、公式の案内で確かめましょう。この旅の行き先には、同じ曜日に休む施設がいくつかあります。出かける日の各施設の休館日を、前もって公式の案内で確かめておくと安心です。この後は、歩いて約13分、群馬県立世界遺産センター「セカイト」へ向かいます。",
  [SPOT2_ID]:
    "富岡製糸場から歩いて約13分、群馬県立世界遺産センター「セカイト」に着きます。世界遺産の価値や、群馬の絹産業・絹文化について紹介する施設です。開館時間・休館日は、公式の案内で確かめましょう。この後は、歩いて約9分、龍光寺へ向かいます。",
  [SPOT3_ID]:
    "セカイトから歩いて約9分、龍光寺に着きます。富岡製糸場で働いた工女の墓があります。境内の大イチョウは富岡市の天然記念物で、推定樹齢は約400年とされています。墓のまわりでは、静かに過ごしましょう。この後は、歩いて約10分、上州富岡駅のあたりで昼食にしましょう。",
  [SPOT4_ID]:
    "龍光寺から歩いて約10分、上州富岡駅のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、駐車場までの歩き約6分と、車で約18分を合わせて、あわせて約24分で、富岡市立岡部温故館へ向かいます。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT1_ID]:
    "高崎駅でレンタカーを借りて(手続きに約15分)、そこから車で約33分、宮本町駐車場に着きます。富岡製糸場に専用の駐車場はないため、周辺の市営駐車場を利用します(公式の案内で確かめましょう)。そこから歩いて約9分で富岡製糸場に着きます。明治のはじめ、生糸を海外に輸出しようとした政府が、西洋の技術を取り入れて建てた工場で、世界文化遺産として登録されています。国宝の東置繭所・西置繭所は繭を貯蔵した倉庫で、国宝の繰糸所は繭から糸を取る作業が行われた建物です。当時は世界最大規模とされる器械製糸工場でした。開場時間・休場日は、公式の案内で確かめましょう。この旅の行き先には、同じ曜日に休む施設がいくつかあります。出かける日の各施設の休館日を、前もって公式の案内で確かめておくと安心です。この後は、歩いて約10分、龍光寺へ向かいます。",
  [SPOT2_ID]:
    "龍光寺から歩いて約9分、群馬県立世界遺産センター「セカイト」に着きます。世界遺産の価値や、群馬の絹産業・絹文化について紹介する施設です。開館時間・休館日は、公式の案内で確かめましょう。この後は、歩いて約2分、上州富岡駅のあたりで昼食にしましょう。",
  [SPOT3_ID]:
    "富岡製糸場から歩いて約10分、龍光寺に着きます。富岡製糸場で働いた工女の墓があります。境内の大イチョウは富岡市の天然記念物で、推定樹齢は約400年とされています。墓のまわりでは、静かに過ごしましょう。この後は、歩いて約9分、群馬県立世界遺産センター「セカイト」へ向かいます。",
  [SPOT4_ID]:
    "群馬県立世界遺産センター「セカイト」から歩いて約2分、上州富岡駅のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、駐車場までの歩き約6分と、車で約18分を合わせて、あわせて約24分で、富岡市立岡部温故館へ向かいます。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; legId: string | null; legMin: number | null }[] = [
  { spotId: SPOT3_ID, orderNo: 2, visitTime: timeUtc(10, 55), stay: 20, oldOrderNo: 3, oldVisitTime: [11, 37], legId: LEG3_ID, legMin: 10 },
  { spotId: SPOT2_ID, orderNo: 3, visitTime: timeUtc(11, 24), stay: 30, oldOrderNo: 2, oldVisitTime: [10, 58], legId: LEG2_ID, legMin: 9 },
  { spotId: SPOT4_ID, orderNo: 4, visitTime: timeUtc(11, 56), stay: 45, oldOrderNo: 4, oldVisitTime: [12, 7], legId: LEG4_ID, legMin: 2 },
  { spotId: SPOT5_ID, orderNo: 5, visitTime: timeUtc(13, 5), stay: 25, oldOrderNo: 5, oldVisitTime: [13, 16], legId: null, legMin: null },
  { spotId: SPOT6_ID, orderNo: 6, visitTime: timeUtc(13, 42), stay: 45, oldOrderNo: 6, oldVisitTime: [13, 53], legId: null, legMin: null },
  { spotId: SPOT7_ID, orderNo: 7, visitTime: timeUtc(14, 47), stay: 40, oldOrderNo: 7, oldVisitTime: [14, 58], legId: null, legMin: null },
  { spotId: SPOT8_ID, orderNo: 8, visitTime: timeUtc(15, 38), stay: 25, oldOrderNo: 8, oldVisitTime: [15, 49], legId: null, legMin: null },
  { spotId: SPOT9_ID, orderNo: 9, visitTime: timeUtc(16, 25), stay: 20, oldOrderNo: 9, oldVisitTime: [16, 36], legId: null, legMin: null },
];

async function main() {
  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT1_ID, ...PLAN.map((p) => p.spotId)] } } });
  if (spots.length !== 9) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

  const spot1 = byId.get(SPOT1_ID)!;
  if (spot1.memo !== OLD_MEMO[SPOT1_ID]) throw new Error("想定と違います(memo, 富岡製糸場)");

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
  console.log(`  1. ${spot1.name}: orderNo変更なし、memoの結びのみ直す`);
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.stay}分(変更なし)`,
    );
    console.log(p.legId ? `     区間: walk ${p.legMin}分` : `     区間: 変更なし`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: SPOT1_ID }, data: { memo: NEW_MEMO[SPOT1_ID] } });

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
          title: "富岡・甘楽 富岡製糸場・一之宮貫前神社・楽山園",
          note: "企画運営指示(2026-11-29、行って戻る並びの直し)により、1日目1(製糸場)-2(セカイト)-3(龍光寺)の並びを1-3-2に変更した(製糸場と龍光寺が近い(702m)のに、間に遠いセカイト(片道約580〜670m)をはさんで行って戻る並びだったため)。昼食(4)がセカイトのすぐそば(100m)にあるため、新たな行って戻りは生まれない。1→3(新規)は歩10分、3→2(新規)は歩9分、2→4(新規)は歩2分。時刻は1製糸場9:30(変更なし)→3龍光寺10:55→2セカイト11:24→4昼食11:56→5岡部温故館13:05→6貫前神社13:42→7楽山園14:47→8資料館15:38→9こんにゃくパーク16:25、滞在20分→16:45発。最後の出発は15:00〜17:00の枠内。滞在はすべて変更なし。説明文はこの並びを具体的に述べていないため変更なし。1(製糸場)の結び、3・2・4の書き出しと結びのつながりを新しい並びに合わせて直した(新しい事実は加えていない)。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
