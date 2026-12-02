/**
 * 公開中「50822458 宇和島市営闘牛場、勇壮な「牛の突きあい」の伝統文化に触れるプラン」の
 * 「行って戻る」並びの直し(企画運営2026-11-29指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 今の並び: 1闘牛場→2和霊神社(A)→3段畑(B)→4宇和島駅前・昼食(C)→5南楽園→6岩松。
 * AとC(和霊神社・宇和島駅前)は近く(899m)、間に遠い段畑(B、片道23〜24分)をはさんで
 * 行って戻る形になっていた。新しい並び: 1→2(A)→4(C)→3(B)→5→6(AとCを隣にし、Bを
 * あとに回す。行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-routeで測り直した(car、ceil+5分。このしおりは測定の道具が
 * できる前のもので、古い値(5/40/40/30/10分)は測り直しの値(10/8/28/28/10分)と
 * 大きく違うが、企画運営・法務の既定の方針(古い値がいつのものでも、測り直した値を
 * 新しい基準として使う。a99d53ff他で確認済み)に沿って、変わらない区間(1→2・5→6)も
 * 含めてすべて測り直した値に更新した):
 *   1→2(闘牛場→和霊神社): 2625m/4.5分→ceil5+5=10分(変更前は5分)
 *   2→4(和霊神社→宇和島駅前・新規): 899m/生の秒数121.5秒=2.025分→ceil3+5=8分
 *     (法務2026-11-29指摘。表示は「2.0分」だが、キャッシュの生の秒数で確かめ、
 *     2分を超えるためceil3とした)
 *   4→3(宇和島駅前→段畑・新規): 22475m/22.9分→ceil23+5=28分
 *   3→5(段畑→南楽園・新規): 21197m/22.4分→ceil23+5=28分
 *   5→6(南楽園→岩松): 3391m/4.1分→ceil5+5=10分(変更前と同じ10分)
 * どの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(先頭スポットの
 * 入れ替えがないため、spotIdの付け替えは不要。orderNoだけ3↔4を入れ替える)。
 *
 * 内容確認1 2026-11-29指摘により、DBのleg行ではない2つの文も「全部測り直す」の決まりで
 * あわせて直した(どちらも入口・帰りの分で、スポットのorderNo・visitTime・stayは変わらない):
 *   1(闘牛場)の書き出し「レンタカーを借りて、車で約5分」: 駅前→闘牛場1798.8m/170.5秒=
 *     2.84分→ceil3+5=8分なので「約8分」に直した
 *   6(岩松)の結び「帰りは、宇和島駅まで車で約30分」: 岩松→駅前13490.3m/656.4秒=
 *     10.94分→ceil11+5=16分なので「約16分」に直した
 *
 * 時刻: 1闘牛場9:30(変更なし)→2和霊神社10:10→4宇和島駅前・昼食10:48→3段畑12:06→
 *   5南楽園13:34→6岩松15:09、滞在40分→15:49発。最後の出発は15:00〜17:00の枠内。
 * 昼食の時刻はもう枠がない(2026-11-29ルール変更)ため、並びの自然な結果として受け入れた。
 * 滞在はすべて今の長さのまま。説明文(description)は、昼食が段畑より前になったため、
 * 「宇和島で昼食をとり」の位置を段畑の前に移した(新しい事実は加えていない)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "50822458-9f50-4ab3-809d-f846108c75f8";

const SPOT1_ID = "a605ec6a-d26b-4ffd-b735-ef97ee0510e0"; // 宇和島市営闘牛場(orderNo・時刻は変わらない。memoの入口の分だけ直す)
const SPOT2_ID = "3bfa9f71-d1e0-43a1-aa46-7bb2116b6556"; // 和霊神社
const SPOT3_ID = "a2866278-8f88-4de1-bc28-e23aa728c420"; // 遊子水荷浦の段畑
const SPOT4_ID = "b13eea4e-68a5-4de3-8756-cc9bc89013e5"; // 宇和島駅前(昼食)
const SPOT5_ID = "b821bf19-2cf5-4577-9d2c-9ef5ac203eb9"; // 南楽園
const SPOT6_ID = "df12d144-dda2-4be6-9c87-577d1027f134"; // 岩松の町並み

const LEG2_ID = "c75d1948-3825-48c8-8d24-25b937082f72";
const LEG3_ID = "212be80d-da78-42c8-8198-cd390953a92b";
const LEG4_ID = "71fa8572-4aa6-4cc8-8e95-bcd1f054ac02";
const LEG5_ID = "11878360-91a1-4b4b-877d-773de66c81db";

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_DESCRIPTION =
  "宇和島の民俗文化・闘牛のドーム型の闘牛場と、空襲の跡が残る神幸橋の和霊神社から、海へ向かって「耕して天に至る」遊子水荷浦の段畑へ。宇和島で昼食をとり、四国最大級とされる日本庭園・南楽園と、小説の舞台になった岩松の町並みをめぐる、車でたどる宇和島の日帰りプランです。";
const NEW_DESCRIPTION =
  "宇和島の民俗文化・闘牛のドーム型の闘牛場と、空襲の跡が残る神幸橋の和霊神社をめぐり、宇和島で昼食をとったら、海へ向かって「耕して天に至る」遊子水荷浦の段畑へ。四国最大級とされる日本庭園・南楽園と、小説の舞台になった岩松の町並みをめぐる、車でたどる宇和島の日帰りプランです。";

const OLD_MEMO: Record<string, string> = {
  [SPOT1_ID]: "この旅は車でめぐります。JR宇和島駅前でレンタカーを借りて、車で約5分。牛と牛が角を突き合わせる闘牛は、宇和島地方ならではの民俗文化とされ、ここは全国でも珍しいドーム型の闘牛場です。中の土俵は直径20mあります。闘牛の大会は年に4回で、大会のない日に中を見学できる時間は限られているので、公式の案内で確かめましょう。",
  [SPOT2_ID]: "闘牛場から車で約5分。宇和島藩の初代藩主・伊達秀宗のもとで、産業を広げ、人々の暮らしを安定させることに力を尽くした山家清兵衛をまつる神社です。神社と和霊公園の間を流れる須賀川には、太鼓橋の「神幸橋」がかかっています。この橋は宇和島空襲のときに崩れずに残り、今も焼夷弾の跡が見られます。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。",
  [SPOT3_ID]: "和霊神社から車で約40分、宇和海へ突き出した半島の先へ。急な斜面に石垣を積み上げた段々の畑で、平成19年（2007年）に国の重要文化的景観に選ばれました。いちばん高いところは海から約60m、平均の傾きは約40度で、50段あまりの畑が重なり、石垣の高さは平均1m以上あります。江戸時代の後期はムギやサツマイモ、その後クワや柑橘を経て、今はおもにジャガイモがつくられています。イワシ漁や真珠、ハマチの養殖と支え合いながら続いてきた暮らしの景色です。畑は今も耕されているので、畑の中には入らず、決められた道から眺めましょう。",
  [SPOT4_ID]: "段畑から車で約40分、宇和島の町へ戻ります。駅のまわりで昼食にしましょう。",
  [SPOT5_ID]: "宇和島駅から車で約30分、南の津島町へ。四国最大級とされる日本庭園で、平成元年（1989年）に「日本の都市公園100選」に選ばれました。池のまわりを歩いてめぐる池泉回遊式の庭で、山・里・町・海の4つの景色が表されています。三万株の花菖蒲をはじめ、梅や桜、つつじなど、季節ごとの花が植えられています。開園の時間は公式の案内で確かめましょう。",
  [SPOT6_ID]: "南楽園から車で約10分。岩松川に沿って、明治から昭和のはじめの建物が残る町並みで、令和5年（2023年）に国の重要伝統的建造物群保存地区に選ばれました。獅子文六の小説『てんやわんや』の舞台となった町です。大正時代の本堂がある臨江寺や、古い酒造場の建物などを眺めながら歩きましょう。今も人が暮らしている町なので、静かに歩きましょう。帰りは、宇和島駅まで車で約30分、レンタカーを返しましょう。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT1_ID]: "この旅は車でめぐります。JR宇和島駅前でレンタカーを借りて、車で約8分。牛と牛が角を突き合わせる闘牛は、宇和島地方ならではの民俗文化とされ、ここは全国でも珍しいドーム型の闘牛場です。中の土俵は直径20mあります。闘牛の大会は年に4回で、大会のない日に中を見学できる時間は限られているので、公式の案内で確かめましょう。",
  [SPOT2_ID]: "闘牛場から車で約10分。宇和島藩の初代藩主・伊達秀宗のもとで、産業を広げ、人々の暮らしを安定させることに力を尽くした山家清兵衛をまつる神社です。神社と和霊公園の間を流れる須賀川には、太鼓橋の「神幸橋」がかかっています。この橋は宇和島空襲のときに崩れずに残り、今も焼夷弾の跡が見られます。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。",
  [SPOT3_ID]: "宇和島駅前から車で約28分、宇和海へ突き出した半島の先へ。急な斜面に石垣を積み上げた段々の畑で、平成19年（2007年）に国の重要文化的景観に選ばれました。いちばん高いところは海から約60m、平均の傾きは約40度で、50段あまりの畑が重なり、石垣の高さは平均1m以上あります。江戸時代の後期はムギやサツマイモ、その後クワや柑橘を経て、今はおもにジャガイモがつくられています。イワシ漁や真珠、ハマチの養殖と支え合いながら続いてきた暮らしの景色です。畑は今も耕されているので、畑の中には入らず、決められた道から眺めましょう。",
  [SPOT4_ID]: "和霊神社から車で約8分、駅のまわりで昼食にしましょう。",
  [SPOT5_ID]: "段畑から車で約28分、南の津島町へ。四国最大級とされる日本庭園で、平成元年（1989年）に「日本の都市公園100選」に選ばれました。池のまわりを歩いてめぐる池泉回遊式の庭で、山・里・町・海の4つの景色が表されています。三万株の花菖蒲をはじめ、梅や桜、つつじなど、季節ごとの花が植えられています。開園の時間は公式の案内で確かめましょう。",
  [SPOT6_ID]: "南楽園から車で約10分。岩松川に沿って、明治から昭和のはじめの建物が残る町並みで、令和5年（2023年）に国の重要伝統的建造物群保存地区に選ばれました。獅子文六の小説『てんやわんや』の舞台となった町です。大正時代の本堂がある臨江寺や、古い酒造場の建物などを眺めながら歩きましょう。今も人が暮らしている町なので、静かに歩きましょう。帰りは、宇和島駅まで車で約16分、レンタカーを返しましょう。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; legId: string | null; legMin: number | null }[] = [
  { spotId: SPOT2_ID, orderNo: 2, visitTime: timeUtc(10, 10), stay: 30, oldOrderNo: 2, oldVisitTime: [10, 5], legId: LEG2_ID, legMin: 10 },
  { spotId: SPOT4_ID, orderNo: 3, visitTime: timeUtc(10, 48), stay: 50, oldOrderNo: 4, oldVisitTime: [12, 55], legId: LEG4_ID, legMin: 8 },
  { spotId: SPOT3_ID, orderNo: 4, visitTime: timeUtc(12, 6), stay: 60, oldOrderNo: 3, oldVisitTime: [11, 15], legId: LEG3_ID, legMin: 28 },
  { spotId: SPOT5_ID, orderNo: 5, visitTime: timeUtc(13, 34), stay: 85, oldOrderNo: 5, oldVisitTime: [14, 15], legId: LEG5_ID, legMin: 28 },
  { spotId: SPOT6_ID, orderNo: 6, visitTime: timeUtc(15, 9), stay: 40, oldOrderNo: 6, oldVisitTime: [15, 50], legId: null, legMin: null }, // leg変更なし。到着時刻とmemoの結び(帰りの分)が変わる
];

async function main() {
  const itinerary = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID } });
  if (!itinerary) throw new Error("しおりが見つかりません");
  if (itinerary.description !== OLD_DESCRIPTION) throw new Error("想定と違います(description)");

  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT1_ID, ...PLAN.map((p) => p.spotId)] } } });
  if (spots.length !== 6) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

  const spot1 = byId.get(SPOT1_ID)!;
  if (spot1.memo !== OLD_MEMO[SPOT1_ID]) throw new Error("想定と違います(memo, 宇和島市営闘牛場)");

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
  console.log(`  1. ${spot1.name}: orderNo変更なし、memoの入口の分のみ「約5分」→「約8分」`);
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.stay}分(変更なし)`,
    );
    console.log(p.legId ? `     区間: car ${p.legMin}分` : `     区間: 変更なし`);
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

    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESCRIPTION } });

    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: "宇和島市営闘牛場、勇壮な「牛の突きあい」の伝統文化に触れるプラン",
          note: "企画運営指示(2026-11-29、行って戻る並びの直し)により、2(和霊神社)-3(段畑)-4(宇和島駅前・昼食)の並びを2-4-3に変更した(和霊神社と宇和島駅前が近い(899m)のに、間に遠い段畑(片道23〜24分)をはさんで行って戻る並びだったため)。区間はすべてmeasure-routeで測り直した(car、ceil+5分)。1→2は5分→10分、2→4(新規)は8分(生の秒数121.5秒=2.025分からceil3+5=8分、内容確認1指摘)、4→3(新規)は28分、3→5(新規)は28分、5→6は10分(変更なし)。古い値(5/40/40/30/10分)はこの測定の道具ができる前のものだったため、変わらない区間(1→2・5→6)も含めてすべて測り直した値に更新した(a99d53ff等で確認済みの方針)。あわせて、DBのleg行ではない1(闘牛場)の入口の分「約5分」(駅前→闘牛場170.5秒→8分)と6(岩松)の帰りの分「約30分」(岩松→駅前656.4秒→16分)も、同じ「全部測り直す」の決まりで直した(内容確認1指摘)。時刻は1闘牛場9:30(変更なし)→2和霊神社10:10→3宇和島駅前・昼食10:48→4段畑12:06→5南楽園13:34→6岩松15:09、滞在40分→15:49発。最後の出発は15:00〜17:00の枠内。昼食の時刻はもう枠がない(2026-11-29ルール変更)。滞在はすべて変更なし。説明文は、昼食が段畑より前になったため、位置を移した(新しい事実は加えていない)。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
