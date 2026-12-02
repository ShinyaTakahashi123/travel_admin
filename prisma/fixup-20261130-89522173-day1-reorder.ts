/**
 * 公開中「89522173 湯畑の湯けむりと雪見の露天風呂。冬の草津でゆったり湯めぐり」
 * 1日目の「行って戻る」並びの直し(企画運営2026-11-29・30指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 今の並び: 5御座之湯(A)→6草津片岡鶴太郎美術館(B)→7熱乃湯・湯もみショー(C)→8西の河原
 * 公園。AとC(御座之湯・熱乃湯)は近く(118m)、間に美術館(B、片道約460m)をはさんで
 * 行って戻る形になっていた。公開中の熱乃湯到着15:30は、このしおりのseasons=["winter"]
 * の実際の湯もみショー冬季時刻(公式: kusatsu-onsen.ne.jp/information/2048.php、
 * 午後15:00/16:00/16:30)のどれにも一致していなかったため、企画運営指示により、
 * 並びを直しつつ、熱乃湯の時刻も15:00の回に合わせて組み直した。
 *
 * 【採用した並び】A→C→B(5御座之湯→7熱乃湯→6美術館→8西の河原公園)。AとCが隣になり
 * 行って戻りがなくなり、美術館(B)がもとから隣接する8(西の河原公園の入口に立つ)の
 * 直前に来るため、Bを8の前に置いても新たな行って戻りは生まれない。
 *
 * 【1か所目(湯畑)の時刻】当初、時刻をずらす形(11:05→11:23や11:13)を検討したが、
 * 法務指摘により、JRバス関東の公式時刻表(jrbuskanto.co.jp)で長野原草津口駅→
 * 草津温泉バスターミナルの実際の便を確かめたところ、初日1か所目の枠(10:45〜11:45)に
 * 収まる実際の到着は10:54のみだった(次は11:59で枠を超える)。さらに企画運営指摘により、
 * 10:54はバスがバスターミナルに着く時刻で、湯畑まではそこから歩く分(measure-routeで
 * 378m/5.0分→ceil5分、もとのmemoの「歩いておよそ5分」と一致)が必要なため、湯畑の
 * 到着は11:05→10:59に直した(「11時ごろ」というmemoの言い方は10:59でも変わらず
 * 使えるため、文言は変更していない)。
 *
 * 【熱乃湯の時刻と滞在】10:59始まりで並べ替えると、熱乃湯の到着は14:36になり、
 * 15:00の回の24分前になる。企画運営指示(「14:30〜14:55に着くなら、ショー前の待ちは
 * 時刻の決まった物のための待ちで、決まりAの延ばしには当たらない」)に沿い、14:36は
 * その範囲に収まるため採用した。滞在は、待ち(24分)+ショー(もとの滞在20分相当)を
 * あわせ、20→44分に変更した(内容確認1指摘。もとの20分はショーの長さの見込みとして
 * そのまま使った。ショーの長さそのものは公式に記載がなかったため、もとの滞在時間を
 * ショーの長さの根拠とした)。
 *
 * 区間はすべてmeasure-routeで測り直した:
 *   5→7(御座之湯→熱乃湯・新規): 歩118m/1.6分→ceil2分
 *   7→6(熱乃湯→美術館・新規): 歩460m/6.1分→ceil7分
 *   6→8(美術館→西の河原公園・新規): 歩300m/4.0分→ceil4分
 * どの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(spotIdの付け替えは
 * 不要。orderNoは6↔7を入れ替え。1〜5・8は変わらない)。
 *
 * 時刻: 1湯畑10:59→2白旗の湯11:30→3光泉寺11:47→4草津熱帯圏12:13→5御座之湯13:39→
 *   7熱乃湯14:36(15:00の回の24分前。滞在44分で15:20発)→6美術館15:27→8西の河原公園
 *   16:09、滞在30分→16:39発。最後の出発は15:00〜17:00の枠内。
 * 5(御座之湯)の滞在以外はすべて今の長さのまま(熱乃湯のみ上記の理由で変更)。
 * 説明文(description)はこの1日目の並びを具体的に述べていないため変更していない。
 * 5(御座之湯)の結び、6(美術館)・7(熱乃湯)・8(西の河原公園)の書き出しと結びのつながりを
 * 新しい並びに合わせて直した(新しい事実は加えていない)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "89522173-3b95-4393-a808-5ed5d465d85b";

const SPOT1_ID = "9a52b5e9-9618-4060-8e8c-faff2e39cafa"; // 湯畑(memoの文言は変更なし。visitTimeのみ直す)
const SPOT2_ID = "5e1ac0c4-2732-4667-9ade-a154841a1159"; // 白旗の湯
const SPOT3_ID = "a5520d47-d128-4803-a939-a1a1e7f94bb7"; // 光泉寺
const SPOT4_ID = "28911749-1036-4360-89a4-4851331fb8e7"; // 草津熱帯圏
const SPOT5_ID = "6e559045-60ac-4619-aaf2-96568bdd2c2a"; // 御座之湯
const SPOT6_ID = "8f9f40c0-252a-449d-aeb9-bb52bbac903a"; // 草津片岡鶴太郎美術館
const SPOT7_ID = "11e4e564-9599-4f65-95d6-1e33d1ef9a38"; // 熱乃湯(湯もみショー)
const SPOT8_ID = "7cdf1cd8-2c68-4567-b40a-009cef4ea0d5"; // 西の河原公園・露天風呂

const LEG2_ID = "655350e4-a584-4c71-a111-8ede2f36f066";
const LEG3_ID = "9dc26a88-6f05-47fa-a507-69eededf1d81";
const LEG4_ID = "64572768-951a-488c-b44a-09a6c5459123";
const LEG5_ID = "928726bd-5a00-452d-96e9-662129c4cf60";
const LEG6_ID = "b88687c5-5a21-4868-aa48-6b15e606c70b"; // もと5→6(A→B)
const LEG7_ID = "97e013bc-96ec-44d7-981d-1528975225c6"; // もと6→7(B→C)
const LEG8_ID = "93467505-16df-4181-b9a2-74ebc5ac6fdb"; // もと7→8(C→8)

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_MEMO: Record<string, string> = {
  [SPOT5_ID]:
    "草津熱帯圏からは歩いておよそ11分です。御座之湯は、湯畑のすぐそばに、江戸・明治時代の共同湯を再現してつくられた日帰り温泉施設です。館内には「木之湯」と「石之湯」という趣の異なる2つの浴室があり、男女入れ替え制で、湯畑源泉と万代源泉という異なる源泉の湯を楽しむことができます。2階には、湯畑を見渡せるおよそ45畳の広間もあり、浴衣を借りて温泉街をそぞろ歩くこともできます。浴場ではほかの入浴客を撮らず、施設の決まりに従いましょう。草津の湯は熱めなので、長湯を避けて、こまめに水分をとりましょう。草津の歴史ある湯屋のたたずまいを、じっくり味わってみましょう。続いては、歩いておよそ6分の草津片岡鶴太郎美術館へ向かいましょう。",
  [SPOT6_ID]:
    "御座之湯からは歩いておよそ6分です。草津片岡鶴太郎美術館は、西の河原公園の入口に立つ美術館です。俳優・画家として活躍する片岡鶴太郎の、墨彩画や油絵、陶器などおよそ550点の作品の中から、季節にあわせて120点ほどを展示しています。平成10年(1998)に開館しました。多彩な表現で描かれた作品の数々を眺めてみましょう。続いては、歩いておよそ6分の熱乃湯へ向かいましょう。",
  [SPOT7_ID]:
    "片岡鶴太郎美術館からは歩いておよそ6分です。草津温泉のシンボル・湯畑のほど近くに立つ熱乃湯では、草津温泉名物「湯もみと踊りショー」が1日に何度か上演されています。この旅では、午後の回に合わせて入ります。ショーの時刻は、公式の案内で確かめましょう。草津の源泉は50度近い高温のため、江戸時代、長さおよそ180センチの板で湯をかき混ぜて冷ます「湯もみ」の技法が生み出されました。「チョイナ、チョイナ」のかけ声で知られる草津節などの湯もみ唄にあわせて実演されるこのショーは、昭和35年(1960)に始まって以来、草津温泉を代表する名物として親しまれています。建物は平成27年(2015)、大正ロマンを思わせる姿へと生まれ変わりました。息の合ったかけ声とともに湯気を巻き上げる湯もみの迫力を、間近で眺めてみましょう。続いては、歩いておよそ10分の西の河原公園・露天風呂へ向かいましょう。",
  [SPOT8_ID]:
    "熱乃湯からは歩いておよそ10分です。西の河原公園は、草津温泉街の西端にあることからこの名がついたとされ、強い酸性の湯によって草木が育たない独特の景観から、かつては「賽の河原」とも呼ばれ、恐れられていたのだそうです。園内には男女合わせておよそ500平方メートルという、日本でも有数の広さを誇る露天風呂があり、雪の積もる冬は、真っ白な雪景色の中で湯に浸かる「雪見の露天風呂」が楽しめる特別な季節でもあります。浴場ではほかの入浴客を撮らず、施設の決まりに従いましょう。草津の湯は熱めなので、長湯を避けて、こまめに水分をとりましょう。周囲の温泉が川となって流れ、湯気の立ちのぼる幻想的な光景の中、この時期ならではの湯浴みをゆっくり楽しみましょう。今夜はこの近くの宿に泊まりましょう。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT5_ID]:
    "草津熱帯圏からは歩いておよそ11分です。御座之湯は、湯畑のすぐそばに、江戸・明治時代の共同湯を再現してつくられた日帰り温泉施設です。館内には「木之湯」と「石之湯」という趣の異なる2つの浴室があり、男女入れ替え制で、湯畑源泉と万代源泉という異なる源泉の湯を楽しむことができます。2階には、湯畑を見渡せるおよそ45畳の広間もあり、浴衣を借りて温泉街をそぞろ歩くこともできます。浴場ではほかの入浴客を撮らず、施設の決まりに従いましょう。草津の湯は熱めなので、長湯を避けて、こまめに水分をとりましょう。草津の歴史ある湯屋のたたずまいを、じっくり味わってみましょう。続いては、歩いておよそ2分の熱乃湯へ向かいましょう。",
  [SPOT6_ID]:
    "熱乃湯からは歩いておよそ7分です。草津片岡鶴太郎美術館は、西の河原公園の入口に立つ美術館です。俳優・画家として活躍する片岡鶴太郎の、墨彩画や油絵、陶器などおよそ550点の作品の中から、季節にあわせて120点ほどを展示しています。平成10年(1998)に開館しました。多彩な表現で描かれた作品の数々を眺めてみましょう。続いては、歩いておよそ4分の西の河原公園・露天風呂へ向かいましょう。",
  [SPOT7_ID]:
    "御座之湯からは歩いておよそ2分です。草津温泉のシンボル・湯畑のほど近くに立つ熱乃湯では、草津温泉名物「湯もみと踊りショー」が1日に何度か上演されています。この旅では、午後の回に合わせて入ります。ショーの時刻は、公式の案内で確かめましょう。ショーが始まるまで少し時間があるので、湯畑のまわりを眺めながら待ちましょう。草津の源泉は50度近い高温のため、江戸時代、長さおよそ180センチの板で湯をかき混ぜて冷ます「湯もみ」の技法が生み出されました。「チョイナ、チョイナ」のかけ声で知られる草津節などの湯もみ唄にあわせて実演されるこのショーは、昭和35年(1960)に始まって以来、草津温泉を代表する名物として親しまれています。建物は平成27年(2015)、大正ロマンを思わせる姿へと生まれ変わりました。息の合ったかけ声とともに湯気を巻き上げる湯もみの迫力を、間近で眺めてみましょう。続いては、歩いておよそ7分の草津片岡鶴太郎美術館へ向かいましょう。",
  [SPOT8_ID]:
    "片岡鶴太郎美術館からは歩いておよそ4分です。西の河原公園は、草津温泉街の西端にあることからこの名がついたとされ、強い酸性の湯によって草木が育たない独特の景観から、かつては「賽の河原」とも呼ばれ、恐れられていたのだそうです。園内には男女合わせておよそ500平方メートルという、日本でも有数の広さを誇る露天風呂があり、雪の積もる冬は、真っ白な雪景色の中で湯に浸かる「雪見の露天風呂」が楽しめる特別な季節でもあります。浴場ではほかの入浴客を撮らず、施設の決まりに従いましょう。草津の湯は熱めなので、長湯を避けて、こまめに水分をとりましょう。周囲の温泉が川となって流れ、湯気の立ちのぼる幻想的な光景の中、この時期ならではの湯浴みをゆっくり楽しみましょう。今夜はこの近くの宿に泊まりましょう。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; oldStay: number; legId: string; legMin: number }[] = [
  { spotId: SPOT2_ID, orderNo: 2, visitTime: timeUtc(11, 30), stay: 15, oldOrderNo: 2, oldVisitTime: [11, 36], oldStay: 15, legId: LEG2_ID, legMin: 1 },
  { spotId: SPOT3_ID, orderNo: 3, visitTime: timeUtc(11, 47), stay: 15, oldOrderNo: 3, oldVisitTime: [11, 53], oldStay: 15, legId: LEG3_ID, legMin: 2 },
  { spotId: SPOT4_ID, orderNo: 4, visitTime: timeUtc(12, 13), stay: 75, oldOrderNo: 4, oldVisitTime: [12, 19], oldStay: 75, legId: LEG4_ID, legMin: 11 },
  { spotId: SPOT5_ID, orderNo: 5, visitTime: timeUtc(13, 39), stay: 55, oldOrderNo: 5, oldVisitTime: [13, 45], oldStay: 55, legId: LEG5_ID, legMin: 11 },
  { spotId: SPOT7_ID, orderNo: 6, visitTime: timeUtc(14, 36), stay: 44, oldOrderNo: 7, oldVisitTime: [15, 30], oldStay: 20, legId: LEG7_ID, legMin: 2 },
  { spotId: SPOT6_ID, orderNo: 7, visitTime: timeUtc(15, 27), stay: 38, oldOrderNo: 6, oldVisitTime: [14, 46], oldStay: 38, legId: LEG6_ID, legMin: 7 },
  { spotId: SPOT8_ID, orderNo: 8, visitTime: timeUtc(16, 9), stay: 30, oldOrderNo: 8, oldVisitTime: [16, 0], oldStay: 30, legId: LEG8_ID, legMin: 4 },
];

async function main() {
  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT1_ID, ...PLAN.map((p) => p.spotId)] } } });
  if (spots.length !== 8) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

  const spot1 = byId.get(SPOT1_ID)!;
  if (spot1.orderNo !== 1) throw new Error(`想定と違います(orderNo, 湯畑): ${spot1.orderNo}`);
  if (spot1.stayDurationMin !== 30) throw new Error(`想定と違います(stay, 湯畑): ${spot1.stayDurationMin}`);
  if (spot1.visitTime?.getUTCHours() !== 11 || spot1.visitTime?.getUTCMinutes() !== 5) throw new Error("想定と違います(visitTime, 湯畑)");

  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    if (!s) throw new Error(`想定と違います(見つからず): ${p.spotId}`);
    if (s.orderNo !== p.oldOrderNo) throw new Error(`想定と違います(orderNo, ${s.name}): ${s.orderNo}`);
    if (s.stayDurationMin !== p.oldStay) throw new Error(`想定と違います(stay, ${s.name}): ${s.stayDurationMin}`);
    const [oh, om] = p.oldVisitTime;
    if (s.visitTime?.getUTCHours() !== oh || s.visitTime?.getUTCMinutes() !== om) throw new Error(`想定と違います(visitTime, ${s.name})`);
    if (p.spotId in OLD_MEMO && s.memo !== OLD_MEMO[p.spotId]) throw new Error(`想定と違います(memo, ${s.name})`);
  }

  console.log("[確認]");
  console.log(`  1. ${spot1.name}: orderNo変更なし、到着 11:05→10:59(memoの文言は変更なし)`);
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.oldStay}分→${p.stay}分`,
    );
    console.log(`     区間: walk ${p.legMin}分`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: SPOT1_ID }, data: { visitTime: timeUtc(10, 59) } });

    for (const p of PLAN) {
      await tx.spot.update({ where: { id: p.spotId }, data: { orderNo: p.orderNo + 100 } });
    }
    for (const p of PLAN) {
      await tx.spot.update({
        where: { id: p.spotId },
        data: {
          orderNo: p.orderNo,
          visitTime: p.visitTime,
          stayDurationMin: p.stay,
          memo: NEW_MEMO[p.spotId],
        },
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
          title: "湯畑の湯けむりと雪見の露天風呂。冬の草津でゆったり湯めぐり",
          note: "企画運営指示(2026-11-30、行って戻る並びの直し+冬季ショー時刻への合わせ)により、1日目5(御座之湯)-6(美術館)-7(熱乃湯)の並びを5-7-6に変更した(御座之湯と熱乃湯が近い(118m)のに、間に美術館(片道約460m)をはさんで行って戻る並びだったため)。1か所目(湯畑)は、JRバス関東の公式時刻表で実際に初日1か所目の枠(10:45〜11:45)に収まる便(バスターミナル10:54着)に、ターミナルから湯畑までの歩き5分(measure-route、もとのmemoの「歩いておよそ5分」と一致)を足し、11:05→10:59に直した(法務指摘)。並べ替えた結果、熱乃湯の到着は14:36(15:00の回の24分前)になり、企画運営指示の範囲(14:30〜14:55)に収まる。熱乃湯の滞在は、ショー前の待ち(24分、時刻の決まった物のための待ちで決まりAの延ばしに当たらない)とショー(もとの滞在20分相当)をあわせ、20→44分に変更し、待ちがあることをmemoにも書いた(法務指摘、「ショーが始まるまで少し時間があるので、湯畑のまわりを眺めながら待ちましょう。」)。5→7(新規)は歩2分、7→6(新規)は歩7分、6→8(新規)は歩4分。時刻は1湯畑10:59→2白旗の湯11:30→3光泉寺11:47→4草津熱帯圏12:13→5御座之湯13:39→7熱乃湯14:36(滞在44分で15:20発)→6美術館15:27→8西の河原公園16:09、滞在30分→16:39発。最後の出発は15:00〜17:00の枠内。熱乃湯以外の滞在はすべて変更なし。説明文はこの並びを具体的に述べていないため変更なし。5(御座之湯)の結び、6・7・8の書き出しと結びのつながりを新しい並びに合わせて直した(新しい事実は加えていない)。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
