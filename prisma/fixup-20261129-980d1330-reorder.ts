/**
 * 公開中「980d1330 佐賀県立博物館と旧古賀銀行、アートと明治レトロ建築を巡る1泊2日」
 * 2日目の「行って戻る」並びの直し(企画運営2026-11-29指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 今の並び: 6与賀神社(A)→7神野公園(B)→8佐賀県庁展望ホール(C)。AとC(与賀神社・展望ホール)
 * は近く(779m)、間に遠い神野公園(B、片道1.6〜2km)をはさんで行って戻る形になっていた。
 * 新しい並び: 6→8(C)→7(B)(AとCを隣にし、Bを最後に回す。行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-routeで測り直した(法務・内容確認1 2026-11-29指摘。手段は距離と決まり
 * (歩き25分まで)で決め、公式の時刻表で確かめていないバスへの推測は使わない):
 *   6→8(与賀神社→展望ホール・新規): 歩779m/10.4分→ceil11分(歩き25分以内のため歩きを採用)
 *   8→7(展望ホール→神野公園・新規): 歩3245.4m/43.3分で25分を超えるため歩きは使えない
 *     (内容確認1指摘。私が当初書いた「1603m/21.4分」は、同時に作業していた別のしおり
 *     20af30e7の区間の値を取り違えたもので誤り)。佐賀市営バスの公式の時刻表で、
 *     県庁〜神野公園の直通の便・乗り換えを確かめようとしたが、確かな時刻表に届かな
 *     かったため、車3955m/6.2分→ceil7+5=12分のタクシーにした
 * どちらの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(spotIdの付け替えは
 * 不要。orderNoだけ7↔8を入れ替える)。
 *
 * バス時刻表の確認(内容確認1指摘): 佐賀市交通局の公式の路線・時刻表の頁には届けず
 * (乗換案内サイトの停留所一覧は見つかったが、展望ホール〜神野公園を直通・乗り換えとも
 * 15時ごろに乗れる確かな時刻表は確認できなかった)、タクシーにした。
 *
 * 開館時間の出典(法務・内容確認1 2026-11-29指摘。公式の頁を確認。確かな時間は見つからな
 * かった):
 *   神野公園こども遊園地: 佐賀市の公式頁(利用案内 https://www.city.saga.lg.jp/
 *     sangyo-machizukuri/toshi-kotsu/5/1/1/index.html、神野公園再整備
 *     https://www.city.saga.lg.jp/sangyo-machizukuri/toshi-kotsu/5/2/index.html
 *     および https://www.city.saga.lg.jp/sangyo-machizukuri/toshi-kotsu/5/2/1345.html)
 *     には営業時間・休園日の記載なし。緑化推進課公園係(0952-40-7162)への確認が必要
 *   展望ホール(SAGA360): 佐賀県の公式頁(施設紹介 https://www.pref.saga.lg.jp/
 *     kiji00336456/index.html、施設案内一覧 https://www.pref.saga.lg.jp/list02345.html)
 *     にも開館・閉館時間の記載なし。県庁代表(0952-24-2111)への確認が必要
 *   公式での確認はできなかったが、もとの並びでもこの2つの施設は同じ時間帯(14時台〜16時台)
 *   に訪れる計画だったため、並びを直したことで新たに生じる開館時間の不確かさではない
 *
 * 時刻: 6与賀神社12:51(変更なし)→8展望ホール14:25→7神野公園15:12、滞在70分→16:22発。
 * 最後の出発は15:00〜17:00の枠内。
 * 滞在はすべて今の長さのまま。説明文(description)はこの2日目の並びを具体的に述べて
 * いないため変更していない。8(展望ホール)の旅の締めくくりの文は7(神野公園)に移し、
 * 7の旧い締めくくり・つながりの文は8への案内に替えた(新しい事実は加えていない)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "980d1330-f50d-4601-a865-f0b803f3c60c";

const SPOT6_ID = "772086c6-1ea0-4535-80a9-7cfcda4bc0e8"; // 与賀神社(orderNo・時刻は変わらない。memoの結びだけ直す)
const SPOT7_ID = "4dc21293-f2da-4443-99d5-4e91c4f706a0"; // 神野公園
const SPOT8_ID = "aa2e7bf0-177c-49c7-b6a6-f9cac607d13a"; // 佐賀県庁展望ホール

const LEG7_ID = "413e4a98-318c-4dd9-81ef-66ea6eb49ecc";
const LEG8_ID = "c1c47c53-fd32-40ab-8b8f-c4dda99a21be";

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_MEMO: Record<string, string> = {
  [SPOT6_ID]:
    "龍造寺八幡宮からは歩いておよそ15分です。到着したら、この近くで昼食をとりましょう。与賀神社は、欽明天皇の時代の創始と伝えられる古社で、竜宮城の姫と伝えられる豊玉姫命(とよたまひめのみこと)をまつっています。室町時代後期に建てられた朱塗りの楼門は、佐賀地方では珍しい古建築で、石橋・鳥居とあわせて国の重要文化財に指定されています。境内にそびえる大楠は樹齢およそ1400年と伝えられ、県の天然記念物に指定されており、長い年月、この地を見守ってきた風格を感じさせます。静かに、敬意をもってお参りください。続いては、バスでおよそ15分の神野公園へ向かいましょう。",
  [SPOT7_ID]:
    "与賀神社からは、バスでおよそ15分です。神野公園は、弘化3年(1846)、10代藩主・鍋島直正公の別邸として造られた庭園で、「神野のお茶屋」とも呼ばれています。清流をひいた池や築山が配された庭園の中には、直正公の茶室として建てられ、平成5年(1993)に復元された「隔林亭(かくりんてい)」があり、静かなたたずまいを今に伝えています。園内には、鳥やうさぎなどを飼育する小動物園や、子ども向けの遊園地も併設され、家族連れでにぎわう市民の憩いの場となっています。動物にさわったり、えさをあげたりするときは、園の案内に従いましょう。およそ600本のソメイヨシノが植えられており、春には花見の名所としても親しまれています。庭園をゆっくりと歩きながら、佐賀藩主が愛した別邸の風情を味わってみましょう。続いては、バスでおよそ15分の佐賀県庁展望ホールへ向かいましょう。",
  [SPOT8_ID]:
    "神野公園からは、バスでおよそ15分です。佐賀県庁新館の最上階にある展望ホールは、360度の眺望が広がる展望スペースです。晴れた日には、佐賀平野の向こうに有明海や雲仙普賢岳まで見渡すことができ、この2日間で歩いてきた佐賀の城下町を、高いところから振り返ることができます。館内にはレストランもあり、景色を眺めながらひと息つくこともできます。ソファに腰かけて、ゆったりと景色を楽しんでみましょう。佐賀県立博物館と旧古賀銀行、アートと明治レトロ建築を巡る1泊2日も、ここで締めくくりです。帰りは、JR佐賀駅までバスか歩きで戻りましょう。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT6_ID]:
    "龍造寺八幡宮からは歩いておよそ15分です。到着したら、この近くで昼食をとりましょう。与賀神社は、欽明天皇の時代の創始と伝えられる古社で、竜宮城の姫と伝えられる豊玉姫命(とよたまひめのみこと)をまつっています。室町時代後期に建てられた朱塗りの楼門は、佐賀地方では珍しい古建築で、石橋・鳥居とあわせて国の重要文化財に指定されています。境内にそびえる大楠は樹齢およそ1400年と伝えられ、県の天然記念物に指定されており、長い年月、この地を見守ってきた風格を感じさせます。静かに、敬意をもってお参りください。続いては、歩いておよそ11分の佐賀県庁展望ホールへ向かいましょう。",
  [SPOT7_ID]:
    "佐賀県庁展望ホールからは、タクシーでおよそ12分です。神野公園は、弘化3年(1846)、10代藩主・鍋島直正公の別邸として造られた庭園で、「神野のお茶屋」とも呼ばれています。清流をひいた池や築山が配された庭園の中には、直正公の茶室として建てられ、平成5年(1993)に復元された「隔林亭(かくりんてい)」があり、静かなたたずまいを今に伝えています。園内には、鳥やうさぎなどを飼育する小動物園や、子ども向けの遊園地も併設され、家族連れでにぎわう市民の憩いの場となっています。動物にさわったり、えさをあげたりするときは、園の案内に従いましょう。およそ600本のソメイヨシノが植えられており、春には花見の名所としても親しまれています。庭園をゆっくりと歩きながら、佐賀藩主が愛した別邸の風情を味わってみましょう。佐賀県立博物館と旧古賀銀行、アートと明治レトロ建築を巡る1泊2日も、ここで締めくくりです。帰りは、JR佐賀駅までバスか歩きで戻りましょう。",
  [SPOT8_ID]:
    "与賀神社からは、歩いておよそ11分です。佐賀県庁新館の最上階にある展望ホールは、360度の眺望が広がる展望スペースです。晴れた日には、佐賀平野の向こうに有明海や雲仙普賢岳まで見渡すことができ、この2日間で歩いてきた佐賀の城下町を、高いところから振り返ることができます。館内にはレストランもあり、景色を眺めながらひと息つくこともできます。ソファに腰かけて、ゆったりと景色を楽しんでみましょう。続いては、タクシーでおよそ12分の神野公園へ向かいましょう。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; legId: string; legMode: string; legMin: number }[] = [
  { spotId: SPOT8_ID, orderNo: 7, visitTime: timeUtc(14, 25), stay: 35, oldOrderNo: 8, oldVisitTime: [15, 54], legId: LEG8_ID, legMode: "walk", legMin: 11 },
  { spotId: SPOT7_ID, orderNo: 8, visitTime: timeUtc(15, 12), stay: 70, oldOrderNo: 7, oldVisitTime: [14, 29], legId: LEG7_ID, legMode: "taxi", legMin: 12 },
];

async function main() {
  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT6_ID, ...PLAN.map((p) => p.spotId)] } } });
  if (spots.length !== 3) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

  const spot6 = byId.get(SPOT6_ID)!;
  if (spot6.memo !== OLD_MEMO[SPOT6_ID]) throw new Error("想定と違います(memo, 与賀神社)");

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
  console.log(`  6. ${spot6.name}: orderNo変更なし、memoの結びのみ直す`);
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.stay}分(変更なし)`,
    );
    console.log(`     区間: ${p.legMode} ${p.legMin}分`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: SPOT6_ID }, data: { memo: NEW_MEMO[SPOT6_ID] } });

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
          title: "佐賀県立博物館と旧古賀銀行、アートと明治レトロ建築を巡る1泊2日",
          note: "企画運営指示(2026-11-29、行って戻る並びの直し)により、2日目6(与賀神社)-7(神野公園)-8(展望ホール)の並びを6-8-7に変更した(与賀神社と展望ホールが近い(779m)のに、間に遠い神野公園(片道3.2km)をはさんで行って戻る並びだったため)。6→8(新規)は歩11分(measure-route)、8→7(新規)は歩3245m/43.3分で25分を超えるため歩けず、佐賀市営バスの公式の時刻表に展望ホール〜神野公園の確かな便が確認できなかったため、タクシー(車3955m/6.2分→ceil7+5=12分)にした(法務・内容確認1指摘で、当初書いた「1603m」は別のしおり20af30e7の値との取り違いだったため訂正)。時刻は6与賀神社12:51(変更なし)→8展望ホール14:25→7神野公園15:12、滞在70分→16:22発。最後の出発は15:00〜17:00の枠内。開館時間は佐賀市・佐賀県の公式頁(URLは本文コメント参照)では確認できず、電話確認が必要な旨を記録した。もとの並びでも同じ2施設を14〜16時台に訪れる計画だったため、並びを直したことで新たに生じる不確かさではない。滞在はすべて変更なし。説明文はこの並びを具体的に述べていないため変更なし。8の旅の締めくくりの文を7に移し、7の旧いつながりの文を8への案内に替えた(新しい事実は加えていない)。あわせて、6(与賀神社)の結び(「続いては、バスでおよそ15分の神野公園へ」)も次が8(展望ホール)に変わったことに合わせて直した(法務指摘、orderNo・時刻・滞在は変わらない)。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
