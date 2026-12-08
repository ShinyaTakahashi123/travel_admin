/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#7 竹田(f3aebd60)。
 *
 * - 1か所目「竹田駅に9時6分ごろ着いたら」は、列車の時刻に見える書き方のため「9時ごろ」に直す
 * - 岡城跡: okajou.jp(竹田市教育委員会まちづくり文化財課が運営する国指定史跡岡城跡の公式サイト)
 *   で確認。「標高325mの山上」「文禄3年(1594)の中川秀成による石垣づくりへの大改修」「明治の
 *   廃城令で建物がすべて破却された」はいずれも確認できたため変更なし。「本丸からはくじゅう連山、
 *   西の丸からは阿蘇山と竹田の城下町を一望」は、公式サイトには本丸・西の丸で分けた記述がなく
 *   (「岡城跡からは阿蘇山やくじゅう連山を望むことができ」という書き方)、「二の丸には瀧廉太郎の
 *   像があります」も、像の存在は確認できたが二の丸にあるという場所の記載は見つからなかったため、
 *   いずれも事実と合う形に書き直す
 * - 旧竹田荘: city.taketa.oita.jp/bunka_rekishi_kanko/yugakukan/3567.htmlで確認。「藩医の子
 *   として生まれ」「文人画家の旧宅」「国の史跡」は確認できたが、「藩校由学館の司業」の具体的な
 *   役職名は確認できず(公式ページは「藩校由学館につとめ」とのみ)削除。「昭和7年(1932)に大きな
 *   修理」も、公式ページでは1932年は「補修工事」で、「大規模な解体修理」は昭和56年(1981)と
 *   分かれているため、両方を正しく書き分ける
 * - 瀧廉太郎記念館: city.taketa.oita.jp/bunka_rekishi_kanko/3/1/1425.html・okajou.jp/castle_town/
 *   で確認。「住まいを再現した建物」は誤りで、公式には「過ごした屋敷を記念館に」「おそらく日本で
 *   唯一」とあり、再現ではなく実際に暮らした建物そのものだったため修正。「岡城跡の近くの小学校で
 *   ピアノを学んだ」は出典が見つからず(ピアノの記述は1896年の学友会音楽会に関するもので、東京
 *   転居後のできごと)削除。「学校の裏にある岡城跡で遊んだり、石垣に座り尺八を吹いたりしていた」
 *   は確認できたため、「荒城の月」着想の伝承とあわせてその形に書き直す
 * - 白水ダム: maff.go.jp(農林水産省、土地改良百年史・文化的土地改良財産)で「昭和13年に築造」
 *   「堰長87.26m」を確認。pref.oita.jpで「平成11年5月13日指定」の国重要文化財であることを
 *   確認したが、「農業近代化遺産」という名称そのものは見つからなかったため、その言い方は外し
 *   単に「国の重要文化財」とする。水が流れる時期も、pref.oita.jpの「11月下旬から翌年6月中旬
 *   まで越流を止め」という記述から、見られる時期は「6月中旬から11月下旬ごろ」に直す(「11月
 *   中旬」ではなく「11月下旬」)
 * - 長湯温泉: gozenyu.com(御前湯の運営サイト)で確認。「入浴すると体に銀色の泡がつく」は、
 *   御前湯自身が「浴槽では泡は付きません」としているため、色の記述を外し「泡がつくことで知られる
 *   温泉地」程度に弱める。「御前湯は17世紀に藩主によって湯屋が整えられた」は、実際には宝永3年
 *   (1706、18世紀)であったため年を訂正。ドイツ・バート クロツィンゲンとの交流は
 *   city.taketa.oita.jp/bunka_rekishi_kanko/koryu/1169.htmlで確認済みのため変更なし
 * - 竹田の町なか(昼食スポット): 津和野・杵築と同じ形式で、名前・場所は変更せず(食事処の個別の店名は
 *   出さない)、「このあたりで昼食にしましょう」「お店の開いている日や時間は、公式の案内で確かめ
 *   ましょう」という文言に統一
 *
 * [ラウンド2: 内容確認1による区間の再計測・法務のヘッジ表現の依頼を反映]
 * - 内容確認1の実測により、以下5区間を各+1分に修正(measure-route.tsによる再計測):
 *   瀧廉太郎記念館→町なか(徒歩) 7→8分、町なか→由学館(徒歩) 4→5分、由学館→駐車地点(徒歩) 2→3分、
 *   駐車地点→白水ダム(車) 26→27分、白水ダム→長湯温泉(車) 41→42分
 * - 上記にともない、竹田の町なか以降の来訪時刻を再計算(昼食の滞在時間も40→45分に調整)
 * - 白水ダムの流水の時期の文に「年によって変わるので、公式の案内で確かめましょう」のヘッジを追加
 * - 長湯温泉の冒頭に「日本でも有数の炭酸泉とされる温泉地」のヘッジ表現(言い切りを避ける)を追加
 * - 内容確認1・法務の確認を経て反映予定
 *
 * [ラウンド3: 内容確認1(本文の残り区間2か所・昼食スポットの名前/点/出典)、法務(食事処の出典)を反映]
 * - TAKINO・YUGAKUKANに残っていた古い分数(7→8、4→5)を修正(ラウンド2の際の記載漏れ)
 * - 昼食スポットの名前を「竹田の町なか（昼食）」→「竹田のあたりで昼食」に変更(地名のみ、店・施設名は書かない)
 * - 昼食スポットの点を、store系ではなく、名前のある通りの線(竹田五ヶ瀬線旧道;国道502号旧道、
 *   OSM way 115688626)上の実在ノード(OSM node 3787727730、32.9684871,131.3932591)に変更。
 *   周辺250〜500mにバス停・案内板(tourism=information)は存在しないことをOverpassで確認済み
 *   (決まり385の優先順位バス停→案内板→通りの線のうち、通りの線が使える最上位)
 * - 「からあげなどの定食を出す店や、甘味処などがあります」の一文は出典がないため削除し、
 *   内子・津和野・杵築と同じ出典なしの定型文(「出かける日に開いているか、前もって確かめましょう。
 *   開いていないときに備えて、軽い食べものを用意しておくと安心です。」)に統一
 * - 点の移動にともない、記念館→昼食の徒歩区間をmeasure-route.tsで再計測(8→7分。昼食→由学館の
 *   5分は変更なし)。これにより、昼食以降の来訪時刻がさらに1分ずつ前倒しになる
 *   (昼食12:34→12:33、由学館13:24→13:23、白水ダム14:29→14:28、長湯温泉16:01→16:00、
 *   終わり16:46→16:45)
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-taketa-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-taketa-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "f3aebd60-a063-428c-9965-905dc72e5e8c";
const DAY_ID = "b7a39f81-4f8a-416e-8d06-ad9d7c3febc4";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  "60a44e38-afec-48df-848a-b4277cc03c2c": { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 90 }, // 岡城跡
  "21dc4da1-ac18-4725-8adf-52e82ce572e0": { orderNo: 2, visitTime: dt(11, 8), stayDurationMin: 35 }, // 旧竹田荘
  "a9b3cef2-fd5e-4523-874c-3c1990ae7895": { orderNo: 3, visitTime: dt(11, 51), stayDurationMin: 35 }, // 瀧廉太郎記念館
  "239df2b2-0a99-4d1e-b256-376ed3b6afb3": { orderNo: 4, visitTime: dt(12, 33), stayDurationMin: 40 }, // 竹田の町なか(昼食)
  "21825fb9-7632-4570-9429-fe1c5a0e89ac": { orderNo: 5, visitTime: dt(13, 17), stayDurationMin: 35 }, // 由学館
  "4e61ad24-c783-4c59-b0a3-29bc95bc2cb9": { orderNo: 6, visitTime: dt(14, 20), stayDurationMin: 50 }, // 白水ダム
  "63bf46a0-54da-4630-a96a-2a56da8fe151": { orderNo: 7, visitTime: dt(15, 51), stayDurationMin: 45 }, // 長湯温泉
};

