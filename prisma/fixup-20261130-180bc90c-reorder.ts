/**
 * 公開中「180bc90c さっぽろ雪まつりと小樽雪あかりの路。冬の北海道を満喫する旅」
 * 1日目の「行って戻る」並びの直し(企画運営2026-11-29指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 今の並び: 1大通公園(A)→2二条市場(B)→3赤れんが庁舎(C)→4さっぽろテレビ塔→5すすきの
 * 会場。AとC(大通公園・赤れんが庁舎)は近く(577m)、間に遠い二条市場(B、片道約1.5km)を
 * はさんで行って戻る形になっていた。
 *
 * 【最初に検討した並び(1→3→2→4→5、B・Cの入れ替えのみ)は不採用】内容確認1の指摘により、
 * この並びは差1.29km→0.44kmに縮むが、戻り(reversalCount)は2→3回に増えてしまう。
 * かわりに1→3→4→2→5(大通公園→赤れんが庁舎→テレビ塔→二条市場→すすきの会場)に
 * すると、差0km・戻り0回の最も短い並びになる(法務も同意)。
 *
 * 区間はすべてmeasure-routeで測り直した:
 *   1→3(大通公園→赤れんが庁舎): 歩577m/7.7分→ceil8分(もとの2→3の区間と同じ値)
 *   3→4(赤れんが庁舎→テレビ塔): 歩1079m/14.4分→ceil15分
 *   4→2(テレビ塔→二条市場): 歩397m/5.3分→ceil6分
 *   2→5(二条市場→すすきの会場): 歩758m/10.1分→ceil11分
 * どの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(spotIdの付け替えは
 * 不要。orderNoは2・3・4を入れ替える。5は変わらない)。
 *
 * 昼食(2二条市場)の到着が14:09になる。市場全体の営業時間は公式サイト(nijomarket.com/
 * about)で「朝7時頃〜夜17時頃まで(店舗により異なる、年中無休)」としており、14:09は
 * この時間内。個別の店の時間までは公式に出ていないため、memoの「市場の中の食事のできる
 * 店で、昼食にしましょう」はそのままにした(新しい事実は加えていない)。
 *
 * 時刻: 1大通公園11:30(変更なし)→3赤れんが庁舎12:38→4テレビ塔13:33→2二条市場14:09→
 *   5すすきの会場15:20、滞在60分→16:20発。最後の出発は15:00〜17:00の枠内。
 * 滞在はすべて今の長さのまま。説明文(description)はこの並びを具体的に述べていないため
 * 変更していない。3(赤れんが庁舎)・4(テレビ塔)・2(二条市場)・5(すすきの会場)の
 * 書き出しと結びのつながりを新しい並びに合わせて直した(新しい事実は加えていない)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "180bc90c-02d3-4f11-a6ea-5866d0bd0da6";

const SPOT2_ID = "ef494187-23e1-4d21-a61b-0595f28e3843"; // 二条市場
const SPOT3_ID = "3168acd5-478d-4ba6-b015-e055ada10843"; // 北海道庁旧本庁舎(赤れんが庁舎)
const SPOT4_ID = "60ff97da-1124-4795-a613-6511ed331019"; // さっぽろテレビ塔
const SPOT5_ID = "c6fd7c42-46f9-4aa4-9c62-df833e14d8f8"; // すすきの会場(氷の祭典)

const LEG2_ID = "16b9a576-7251-41f1-8b5e-53040e61130b"; // もと1→2(A→B)
const LEG3_ID = "12197db1-073f-4759-8b38-61100dd08afe"; // もと2→3(B→C)
const LEG4_ID = "e96220ec-b478-46aa-a50a-466eab3f48e7"; // もと3→4(C→4)
const LEG5_ID = "48f8a347-b773-4c70-b1c7-2b28d622d3a0"; // もと4→5(4→5)

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_MEMO: Record<string, string> = {
  [SPOT2_ID]:
    "大通公園から歩いておよそ17分、二条市場に着きます。市場の中の食事のできる店で、昼食にしましょう。この市場は明治初期、石狩浜の漁師が獲れたての魚を売り歩いたのが始まりと伝えられ、後に創成川対岸の魚市場のまわりへそば屋や居酒屋、青果店が集まったことで、今のにぎわいの原型ができました。鮮魚店・水産会社が並ぶ通りにはカニやサケ、イクラといった北海道の味覚が豊富にそろい、「のれん横丁」には、食事のできる店も集まっています。寒い雪まつりシーズンには、温かい海鮮丼や汁物で体を温めましょう。満腹になったら、歩いておよそ22分、赤れんが庁舎へ向かいましょう。",
  [SPOT3_ID]:
    "二条市場で腹ごしらえをしたら、歩いておよそ22分、赤れんが庁舎の愛称で親しまれる北海道庁旧本庁舎へ向かいましょう。明治21年(1888)に建てられた、アメリカ風ネオ・バロック様式の建物で、外壁にはおよそ250万個のれんがが使われていると伝えられています。昭和44年(1969)には国の重要文化財に指定され、長い改修工事を経て、令和7年(2025)7月にリニューアルオープンしました。雪化粧した赤れんがの外観も、この季節ならではの美しさです。見学を終えたら、歩いておよそ17分、さっぽろテレビ塔へ向かいましょう。",
  [SPOT4_ID]:
    "赤れんが庁舎を見学したら、歩いておよそ17分、大通公園の東の端に立つさっぽろテレビ塔へ。この塔を設計したのは、名古屋テレビ塔や通天閣、東京タワーなども手がけた「タワー博士」内藤多仲で、昭和32年(1957年)8月24日に開業しました。当初はテレビ放送用の電波塔として建てられ、1956年末にNHK札幌、続いて1959年には札幌テレビ放送(STV)が放送を始めています。開業当時の高さは147.2mでしたが、2005年にNHKのアンテナが撤去され、現在の高さは約144mです。地上90mにある展望台からは、雪まつりで賑わう大通公園を真上から見渡せるので、雪像のライトアップと合わせて楽しみましょう。見学を終えたら、歩いておよそ13分、すすきの会場へ向かいましょう。",
  [SPOT5_ID]:
    "さっぽろテレビ塔を見学したら、歩いておよそ13分、すすきの会場へ向かいましょう。さっぽろ雪まつりの中でも「氷を楽しむ・触れる」をテーマにした会場で、南4条通から南6条通にかけて、大小60基ほどの氷像が立ち並びます。氷の中に魚を閉じ込めた氷像や、氷彫刻コンクールの作品なども見どころです。日が暮れると氷像がライトアップされ、昼間とはまた違う幻想的な表情を見せてくれます。すすきのの氷の芸術を楽しんだら、藻岩山ロープウェイで夜景を見に行くのも一案です。藻岩山は「日本新三大夜景」に選ばれたとされる札幌の夜景スポットで、標高531mの山頂から見下ろす街の灯りは、1日目の終わりにふさわしい眺めです。ロープウェイの営業時間や運行状況は公式サイトで確かめましょう。宿へは市電やバスなどで戻り、この夜は、札幌の宿に泊まりましょう。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT2_ID]:
    "さっぽろテレビ塔から歩いておよそ6分、二条市場に着きます。市場の中の食事のできる店で、昼食にしましょう。この市場は明治初期、石狩浜の漁師が獲れたての魚を売り歩いたのが始まりと伝えられ、後に創成川対岸の魚市場のまわりへそば屋や居酒屋、青果店が集まったことで、今のにぎわいの原型ができました。鮮魚店・水産会社が並ぶ通りにはカニやサケ、イクラといった北海道の味覚が豊富にそろい、「のれん横丁」には、食事のできる店も集まっています。寒い雪まつりシーズンには、温かい海鮮丼や汁物で体を温めましょう。満腹になったら、歩いておよそ11分、すすきの会場へ向かいましょう。",
  [SPOT3_ID]:
    "大通公園から、歩いておよそ8分、赤れんが庁舎の愛称で親しまれる北海道庁旧本庁舎へ向かいましょう。明治21年(1888)に建てられた、アメリカ風ネオ・バロック様式の建物で、外壁にはおよそ250万個のれんがが使われていると伝えられています。昭和44年(1969)には国の重要文化財に指定され、長い改修工事を経て、令和7年(2025)7月にリニューアルオープンしました。雪化粧した赤れんがの外観も、この季節ならではの美しさです。見学を終えたら、歩いておよそ15分、さっぽろテレビ塔へ向かいましょう。",
  [SPOT4_ID]:
    "赤れんが庁舎を見学したら、歩いておよそ15分、大通公園の東の端に立つさっぽろテレビ塔へ。この塔を設計したのは、名古屋テレビ塔や通天閣、東京タワーなども手がけた「タワー博士」内藤多仲で、昭和32年(1957年)8月24日に開業しました。当初はテレビ放送用の電波塔として建てられ、1956年末にNHK札幌、続いて1959年には札幌テレビ放送(STV)が放送を始めています。開業当時の高さは147.2mでしたが、2005年にNHKのアンテナが撤去され、現在の高さは約144mです。地上90mにある展望台からは、雪まつりで賑わう大通公園を真上から見渡せるので、雪像のライトアップと合わせて楽しみましょう。見学を終えたら、歩いておよそ6分、二条市場へ向かいましょう。",
  [SPOT5_ID]:
    "二条市場を楽しんだら、歩いておよそ11分、すすきの会場へ向かいましょう。さっぽろ雪まつりの中でも「氷を楽しむ・触れる」をテーマにした会場で、南4条通から南6条通にかけて、大小60基ほどの氷像が立ち並びます。氷の中に魚を閉じ込めた氷像や、氷彫刻コンクールの作品なども見どころです。日が暮れると氷像がライトアップされ、昼間とはまた違う幻想的な表情を見せてくれます。すすきのの氷の芸術を楽しんだら、藻岩山ロープウェイで夜景を見に行くのも一案です。藻岩山は「日本新三大夜景」に選ばれたとされる札幌の夜景スポットで、標高531mの山頂から見下ろす街の灯りは、1日目の終わりにふさわしい眺めです。ロープウェイの営業時間や運行状況は公式サイトで確かめましょう。宿へは市電やバスなどで戻り、この夜は、札幌の宿に泊まりましょう。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; legId: string; legMin: number }[] = [
  { spotId: SPOT3_ID, orderNo: 2, visitTime: timeUtc(12, 38), stay: 40, oldOrderNo: 3, oldVisitTime: [14, 9], legId: LEG3_ID, legMin: 8 },
  { spotId: SPOT4_ID, orderNo: 3, visitTime: timeUtc(13, 33), stay: 30, oldOrderNo: 4, oldVisitTime: [15, 6], legId: LEG4_ID, legMin: 15 },
  { spotId: SPOT2_ID, orderNo: 4, visitTime: timeUtc(14, 9), stay: 60, oldOrderNo: 2, oldVisitTime: [12, 47], legId: LEG2_ID, legMin: 6 },
  { spotId: SPOT5_ID, orderNo: 5, visitTime: timeUtc(15, 20), stay: 60, oldOrderNo: 5, oldVisitTime: [15, 49], legId: LEG5_ID, legMin: 11 },
];

async function main() {
  const spots = await prisma.spot.findMany({ where: { id: { in: PLAN.map((p) => p.spotId) } } });
  if (spots.length !== 4) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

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
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.stay}分(変更なし)`,
    );
    console.log(`     区間: walk ${p.legMin}分`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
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

    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: "さっぽろ雪まつりと小樽雪あかりの路。冬の北海道を満喫する旅",
          note: "企画運営指示(2026-11-29、行って戻る並びの直し)により、1日目1(大通公園)-2(二条市場)-3(赤れんが庁舎)の並びを1-3-4-2(大通公園→赤れんが庁舎→テレビ塔→二条市場)に変更した(大通公園と赤れんが庁舎が近い(577m)のに、間に遠い二条市場(片道約1.5km)をはさんで行って戻る並びだったため)。最初に検討したB・Cの単純な入れ替え(差0.44km)は内容確認1指摘により不採用(戻りが2→3回に増える)。かわりに1-3-4-2-5の並び(差0km・戻り0回、法務も同意)を採用した。1→3は歩8分(変更なし)、3→4は歩15分(新規)、4→2は歩6分(新規)、2→5は歩11分(新規)。昼食(2二条市場)到着14:09は、市場公式サイト(nijomarket.com/about)の営業時間(7時頃〜17時頃、店舗により異なる)の中。時刻は1大通公園11:30(変更なし)→3赤れんが庁舎12:38→4テレビ塔13:33→2二条市場14:09→5すすきの会場15:20、滞在60分→16:20発。最後の出発は15:00〜17:00の枠内。滞在はすべて変更なし。説明文はこの並びを具体的に述べていないため変更なし。3・4・2・5の書き出しと結びのつながりを新しい並びに合わせて直した(新しい事実は加えていない)。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
