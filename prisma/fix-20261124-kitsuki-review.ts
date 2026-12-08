/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#5 杵築(40405b21)。
 *
 * - 歩き6区間をrouting.openstreetmap.de/routed-footで測り直し、ceil(秒/60)に直す
 *   (磯矢邸→能見邸1→2分、能見邸→大原邸1→2分、きつき城下町資料館→一松邸1→2分、
 *   一松邸→杵築レトロ館10→11分、杵築レトロ館→杵築城(駐車場)7→8分)。車1区間(杵築城→
 *   奈多八幡宮)も12→13分に直す(OSRM実測441秒→ceil(441/60)+5=13)。残りの区間(杵築駅→
 *   杵築城13分、ほか7区間、閉じの奈多八幡宮→杵築駅19分)はもとから合っていた
 * - 杵築城の本文にあった「(出典: kit-suki.com)」は、利用者に見せる文には出典URLを書かない
 *   決まりのため削除(スクリプトのコメントに出典を残す)
 * - 杵築城「貞享3年(1686)の落雷で天守焼失、昭和45年(1970)の模擬天守」は、杵築市観光協会
 *   (kit-suki.com)で確認できず削除(「勝山城」の別名・2020年3月の史跡指定・模擬天守である
 *   ことは確認できたため変更なし)
 * - 藩校の門「三浦梅園の進言で創立」は、観光協会の記述(教授に三浦梅園・帆足万里ゆかりの
 *   者が起用された、であり進言ではない)と食いちがうため削除。「明治4年(1871)の廃藩置県」
 *   の具体的な年は出典が見つからず「廃藩置県」のみに
 * - 磯矢邸「明治時代に石高200石の武士の邸宅」は出典が見つからず削除。観光協会で確認できた
 *   「文化13年(1816)ごろの建物」を代わりに補う
 * - 一松邸「杵築に生まれた政治家・一松定吉」は、観光協会の記述(現豊後高田市の生まれで、
 *   一松家の養子となった)と食いちがうため直す。「国務大臣」は出典が見つからず削除
 *   (「逓信大臣」「第1次吉田内閣」は国立国会図書館・首相官邸の資料で確認できたため変更なし)
 * - 奈多八幡宮「木造の神像3体が国の重要文化財」「鳥居が春分・秋分の月の出に合わせて調整」は
 *   出典が見つからず削除(ほかの神社の重文指定と取り違えたとみられる)。「小島」は、観光に関する
 *   記事で「岩礁」と説明されていたため言い方を直す
 * - 本町通り「ここで食事処に立ち寄り、昼食をとりましょう」は、特定の店を指す出典がないため、
 *   #3津和野の殿町通り(多胡家表門)と同じ、出典なしのときの言い方(このあたりで昼食にしましょう。
 *   お店の開いている日や時間は、公式の案内で確かめましょう)に直す。点(通りの位置)は変更なし
 * - 法務の1回目の確認で、杵築城の「天守の入場は10時から」(開く時刻、決まり227行)と
 *   「9時2分ごろ着いたら」(列車の時刻に見える書き方)の2か所を直した
 *   (「天守に入れる時間は、公式の案内で確かめましょう」「9時ごろ着いたら」に変更)
 * - 内容確認1の確認で、visitTimeの書き込み値が3件(本町通り・きつき城下町資料館・
 *   杵築レトロ館)、足し算と合っていない不具合(コンソール出力の予定時刻は合っていたが、
 *   実際に書き込む値が古いままだった)を見つけてもらい、12:30・13:13・14:31に直した
 * - 内容確認1・法務の確認を経て反映予定
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-kitsuki-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-kitsuki-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "40405b21-488b-47e3-bd3c-2398d67e4a23";
const DAY_ID = "3dcca5bc-df78-4226-93d7-bd1f2d182b54";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  "6f0b38a7-2361-4ff0-a7e0-1da5363ad21b": { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 45 }, // 杵築城
  "a537717e-0205-428f-8522-553414d667f1": { orderNo: 2, visitTime: dt(10, 26), stayDurationMin: 10 }, // 藩校の門
  "64c903cd-f8ff-4312-9c61-2b749671ffd5": { orderNo: 3, visitTime: dt(10, 37), stayDurationMin: 25 }, // 磯矢邸
  "cf05ebc3-5504-47cf-a05e-f690762270dd": { orderNo: 4, visitTime: dt(11, 3), stayDurationMin: 20 }, // 能見邸
  "b65c25c9-ddc1-49f3-8383-178014030627": { orderNo: 5, visitTime: dt(11, 24), stayDurationMin: 35 }, // 大原邸
  "31a79051-a181-44f1-a30d-4b634f1fb73f": { orderNo: 6, visitTime: dt(12, 0), stayDurationMin: 10 }, // 酢屋の坂
  "5d7db08d-2d09-442f-b039-3d12d0ef2801": { orderNo: 7, visitTime: dt(12, 12), stayDurationMin: 15 }, // 塩屋の坂
  "652e963b-4d77-42ba-815d-75a9f5c5c967": { orderNo: 8, visitTime: dt(12, 28), stayDurationMin: 40 }, // 本町通り(直す前)
  "91cc5606-e4f6-4bac-abe5-d13904d7bac5": { orderNo: 9, visitTime: dt(13, 11), stayDurationMin: 45 }, // きつき城下町資料館(直す前)
  "b421d5ba-5ffa-4969-9a3a-df4c42d6f526": { orderNo: 10, visitTime: dt(13, 57), stayDurationMin: 20 }, // 一松邸
  "f793b2ab-f6f3-481f-9f26-046cbfde4d4d": { orderNo: 11, visitTime: dt(14, 27), stayDurationMin: 20 }, // 杵築レトロ館
  "9b37f491-58df-4cd4-a7a7-8c6753a38ee5": { orderNo: 12, visitTime: dt(15, 6), stayDurationMin: 100 }, // 奈多八幡宮
};