const OKAJO =
  "竹田駅に9時ごろ着いたら、駅前でレンタカーを借りて(手続きに15分ほど)、車でおよそ9分、岡城跡に着きます。標高325mの山上に築かれた山城で、文禄3年(1594)、岡藩初代藩主となった中川秀成が石垣づくりの城に大きく造り替えました。岡城跡からは、くじゅう連山や阿蘇山、竹田の城下町を一望できます。明治になって建物はすべて取り壊され、今に残るのは見事な石垣だけですが、日本100名城のひとつに選ばれています。少年時代をこの地で過ごした瀧廉太郎の像もあります。歩きやすいコースでも、往復でおよそ40分はかかりますので、時間に余裕を持って見学しましょう。見学を終えたら、車でおよそ8分、旧竹田荘へ向かいましょう。";

const KYUTAKETASO =
  "岡城跡から車でおよそ8分、旧竹田荘に着きます。岡藩の藩医の子として生まれ、藩校由学館に勤めた文人画家・田能村竹田の旧宅です。国の史跡に指定され、昭和7年(1932)に補修工事が行われたのち、昭和56年(1981)には大規模な解体修理も行われました。木造2階建ての母屋は竹田市街を見下ろす小高い丘にあり、北から東にかけて庭が巡っています。見学を終えたら、歩いておよそ8分、瀧廉太郎記念館へ向かいましょう。";

