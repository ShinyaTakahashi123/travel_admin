/**
 * 公開中「54f0fa20 姫路城と書写山圓教寺。国宝の天守と西の比叡山をめぐる1泊2日」
 * 1日目の「行って戻る」並びの直し(企画運営2026-11-29指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 【最初に検討した並び(1-3-2、姫路城→動物園→好古園→文学館)は不採用】法務指摘により、
 * 好古園への到着が14:26になり、好古園内の食事処「活水軒」の食事時間(公式: 11時〜15時、
 * https://www.himeji-machishin.jp/ryokka/kokoen/kassuiken/index.html)まで34分しか
 * 余裕がなかった。企画運営の判断(「動物園の最終入園・閉園を確かめ、間に合えば(b)」)により、
 * (b)姫路城→好古園→姫路文学館→姫路市立動物園の並びに変更した。
 *
 * 【採用した並び(b)】1姫路城→2好古園(位置そのまま)→4姫路文学館(3番目に)→3姫路市立
 * 動物園(4番目・最後に)。好古園は位置を動かさないため昼食の時間(13:34着)は変わらず、
 * 活水軒の食事時間(11〜15時)に十分収まる。姫路城と動物園が近い(937m)のに、間に
 * 好古園・文学館をはさんで行って戻っていた形が、動物園を最後にしたことで解消する。
 *
 * 区間は法務指摘により、控えの生の道のりで測り直した:
 *   1→2(姫路城→好古園): 1305.8m→ceil18分(本番の17分は1分足りないため、この機会に直す)
 *   2→4(好古園→文学館・新規): 694.7m→ceil10分
 *   4→3(文学館→動物園・新規): 1426.6m→ceil20分(本番にある動物園→文学館19分は逆方向の
 *     別の値で、そのまま使えない)
 * どの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(spotIdの付け替えは
 * 不要。orderNoは3↔4を入れ替える。1→2は変わらない)。
 *
 * 時刻(法務確認済み。滞在は変えない): 1姫路城11:26(変更なし)→2好古園13:34→4文学館
 *   15:14→3動物園16:09、滞在45分→16:54発。1泊2日の初日のため最後の出発は15:00〜17:00
 *   の枠内。動物園は入園締め切り16:30(公式: city.himeji.lg.jp/dobutuen/)より前に着き、
 *   閉園17:00より前に出る。文学館(入館16:30まで)にも間に合う。
 * 説明文(description)は、好古園・動物園・文学館の順を好古園・文学館・動物園に入れ替えた
 * (言葉は変えず順だけ。新しい事実は加えていない)。1(姫路城)の結び、2(好古園)の書き出し・
 * 結び、4(文学館)の書き出し・結び、3(動物園)の書き出し・結びを新しい並びに合わせて
 * 直した。文学館の締めくくりの文は動物園に移した(新しい事実は加えていない)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "54f0fa20-3251-433c-ad53-d1ff6831d4e9";

const SPOT1_ID = "95dc6651-cf64-40b8-9d51-516c06cbf3bb"; // 姫路城(orderNo・時刻は変わらない。memoの結びだけ直す)
const SPOT2_ID = "ffda9ccc-a967-4bd7-b115-63b6f3c588d3"; // 好古園(orderNoは変わらない。時刻はleg補正でわずかに後ろ、memoは直す)
const SPOT3_ID = "0b57c505-6c4f-4475-a66b-235ff1e1c783"; // 姫路市立動物園
const SPOT4_ID = "650484f6-4f61-4465-a030-512a74d1ec2e"; // 姫路文学館

const LEG1_ID = "75c0d128-f050-4223-aaa9-1b61407911fd"; // 1→2(姫路城→好古園)
const LEG3_ID = "5aed7fd8-86b3-4bf5-8517-66f4572c2a1b"; // もと2→3(好古園→動物園)。新しくは4→3(文学館→動物園)
const LEG4_ID = "568d3c0a-0d70-4799-98fc-4b87e164a458"; // もと3→4(動物園→文学館)。新しくは2→4(好古園→文学館)

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_DESCRIPTION =
  "現存12天守の一つで、日本で最初に登録された世界文化遺産の一つでもある国宝・姫路城を中心に、隣接する大名庭園・好古園、姫路市立動物園、姫路文学館をめぐる1日目。2日目は、ロープウェーで山上へ登り、「西の比叡山」とも呼ばれる古刹・書写山圓教寺の伽藍をめぐったあと、姫路市立水族館・手柄山平和公園へ向かいます。";
const NEW_DESCRIPTION =
  "現存12天守の一つで、日本で最初に登録された世界文化遺産の一つでもある国宝・姫路城を中心に、隣接する大名庭園・好古園、姫路文学館、姫路市立動物園をめぐる1日目。2日目は、ロープウェーで山上へ登り、「西の比叡山」とも呼ばれる古刹・書写山圓教寺の伽藍をめぐったあと、姫路市立水族館・手柄山平和公園へ向かいます。";

const OLD_MEMO: Record<string, string> = {
  [SPOT1_ID]:
    "姫路駅に11時ごろ着いたら、北口を出て正面に広がる大手前通りを歩きましょう。姫路城まで一直線に続く幅50mのメインストリートで、クスノキとイチョウの並木道は、電柱をなくし、姫路城の眺めを損なわないよう整備されています。道の先に白い天守がまっすぐ見えてくる、姫路の旅の始まりにふさわしい散歩道です。駅から歩いておよそ26分で姫路城に着きます。羽柴秀吉が築いた小さな城を、関ヶ原の戦いで功を挙げた池田輝政が慶長14年(1609)、8年の歳月をかけて今の姿に大改修しました。白漆喰で塗り固めた優美な外観から「白鷺城」とも呼ばれます。大天守は地上6階・地下1階ながら5重に見えるよう工夫された、現存12天守の中でも最も高いとされる(約31.5m)天守で、大天守・小天守など8棟が国宝に指定されています。平成5年(1993)、法隆寺とともに、日本で最初にユネスコ世界文化遺産に登録された1つです。菱の門から入り、敵を惑わすための複雑な縄張りを体感しながら大天守を目指しましょう。令和8年(2026)7月から、二の櫓・水の一門・水の二門など大天守周辺で保存修理工事が行われており、見学できる範囲や夜間のライトアップに影響が出ることがあるので、お出かけ前に公式サイトで確かめましょう。この後は、歩いておよそ17分、好古園へ向かいましょう。",
  [SPOT2_ID]:
    "姫路城から歩いておよそ17分、好古園に着きます。姫路城の南西に隣接する池泉回遊式庭園。姫路市制100周年を記念し、平成4年(1992)に開園しました。江戸時代の姫路藩主の屋敷跡や武家屋敷の遺構を生かし、門や塀で仕切られた9つの趣の異なる庭が続きます。世界遺産・姫路城を借景にした景色は、時代劇やドラマのロケ地にもたびたび使われています。園内の食事どころで昼食にしましょう。この後は、歩いておよそ12分、姫路市立動物園へ向かいましょう。",
  [SPOT3_ID]:
    "好古園から歩いておよそ12分、姫路城の三の丸広場に隣接する姫路市立動物園に着きます。昭和26年(1951)に開園した歴史ある動物園で、世界遺産・姫路城の天守を間近に望みながら動物たちを観察できる、全国的にも珍しいロケーションが魅力です。キリンやライオンといった定番の動物から、ふれあい広場での小動物との触れ合いまで楽しめます。動物にさわったあとは手を洗い、係の人の案内に従いましょう。姫路文学館へ向かいましょう。",
  [SPOT4_ID]:
    "姫路市立動物園から歩いておよそ19分、姫路文学館に着きます。建築家・安藤忠雄が設計を手がけた、姫路城の白壁を望む水と緑に囲まれた施設で、姫路にゆかりのある文学者たちの資料を展示しています。北館と南館を結ぶ渡り廊下や、水面に浮かぶように見える建物の意匠も見どころです。入館できる時間は、公式の案内で確かめましょう。姫路の旅1日目の締めくくりに、静かな時間を過ごしましょう。今夜は姫路駅周辺の宿に泊まりましょう。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT1_ID]:
    "姫路駅に11時ごろ着いたら、北口を出て正面に広がる大手前通りを歩きましょう。姫路城まで一直線に続く幅50mのメインストリートで、クスノキとイチョウの並木道は、電柱をなくし、姫路城の眺めを損なわないよう整備されています。道の先に白い天守がまっすぐ見えてくる、姫路の旅の始まりにふさわしい散歩道です。駅から歩いておよそ26分で姫路城に着きます。羽柴秀吉が築いた小さな城を、関ヶ原の戦いで功を挙げた池田輝政が慶長14年(1609)、8年の歳月をかけて今の姿に大改修しました。白漆喰で塗り固めた優美な外観から「白鷺城」とも呼ばれます。大天守は地上6階・地下1階ながら5重に見えるよう工夫された、現存12天守の中でも最も高いとされる(約31.5m)天守で、大天守・小天守など8棟が国宝に指定されています。平成5年(1993)、法隆寺とともに、日本で最初にユネスコ世界文化遺産に登録された1つです。菱の門から入り、敵を惑わすための複雑な縄張りを体感しながら大天守を目指しましょう。令和8年(2026)7月から、二の櫓・水の一門・水の二門など大天守周辺で保存修理工事が行われており、見学できる範囲や夜間のライトアップに影響が出ることがあるので、お出かけ前に公式サイトで確かめましょう。この後は、歩いておよそ18分、好古園へ向かいましょう。",
  [SPOT2_ID]:
    "姫路城から歩いておよそ18分、好古園に着きます。姫路城の南西に隣接する池泉回遊式庭園。姫路市制100周年を記念し、平成4年(1992)に開園しました。江戸時代の姫路藩主の屋敷跡や武家屋敷の遺構を生かし、門や塀で仕切られた9つの趣の異なる庭が続きます。世界遺産・姫路城を借景にした景色は、時代劇やドラマのロケ地にもたびたび使われています。園内の食事どころで昼食にしましょう。この後は、歩いておよそ10分、姫路文学館へ向かいましょう。",
  [SPOT3_ID]:
    "姫路文学館から歩いておよそ20分、姫路城の三の丸広場に隣接する姫路市立動物園に着きます。昭和26年(1951)に開園した歴史ある動物園で、世界遺産・姫路城の天守を間近に望みながら動物たちを観察できる、全国的にも珍しいロケーションが魅力です。キリンやライオンといった定番の動物から、ふれあい広場での小動物との触れ合いまで楽しめます。動物にさわったあとは手を洗い、係の人の案内に従いましょう。今夜は姫路駅周辺の宿に泊まりましょう。",
  [SPOT4_ID]:
    "好古園から歩いておよそ10分、姫路文学館に着きます。建築家・安藤忠雄が設計を手がけた、姫路城の白壁を望む水と緑に囲まれた施設で、姫路にゆかりのある文学者たちの資料を展示しています。北館と南館を結ぶ渡り廊下や、水面に浮かぶように見える建物の意匠も見どころです。入館できる時間は、公式の案内で確かめましょう。この後は、歩いておよそ20分、姫路市立動物園へ向かいましょう。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; legId: string; legMin: number }[] = [
  { spotId: SPOT2_ID, orderNo: 2, visitTime: timeUtc(13, 34), stay: 90, oldOrderNo: 2, oldVisitTime: [13, 33], legId: LEG1_ID, legMin: 18 },
  { spotId: SPOT4_ID, orderNo: 3, visitTime: timeUtc(15, 14), stay: 35, oldOrderNo: 4, oldVisitTime: [16, 19], legId: LEG4_ID, legMin: 10 },
  { spotId: SPOT3_ID, orderNo: 4, visitTime: timeUtc(16, 9), stay: 45, oldOrderNo: 3, oldVisitTime: [15, 15], legId: LEG3_ID, legMin: 20 },
];

async function main() {
  const itinerary = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID } });
  if (!itinerary) throw new Error("しおりが見つかりません");
  if (itinerary.description !== OLD_DESCRIPTION) throw new Error("想定と違います(description)");

  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT1_ID, ...PLAN.map((p) => p.spotId)] } } });
  if (spots.length !== 4) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

  const spot1 = byId.get(SPOT1_ID)!;
  if (spot1.memo !== OLD_MEMO[SPOT1_ID]) throw new Error("想定と違います(memo, 姫路城)");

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
  console.log(`  1. ${spot1.name}: orderNo変更なし、memoの結びのみ直す`);
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.stay}分(変更なし)`,
    );
    console.log(`     区間: walk ${p.legMin}分`);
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
        data: { orderNo: p.orderNo, visitTime: p.visitTime, memo: NEW_MEMO[p.spotId] },
      });
      await tx.spotTransitLeg.update({ where: { id: p.legId }, data: { transitDurationMin: p.legMin } });
    }

    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESCRIPTION } });

    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: "姫路城と書写山圓教寺。国宝の天守と西の比叡山をめぐる1泊2日",
          note: "企画運営指示(2026-11-29、行って戻る並びの直し)により、1日目1(姫路城)-2(好古園)-3(動物園)-4(文学館)の並びを1-2-4-3(姫路城→好古園→文学館→動物園)に変更した(姫路城と動物園が近い(937m)のに、好古園・文学館をはさんで行って戻る形だったため)。好古園は位置を動かさず(活水軒の食事時間11〜15時に合わせるため、法務指摘)、文学館と動物園の順を入れ替えた。1→2は17→18分(法務指摘により修正)、2→4(新規)は歩10分、4→3(新規)は歩20分(本番の動物園→文学館19分は逆方向の別の値のため使わない)。時刻は1姫路城11:26(変更なし)→2好古園13:34→4文学館15:14→3動物園16:09、滞在45分→16:54発。1泊2日の初日のため最後の出発は15:00〜17:00の枠内。動物園の入園締め切り16:30・閉園17:00(公式: city.himeji.lg.jp/dobutuen/)、活水軒の食事時間11〜15時(公式: himeji-machishin.jp)のいずれにも収まる。滞在はすべて変更なし。説明文は好古園・動物園・文学館の順を好古園・文学館・動物園に入れ替えた(新しい事実は加えていない)。1(姫路城)の結び、2(好古園)・4(文学館)・3(動物園)の書き出しと結びのつながりを新しい並びに合わせて直した。文学館の締めくくりの文は動物園に移した。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