const KITSUKIJO =
  "杵築駅に9時ごろ着いたら、駅前でレンタカーを借りて(手続きに15分ほど)、車でおよそ13分、杵築城に着きます。室町時代初期に木付氏がこの地に築いた山城で、北は高山川、東は守江湾に囲まれた要害でした。前田・杉原・細川・小笠原・松平の各氏が城主を務め、江戸時代の終わりまで杵築藩の城として続きました。島津氏の猛攻に、およそ2か月持ちこたえたことから「勝山城」の別名でも呼ばれています。2020年3月、台山地区の城跡と麓の藩主御殿跡が国の史跡に指定されました。現存するのは石垣など一部で、現在の三層の天守は模擬天守です。山上は城山公園として一般に開放されており、空堀や石垣の跡をめぐりながら、天守にも登りましょう。天守に入れる時間は、公式の案内で確かめましょう。見学を終えたら、歩いておよそ11分、藩校の門へ向かいましょう。";

const HANKONOMON =
  "杵築城から歩いておよそ11分、北台武家屋敷通りの中ほどにある藩校の門に着きます。杵築藩7代藩主・松平親賢が天明8年(1788)に開いたとされる藩校「学習館」の正門で、藩主が訪れる際の御成門だったとされます。士族だけでなく平民の子弟にも学びの門戸を開いていたと伝えられています。廃藩置県で藩校は廃止されましたが、門は今も残っています。見学を終えたら、歩いておよそ1分、磯矢邸へ向かいましょう。";

const ISOYATEI =
  "藩校の門から歩いておよそ1分、磯矢邸に着きます。江戸時代後期、藩主の休息所だった御用屋敷「楽寿亭」の一部だったとされる建物で、文化13年(1816)ごろに建てられたと伝えられています。杵築市指定文化財で、上級武士の屋敷の造りを間近に見ることができます。見学を終えたら、歩いておよそ2分、能見邸へ向かいましょう。";

const NOMITEI =
  "磯矢邸から歩いておよそ2分、能見邸に着きます。杵築藩5代藩主・松平親盈の9男を初代とする能見家の屋敷とされ、幕末期に建てられたと推測されています。玄関の間や上段の間を備えた、格式のある上級武士の屋敷の造りが残っています。見学を終えたら、歩いておよそ2分、大原邸へ向かいましょう。";