const TAKINO =
  "旧竹田荘から歩いておよそ8分、瀧廉太郎記念館に着きます。12歳のとき、父の赴任にともなって竹田に移り住んだ作曲家・瀧廉太郎が、およそ2年半を過ごした住まいです。学校の裏にある岡城跡で遊んだり、石垣に座って尺八を吹いたりしていたと伝えられ、その石垣の風景が、代表曲「荒城の月」の着想のもとになったと言われています。直筆の楽譜や手紙など、ゆかりの品々が展示されています。見学を終えたら、歩いておよそ7分、竹田のあたりで昼食にしましょう。";

const LUNCH_TAKETA =
  "瀧廉太郎記念館から歩いておよそ7分、竹田のあたりで昼食にしましょう。このあたりには食事ができる店があります。出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。この後は、歩いておよそ5分、竹田市歴史文化館・由学館へ向かいましょう。";

const YUGAKUKAN =
  "竹田のあたりから歩いておよそ5分、竹田市歴史文化館・由学館に着きます。江戸時代の岡藩の藩校「由学館」の名を受け継いだ施設で、岡城の歴史を紹介する岡城ガイダンスセンターや、竹田の歴史・文化にまつわる展示を見ることができます。見学を終えたら、歩いておよそ3分で旧竹田荘のそばに止めた車まで戻り、車でおよそ27分、白水ダムへ向かいましょう。";

const HAKUSUI =
  "竹田市歴史文化館・由学館から歩いておよそ3分で旧竹田荘のそばに止めた車まで戻り、車でおよそ27分、白水ダム(白水溜池堰堤)に着きます。水に乏しいこの地域の農地を潤すため、昭和13年(1938)に造られた石造りのダムで、平成11年(1999)には国の重要文化財に指定されました。堤の長さはおよそ87mです。水面を越えて流れ落ちる水が幾筋ものひだのように広がる景観で知られ、「日本一美しいダム」とも呼ばれています。水が流れる様子は、例年6月中旬から11月下旬ごろに見られます。年によって変わるので、公式の案内で確かめましょう。周辺には遊歩道と展望の広場が整備されているので、散策してみましょう。見学を終えたら、車でおよそ42分、長湯温泉へ向かいましょう。";

const NAGAYU =
  "白水ダムから車でおよそ42分、長湯温泉に着きます。日本でも有数の炭酸泉とされる温泉地で、入浴すると体に泡がつくことで知られています。シンボルとされる御前湯は、宝永3年(1706)に岡藩の藩主によって湯屋が整えられたのが始まりとされ、ドイツの保養地バート・クロツィンゲンとの文化交流でも知られています。温泉街を流れる芹川沿いを歩き、湯けむりの立つのどかな景色を眺めてみましょう。見学を終えたら、車でおよそ20分の竹田駅へ戻り、レンタカーを返しましょう(返す手続きに15分ほど)。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, dayId: true, orderNo: true, visitTime: true, stayDurationMin: true },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定7件に対し実際は${spots.length}件でした。書き込みを止めます`);
  for (const s of spots) {
    const exp = expectedBefore[s.id];
    if (s.dayId !== DAY_ID || s.orderNo !== exp.orderNo || s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stayDurationMin) {
      throw new Error(`スポット${s.id}が想定と違います(今: dayId=${s.dayId}, orderNo=${s.orderNo}, visitTime=${s.visitTime}, stay=${s.stayDurationMin})。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の7スポットの場所はすべて想定どおりです(作成・削除なし)");

  const lunchSpot = await prisma.spot.findUniqueOrThrow({
    where: { id: "239df2b2-0a99-4d1e-b256-376ed3b6afb3" },
    select: { name: true, lat: true, lng: true, placeMasterId: true },
  });
  if (
    lunchSpot.name !== "竹田の町なか（昼食）" ||
    Number(lunchSpot.lat) !== 32.968564 ||
    Number(lunchSpot.lng) !== 131.393575 ||
    lunchSpot.placeMasterId !== null
  ) {
    throw new Error(`昼食スポットが想定と違います(今: ${JSON.stringify(lunchSpot)})。書き込みを止めます`);
  }
  console.log("[OK] 昼食スポットの直す前の名前・点・PlaceMaster連携も想定どおりです");

  console.log("\n[予定している内容(文章の直し+区間修正・昼食スポットの名前/点/滞在時間の変更)]");
  console.log(
    "Day1(7か所): 岡城跡9:30(90分)→旧竹田荘11:08(35分)→瀧廉太郎記念館11:51(35分)→竹田のあたりで昼食12:33(45分、was竹田の町なか(昼食)12:33/40分)→竹田市歴史文化館・由学館13:23(35分、was13:17)→白水ダム14:28(50分、was14:20)→長湯温泉16:00(45分、was15:51、終わり16:45、was16:36)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: "60a44e38-afec-48df-848a-b4277cc03c2c" }, data: { memo: OKAJO } });
    await tx.spot.update({ where: { id: "21dc4da1-ac18-4725-8adf-52e82ce572e0" }, data: { memo: KYUTAKETASO } });
    await tx.spot.update({ where: { id: "a9b3cef2-fd5e-4523-874c-3c1990ae7895" }, data: { memo: TAKINO } });
    await tx.spot.update({
      where: { id: "239df2b2-0a99-4d1e-b256-376ed3b6afb3" },
      data: {
        name: "竹田のあたりで昼食",
        memo: LUNCH_TAKETA,
        lat: 32.9684871,
        lng: 131.3932591,
        visitTime: dt(12, 33),
        stayDurationMin: 45,
      },
    });
    await tx.spot.update({
      where: { id: "21825fb9-7632-4570-9429-fe1c5a0e89ac" },
      data: { memo: YUGAKUKAN, visitTime: dt(13, 23) },
    });
    await tx.spot.update({
      where: { id: "4e61ad24-c783-4c59-b0a3-29bc95bc2cb9" },
      data: { memo: HAKUSUI, visitTime: dt(14, 28) },
    });
    await tx.spot.update({
      where: { id: "63bf46a0-54da-4630-a96a-2a56da8fe151" },
      data: { memo: NAGAYU, visitTime: dt(16, 0) },
    });

    // ラウンド2〜3: 内容確認1の再計測による区間の修正
    await tx.spotTransitLeg.deleteMany({ where: { spotId: "239df2b2-0a99-4d1e-b256-376ed3b6afb3" } });
    await tx.spotTransitLeg.create({
      data: { spotId: "239df2b2-0a99-4d1e-b256-376ed3b6afb3", orderNo: 1, transitMode: "walk", transitDurationMin: 7 },
    });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: "21825fb9-7632-4570-9429-fe1c5a0e89ac" } });
    await tx.spotTransitLeg.create({
      data: { spotId: "21825fb9-7632-4570-9429-fe1c5a0e89ac", orderNo: 1, transitMode: "walk", transitDurationMin: 5 },
    });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: "4e61ad24-c783-4c59-b0a3-29bc95bc2cb9" } });
    await tx.spotTransitLeg.create({
      data: { spotId: "4e61ad24-c783-4c59-b0a3-29bc95bc2cb9", orderNo: 1, transitMode: "walk", transitDurationMin: 3 },
    });
    await tx.spotTransitLeg.create({
      data: { spotId: "4e61ad24-c783-4c59-b0a3-29bc95bc2cb9", orderNo: 2, transitMode: "car", transitDurationMin: 27 },
    });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: "63bf46a0-54da-4630-a96a-2a56da8fe151" } });
    await tx.spotTransitLeg.create({
      data: { spotId: "63bf46a0-54da-4630-a96a-2a56da8fe151", orderNo: 1, transitMode: "car", transitDurationMin: 42 },
    });
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