const OHARATEI =
  "能見邸から歩いておよそ2分、大原邸に着きます。もとは杵築藩筆頭家老・中根家の御用屋敷で、江戸末期には石高200石の用人の大原家の屋敷になったとされています。通りに面した長屋門の正面に玄関が配されているのが特徴で、平成29年(2017)に国の重要伝統的建造物群保存地区に選定された、杵築市北台南台伝統的建造物群保存地区の保存建築物にも指定されています。見学を終えたら、歩いておよそ1分、酢屋の坂へ向かいましょう。";

const HONMACHI =
  "塩屋の坂から歩いておよそ1分、谷あいに続く商人の町・本町通り(谷町)に着きます。味噌の醸造元や米穀店、茶葉の店、和菓子店など、江戸時代から続く老舗の店構えが今も残る通りです。このあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。見学を終えたら、歩いておよそ3分、きつき城下町資料館へ向かいましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, dayId: true, orderNo: true, visitTime: true, stayDurationMin: true },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定12件に対し実際は${spots.length}件でした。書き込みを止めます`);
  for (const s of spots) {
    const exp = expectedBefore[s.id];
    if (s.dayId !== DAY_ID || s.orderNo !== exp.orderNo || s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stayDurationMin) {
      throw new Error(`スポット${s.id}が想定と違います(今: dayId=${s.dayId}, orderNo=${s.orderNo}, visitTime=${s.visitTime}, stay=${s.stayDurationMin})。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の12スポットの場所はすべて想定どおりです(作成・削除なし)");

  console.log("\n[内容確認1指摘の3件、直した値]");
  console.log("  本町通り: 12:30 / きつき城下町資料館: 13:13 / 杵築レトロ館: 14:31");
  console.log("\n[予定している内容]");
  console.log(
    "Day1(12か所): 杵築城9:30(45分)→藩校の門10:26(10分)→磯矢邸10:37(25分)→能見邸11:04(20分)→大原邸11:26(35分)→酢屋の坂12:02(10分)→塩屋の坂12:14(15分)→本町通り12:30(40分)→きつき城下町資料館13:13(45分)→一松邸14:00(20分)→杵築レトロ館14:31(20分)→奈多八幡宮15:12(100分、終わり16:52)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: "6f0b38a7-2361-4ff0-a7e0-1da5363ad21b" }, data: { memo: KITSUKIJO } });
    await tx.spot.update({ where: { id: "a537717e-0205-428f-8522-553414d667f1" }, data: { memo: HANKONOMON } });
    await tx.spot.update({ where: { id: "64c903cd-f8ff-4312-9c61-2b749671ffd5" }, data: { memo: ISOYATEI } });
    await tx.spot.update({ where: { id: "cf05ebc3-5504-47cf-a05e-f690762270dd" }, data: { visitTime: dt(11, 4), memo: NOMITEI } });
    await tx.spot.update({ where: { id: "b65c25c9-ddc1-49f3-8383-178014030627" }, data: { visitTime: dt(11, 26), memo: OHARATEI } });
    await tx.spot.update({ where: { id: "31a79051-a181-44f1-a30d-4b634f1fb73f" }, data: { visitTime: dt(12, 2) } }); // 酢屋の坂(内容変更なし、時刻のみ)
    await tx.spot.update({ where: { id: "5d7db08d-2d09-442f-b039-3d12d0ef2801" }, data: { visitTime: dt(12, 14) } }); // 塩屋の坂(時刻のみ)
    await tx.spot.update({ where: { id: "652e963b-4d77-42ba-815d-75a9f5c5c967" }, data: { visitTime: dt(12, 30), memo: HONMACHI } }); // 本町通り
    await tx.spot.update({ where: { id: "91cc5606-e4f6-4bac-abe5-d13904d7bac5" }, data: { visitTime: dt(13, 13) } }); // きつき城下町資料館(時刻のみ)
    await tx.spot.update({
      where: { id: "b421d5ba-5ffa-4969-9a3a-df4c42d6f526" },
      data: {
        visitTime: dt(14, 0),
        memo: "きつき城下町資料館から歩いておよそ2分、一松邸に着きます。もとは豊後高田市に生まれ、一松家の養子となった政治家・一松定吉の私邸だったとされる建物で、資料館に隣接するこの地に移築されています。一松定吉は検事などを務めたのち政治家に転じ、第1次吉田内閣で逓信大臣を務めました。見学を終えたら、歩いておよそ11分、杵築レトロ館へ向かいましょう。",
      },
    });
    await tx.spot.update({
      where: { id: "f793b2ab-f6f3-481f-9f26-046cbfde4d4d" },
      data: {
        visitTime: dt(14, 31),
        memo: "一松邸から歩いておよそ11分、杵築レトロ館に着きます。おもちゃやレコード、人形、文房具、生活雑貨など2,000点以上を展示する施設です。休館日があるので、訪れる前に公式の案内で開館状況を確かめましょう。見学を終えたら、歩いておよそ8分で杵築城の駐車場まで戻り、車でおよそ13分の奈多八幡宮へ向かいましょう。",
      },
    });
    await tx.spot.update({
      where: { id: "9b37f491-58df-4cd4-a7a7-8c6753a38ee5" },
      data: {
        visitTime: dt(15, 12),
        memo: "杵築レトロ館から歩いておよそ8分で杵築城の駐車場に戻り、車でおよそ13分、奈多八幡宮(奈多宮)に着きます。神亀6年(729)ごろ、宇佐神宮の分社として創建されたと伝わりますが、正確な創建の時期は分かっていません。本殿は宇佐神宮と同じ「八幡造」で建てられ、比売大神・応神天皇・神功皇后をお祀りしています。沖合およそ300mには、比売大神が初めて姿を現したと伝わる市杵島(いちきしま)という岩礁があり、鳥居が立てられています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。参拝と境内の見学には、およそ40分を目安にしましょう。そのあとのおよそ60分は、境内に続く奈多海岸(奈多海水浴場)を歩いてみましょう。伊予灘に面して南北およそ2kmにわたって続く白い砂浜と、老松の並木が織りなす風景は、日本の白砂青松100選と快水浴場百選の両方に選ばれています。松林や砂浜での火気の利用は禁止されているので、散策だけを楽しみましょう。見学を終えたら、車でおよそ19分の杵築駅へ戻り、レンタカーを返しましょう(返す手続きに15分ほど)。",
      },
    });

    await tx.spotTransitLeg.deleteMany({
      where: {
        spotId: {
          in: [
            "cf05ebc3-5504-47cf-a05e-f690762270dd",
            "b65c25c9-ddc1-49f3-8383-178014030627",
            "b421d5ba-5ffa-4969-9a3a-df4c42d6f526",
            "f793b2ab-f6f3-481f-9f26-046cbfde4d4d",
            "9b37f491-58df-4cd4-a7a7-8c6753a38ee5",
          ],
        },
      },
    });
    await tx.spotTransitLeg.create({ data: { spotId: "cf05ebc3-5504-47cf-a05e-f690762270dd", orderNo: 1, transitMode: "walk", transitDurationMin: 2, transitLine: null } }); // 磯矢邸→能見邸
    await tx.spotTransitLeg.create({ data: { spotId: "b65c25c9-ddc1-49f3-8383-178014030627", orderNo: 1, transitMode: "walk", transitDurationMin: 2, transitLine: null } }); // 能見邸→大原邸
    await tx.spotTransitLeg.create({ data: { spotId: "b421d5ba-5ffa-4969-9a3a-df4c42d6f526", orderNo: 1, transitMode: "walk", transitDurationMin: 2, transitLine: null } }); // きつき城下町資料館→一松邸
    await tx.spotTransitLeg.create({ data: { spotId: "f793b2ab-f6f3-481f-9f26-046cbfde4d4d", orderNo: 1, transitMode: "walk", transitDurationMin: 11, transitLine: null } }); // 一松邸→杵築レトロ館
    await tx.spotTransitLeg.create({ data: { spotId: "9b37f491-58df-4cd4-a7a7-8c6753a38ee5", orderNo: 1, transitMode: "walk", transitDurationMin: 8, transitLine: null } }); // 杵築レトロ館→杵築城(駐車場)
    await tx.spotTransitLeg.create({ data: { spotId: "9b37f491-58df-4cd4-a7a7-8c6753a38ee5", orderNo: 2, transitMode: "car", transitDurationMin: 13, transitLine: null } }); // 杵築城(駐車場)→奈多八幡宮
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
