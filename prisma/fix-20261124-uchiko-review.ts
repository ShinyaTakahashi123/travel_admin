/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#4 内子(212c78fa)。
 * (2回目: 内容確認2・法務2の1回目の確認を受けて、昼食の組み方・滞在時間・路線名・出典を直し、
 *  決まりA(埋め合わせの禁止)に沿って、本当の行き先として内子座楽屋を追加。企画運営OK済み)
 *
 * - 歩き3区間をrouting.openstreetmap.de/routed-footで測り直し、ceil(秒/60)に直す
 *   (内子駅→高昌寺22→23分、高昌寺→木蝋資料館4→5分、木蝋資料館→大村家住宅2→3分)
 * - 高昌寺の住所「城廻815」→「城廻117」(Mapple・JAPAN47GOで確認、座標は変更なし)
 * - 高昌寺の最初の文に路線名を追加(決まり73)。内子駅はWikipedia「所属路線」より内子線に
 *   所属し、予讃線の特急も乗り入れる駅(JR四国の駅ページでは路線名の記載なし)。会社名を書かず
 *   「内子線の内子駅」とする
 * - 木蝋資料館・上芳我家住宅の滞在100分→65分(決まり91「小さな施設は60分前後」。企画運営の
 *   判断で、65分は「60分前後」の範囲内とした。住宅・生産施設・資料館の3つを見るための時間)
 * - 内子町ビジターセンターの滞在40分→15分(決まり89、案内所)。昼食は別スポットに分離
 * - 新しいスポット「内子座楽屋」を本芳我家住宅のあとに追加(決まりAにより、短くした分を
 *   ほかの滞在に回さず、本当の行き先を足した。企画運営OK)。内子座(大正5年/1916築の芝居
 *   小屋、昭和60年/1985復原)は今、耐震の補強を含む保存修理工事のため長期休館中だが、その間
 *   公開されている楽屋を案内(内子町公式サイト/site/uchikoza/141110.html「内子座楽屋の公開
 *   について」で、公開中であること・開館時間9:00-16:30・休館日(年末年始)・入館料(個人大人
 *   200円)を確認。料金の具体額は決まりにより本文に書かず、「公式の案内で確かめましょう」とした)
 * - 新しいスポット「八日市護国のあたりで昼食」を追加(決まり382・386・388。点はバス停・
 *   案内板が見つからなかったため、八日市護国の町並みが沿う旧松山街道(文化庁資料で確認)の
 *   線を使用。店の名前・値段は書かず、決まり388の2文の形)
 * - 道の駅内子フレッシュパークからりの滞在35分→15分(決まり89)
 * - からりの「内子産の豚肉を使ったハムやソーセージなど、加工品のお土産も見つけられます」は、
 *   商品をすすめる書き方のため「加工品も並びます」程度に弱める
 * - 弓削神社「全長はおよそ22.05m」→「全長は22.05mと伝えられ」(細かい数字に「およそ」は
 *   合わないため)
 * - 田丸橋のmemoに「駐車できる場所は、公式の案内で確かめましょう」、弓削神社(最後のmemo)に
 *   「返す時刻が、店の閉まる時刻を過ぎないよう確かめましょう」を追加(レンタカーの文、日田と同じ形)
 * - 木蝋資料館・上芳我家住宅と商いと暮らし博物館に「休館日は、公式の案内で確かめましょう」を追加
 * - 新しい時刻: 高昌寺9:30(35分)→木蝋資料館・上芳我家住宅10:10(65分)→大村家住宅11:18(10分)
 *   →本芳我家住宅11:29(10分)→内子座楽屋11:49(20分)→内子町ビジターセンター12:12(15分)
 *   →八日市護国のあたりで昼食12:28(45分)→商いと暮らし博物館13:14(35分)
 *   →道の駅内子フレッシュパークからり14:04(15分)→田丸橋15:12(30分)
 *   →弓削神社の太鼓橋16:00(30分、終わり16:30)
 * - 全文・出典の一覧は、送付メッセージに記載
 * - (3回目: 法務2の全文出典チェックを受けて)
 *   ・木蝋資料館「木蝋の生産が最も盛んだったころに建てられたとされる」「資料館では…模型と映像で
 *     …解説しています」は出典が見つからず削除
 *   ・本芳我家「漆喰塗籠の重厚な建物に、鏝絵や海鼠壁の装飾が施されています」は出典が見つからず
 *     削除(「旭鶴」の鏝絵の文は、出典(town.uchiko.ehime.jp/site/hozonsenta/honhagake.html)で
 *     確認できたため残す)
 *   ・からりの直売所・レストラン・アイス/シャーベット・豚肉の加工品の記述は、からり公式サイト
 *     (karari.jp/facility/chokubai.php・restaurant.php・sherbet.php)で確認。豚肉の加工品
 *     (ハム・ソーセージ)も直売所商品一覧に確認できたため、現状の記述のまま残す
 *   ・昼食(八日市護国のあたり)に「このあたりには食事ができる店があります」を追加(出典:
 *     we-love-uchiko.jp/gourmet/yoshityou/「八日市護国の南側にある御食事処」。店名は書かない)。
 *     点(旧松山街道の通りの線)は、Nominatimで該当するOSM wayを見つけられなかったため、
 *     八日市護国の町並みの座標のまま(通りの名前自体は文化庁資料で確認済み)
 *   ・弓削神社「現在の橋は昭和26年(1951)に架け替えられたと伝えられ」は、旅行メディア
 *     (tabi-mag.jp)のみが出典で、官公庁・観光協会の出典を見つけられなかったため削除。
 *     「全長はおよそ22.05m」→国交省資料(測った値)に合わせ「全長は22.05mです」に修正
 *   ・内子座楽屋の点(Nominatimで「内子座楽屋」を検索したが別の場所がヒットし、専用のOSM点は
 *     見つからなかった)は、内子座本体の点をそのまま使用(楽屋は内子座の敷地内、北側に入口が
 *     あることを town.uchiko.ehime.jp/site/uchikoza/147906.html で確認)
 * - (4回目: 内容確認2・法務2の指摘を受けて)
 *   ・昼食の名前・本文を直す: 「八日市護国のあたりで昼食」(33.551996,132.6521485)は、
 *     八日市護国の町並み(本芳我家のあたり、北側)から離れた内子座・ビジターセンターのそば
 *     (南側)で、名前・本文の町並み紹介と着く場所が合っていなかった(内容確認2指摘)。
 *     点自体(旧松山街道の通りの線)は変更不要で、名前だけを近くの目印「内子座」にちなんだ
 *     地名風の形「内子座のあたりで昼食」に直せばよいとのことで、そのとおりに修正
 *     (一時「内子郵便局で昼食」も検討したが、決まり386は建物の名前を名前にもメモにも書かない
 *     決まりのため、郵便局の名前を出す形は不適と分かり取り下げ。点は33.551996,132.6521485の
 *     ままで、区間もビジターセンター→昼食1分・昼食→商いと暮らし博物館1分に戻した)。本文の
 *     八日市護国の町並み紹介は削除し、食事処の出典(we-love-uchiko.jp/gourmet/yoshityou/
 *     「八日市護国の南側にある御食事処」、この点もこの南側に当たるため地理的に妥当)は残した
 *   ・田丸橋(法務2の判断): 1943年洪水・1944年再建・1982年葺き替えの3つは土木学会ページと
 *     合わせにくいため削除し、代わりにwe-love-uchiko.jp/spot/tamaru_bridge/の確認できる事実
 *     (5つある屋根付き橋のひとつ・麓川の杉皮葺きの橋・収穫物の倉庫や集会の場としての利用・
 *     指定有形民俗文化財)に基づき書き直し
 *   ・内子座楽屋「入館料は、公式の案内で確かめましょう」は、料金の言葉を書かない決まりのため
 *     「見学できる日や時間は、公式の案内で確かめましょう」に修正(内容確認2指摘)
 * - (5回目: 法務2指摘を受けて昼食の点を再修正)
 *   「内子座のあたりで昼食」の点(33.551996,132.6521485、旧松山街道の線)はOSMの名前つきの
 *   地物ではなく決まりで使えないとの指摘を受け、内容確認2・法務2で協議のうえ、バス停「内子」
 *   (OSM node 3152604058、33.549829,132.652553、国道56号上、内子町内子の中心部)に変更。
 *   name = 内子のあたりで昼食(店・建物の名前は書かない)。このノードには「平成24年の国土数値
 *   情報のままで、正しい位置に移動後に削除してください」というfixmeタグが付いているため、
 *   Nominatimの逆ジオコーディング(reverse, zoom=18)で確かめたところ、display_name
 *   「内子, 国道56号, 内子, 内子町, 喜多郡, 愛媛県」、quarter=内子で、国道56号沿いの内子町
 *   中心部であることを確認(地理院地図のタイルは座標の変換を誤ったため参考にしていない)。
 *   区間を測り直し(ビジターセンター→昼食7分、昼食→商いと暮らし博物館6分)
 * - 内容確認2・法務2の確認を経て反映予定
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-uchiko-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-uchiko-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "212c78fa-7224-4b15-9a65-dc3846057584";
const DAY_ID = "8f3d2e42-d742-4af4-a896-a458497ed52d";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  "8aff69a1-2ede-4929-ad43-6488aeb56104": { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 35 }, // 高昌寺
  "c38ebedd-3111-4c0b-b214-8ca199d29fa5": { orderNo: 2, visitTime: dt(10, 9), stayDurationMin: 100 }, // 木蝋資料館・上芳我家住宅
  "1dd8a940-c604-44bb-950d-6f397e6debb8": { orderNo: 3, visitTime: dt(11, 51), stayDurationMin: 10 }, // 大村家住宅
  "683f4198-50e2-4cdc-a032-66c864e1dd8c": { orderNo: 4, visitTime: dt(12, 2), stayDurationMin: 10 }, // 本芳我家住宅
  "5aca81fc-9f13-4d1c-8430-e8e7cbbeeb69": { orderNo: 5, visitTime: dt(12, 20), stayDurationMin: 40 }, // 内子町ビジターセンター
  "c23abb2c-9c65-42cf-9f4a-8133222e9532": { orderNo: 6, visitTime: dt(13, 2), stayDurationMin: 35 }, // 商いと暮らし博物館
  "66b9f792-c7de-4bb4-89da-b9a27798520d": { orderNo: 7, visitTime: dt(13, 52), stayDurationMin: 35 }, // 道の駅内子フレッシュパークからり
  "09793562-c3c8-49ee-83eb-8ae202d55b1e": { orderNo: 8, visitTime: dt(15, 20), stayDurationMin: 30 }, // 田丸橋
  "5ab2c8fd-3de0-4d49-b1ee-4d2065773cb9": { orderNo: 9, visitTime: dt(16, 8), stayDurationMin: 30 }, // 弓削神社の太鼓橋
};

const KOSHOJI =
  "内子線の内子駅から歩いておよそ23分、高昌寺に着きます。室町時代の1441年に創建されたと伝えられる、曹洞宗の寺院です。本堂は文化4年(1807)に火災で焼失しましたが、文政7年(1823)に再建されました。山門の前には、横たわった姿の石の涅槃仏が安置されており、長さ10m、高さ3m、重さ200tあります。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、歩いておよそ5分、木蝋資料館・上芳我家住宅へ向かいましょう。";

const KAMIHAGA =
  "高昌寺から歩いておよそ5分、木蝋資料館・上芳我家住宅に着きます。文久元年(1861)に現在地に出店を構えた際の出店倉もあわせて、主屋や附属屋など全10棟が現存し、いずれも国の重要文化財に指定されています。国の重要有形民俗文化財に指定されている「内子及び周辺地域の製蝋用具」1,444点のうち、一部もあわせて公開されています。休館日は、公式の案内で確かめましょう。この後は、歩いておよそ3分、大村家住宅へ向かいましょう。";

const OMURAKE =
  "木蝋資料館・上芳我家住宅から歩いておよそ3分、大村家住宅に着きます。主屋は寛政年間(1789〜1801)に建てられたと伝えられ、国の重要文化財に指定されています。木蝋の生産で町が栄える以前の、古い町家の形式を残す、八日市・護国の町並みの中で最も古い建物のひとつとされ、附属屋もそろって残っています。江戸時代から商いを営み、明治時代の中ごろには、藍の栽培や染物の商いも手がけていたと伝えられています。内部は非公開のため、外から静かに眺めましょう。この後は、歩いておよそ1分、本芳我家住宅へ向かいましょう。";

const HONHAGAKE =
  "大村家住宅から歩いておよそ1分、本芳我家住宅に着きます。主屋は明治22年(1889)に建てられ、木蝋で財をなした家の住まいとして、国の重要文化財に指定されています。隣接する土蔵には、当時の商標「旭鶴」の鏝絵が今も残っています。内部は非公開のため、外から静かに眺めましょう。このあたりに続く約600mの通りには、伝統的な造りの町家や豪商の屋敷が、当時のままの姿で軒を連ねており、昭和57年(1982)、四国で初めて重要伝統的建造物群保存地区として選定されたとされています。この後は、歩いておよそ10分、内子座楽屋へ向かいましょう。";

const UCHIKOZA_GAKUYA =
  "本芳我家住宅から歩いておよそ10分、内子座楽屋に着きます。内子座は大正5年(1916)、芸術や芸能を愛する人々の熱意によって建てられた芝居小屋です。歌舞伎や人形芝居などに使われてきましたが、老朽化で取り壊されかけたところを、町民の熱意で復原され、昭和60年(1985)に劇場として再出発しました。今は耐震の補強を含む保存修理工事のため、劇場本体は長期休館中ですが、その間、裏にある楽屋が公開されており、舞台に立った人たちが壁に残したサインなどを見ることができます。見学できる日や時間は、公式の案内で確かめましょう。この後は、歩いておよそ3分、内子町ビジターセンターへ向かいましょう。";

const BISITA_SENTA =
  "内子座楽屋から歩いておよそ3分、内子町ビジターセンターに着きます。内子座の近くにある観光の案内所です。この後は、歩いておよそ7分、内子のあたりで昼食にしましょう。";

const LUNCH_UCHIKOZA =
  "内子町ビジターセンターから歩いておよそ7分、内子のあたりで昼食にしましょう。このあたりには食事ができる店があります。出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。この後は、歩いておよそ6分、商いと暮らし博物館へ向かいましょう。";

const SHOKANOHAKUBUTSUKAN =
  "内子のあたりから歩いておよそ6分、商いと暮らし博物館に着きます。江戸後期から明治期の商家をそのまま使った施設で、大正10年(1921)ごろの商家(薬屋)の暮らしを、人形と当時の道具類を使って再現しています。休館日は、公式の案内で確かめましょう。この後は、歩いておよそ15分、道の駅内子フレッシュパークからりへ向かいましょう。";

const KARARI =
  "商いと暮らし博物館から歩いておよそ15分、道の駅内子フレッシュパークからりに着きます。内子町でとれた野菜や果物、加工品が並ぶ直売所があり、地場の食材を使ったレストランや、地元産の果物や野菜を使ったアイス・シャーベットの売り場もあります。内子産の豚肉を使ったハムやソーセージなどの加工品も並びます。この後は、歩いておよそ25分の内子駅へ戻り、駅のそばでレンタカーを借りて(手続きに15分ほど)、車でおよそ13分、田丸橋へ向かいましょう。";

const TAMARUBASHI =
  "道の駅内子フレッシュパークからりから歩いておよそ25分の内子駅へ戻り、駅のそばでレンタカーを借りて(手続きに15分ほど)、車でおよそ13分、田丸橋に着きます。麓川に架かる杉皮葺きの屋根付き橋で、内子町に5つある屋根付き橋のひとつです。収穫物の倉庫や集会の場としても使われてきました。内子町の指定有形民俗文化財です。駐車できる場所は、公式の案内で確かめましょう。この後は、車でおよそ18分、弓削神社の太鼓橋へ向かいましょう。";

const YUGEJINJA =
  "田丸橋から車でおよそ18分、弓削神社の太鼓橋に着きます。神社の参道に架かる屋根付きの太鼓橋で、神社の創建は応永3年(1396)ごろと伝えられています。全長は22.05mです。今も氏子の手で屋根(杉皮葺き)の葺き替えが続けられています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。見学を終えたら、車でおよそ22分の内子駅へ戻り、レンタカーを返して、帰路につきましょう。返す時刻が、店の閉まる時刻を過ぎないよう確かめましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, dayId: true, orderNo: true, visitTime: true, stayDurationMin: true, address: true },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定9件に対し実際は${spots.length}件でした。書き込みを止めます`);
  for (const s of spots) {
    const exp = expectedBefore[s.id];
    if (s.dayId !== DAY_ID || s.orderNo !== exp.orderNo || s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stayDurationMin) {
      throw new Error(`スポット${s.id}が想定と違います(今: dayId=${s.dayId}, orderNo=${s.orderNo}, visitTime=${s.visitTime}, stay=${s.stayDurationMin})。書き込みを止めます`);
    }
  }
  const koshoji = spots.find((s) => s.id === "8aff69a1-2ede-4929-ad43-6488aeb56104")!;
  if (koshoji.address !== "愛媛県喜多郡内子町城廻815") throw new Error(`高昌寺の住所が想定と違います(今: ${koshoji.address})。書き込みを止めます`);
  console.log("[OK] 直す前の9スポットの場所はすべて想定どおりです(作成は2件: 内子座楽屋・昼食スポット)");

  console.log("\n[予定している内容]");
  console.log(
    "Day1(11か所、9→11、+2): 高昌寺9:30(35分)→木蝋資料館・上芳我家住宅10:10(65分)→大村家住宅11:18(10分)→本芳我家住宅11:29(10分)→内子座楽屋11:49(20分、新規)→内子町ビジターセンター12:12(15分)→内子のあたりで昼食12:34(45分、新規)→商いと暮らし博物館13:25(35分)→道の駅内子フレッシュパークからり14:15(15分)→田丸橋15:23(30分)→弓削神社の太鼓橋16:11(30分、終わり16:41)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: "8aff69a1-2ede-4929-ad43-6488aeb56104" }, data: { memo: KOSHOJI, address: "愛媛県喜多郡内子町城廻117" } });
    await tx.spot.update({ where: { id: "c38ebedd-3111-4c0b-b214-8ca199d29fa5" }, data: { visitTime: dt(10, 10), stayDurationMin: 65, memo: KAMIHAGA } });
    await tx.spot.update({ where: { id: "1dd8a940-c604-44bb-950d-6f397e6debb8" }, data: { visitTime: dt(11, 18), memo: OMURAKE } });
    await tx.spot.update({ where: { id: "683f4198-50e2-4cdc-a032-66c864e1dd8c" }, data: { visitTime: dt(11, 29), memo: HONHAGAKE } });

    // orderNoの付け替え(衝突を避けるため、大きい番号から先に動かす)
    await tx.spot.update({ where: { id: "5ab2c8fd-3de0-4d49-b1ee-4d2065773cb9" }, data: { orderNo: 11, visitTime: dt(16, 11), memo: YUGEJINJA } }); // 弓削神社 9→11
    await tx.spot.update({ where: { id: "09793562-c3c8-49ee-83eb-8ae202d55b1e" }, data: { orderNo: 10, visitTime: dt(15, 23), memo: TAMARUBASHI } }); // 田丸橋 8→10
    await tx.spot.update({ where: { id: "66b9f792-c7de-4bb4-89da-b9a27798520d" }, data: { orderNo: 9, visitTime: dt(14, 15), stayDurationMin: 15, memo: KARARI } }); // からり 7→9
    await tx.spot.update({ where: { id: "c23abb2c-9c65-42cf-9f4a-8133222e9532" }, data: { orderNo: 8, visitTime: dt(13, 25), memo: SHOKANOHAKUBUTSUKAN } }); // 商いと暮らし博物館 6→8
    await tx.spot.update({ where: { id: "5aca81fc-9f13-4d1c-8430-e8e7cbbeeb69" }, data: { orderNo: 6, visitTime: dt(12, 12), stayDurationMin: 15, memo: BISITA_SENTA } }); // ビジターセンター 5→6

    // 新しいスポット(orderNo5: 内子座楽屋、orderNo7: 昼食)
    const gakuya = await tx.spot.create({
      data: {
        dayId: DAY_ID,
        orderNo: 5,
        name: "内子座楽屋",
        address: "愛媛県喜多郡内子町内子2102番地",
        lat: 33.5514424,
        lng: 132.6501668,
        visitTime: dt(11, 49),
        stayDurationMin: 20,
        memo: UCHIKOZA_GAKUYA,
      },
    });
    await tx.spotTransitLeg.create({ data: { spotId: gakuya.id, orderNo: 1, transitMode: "walk", transitDurationMin: 10, transitLine: null } }); // 本芳我家→内子座楽屋

    const lunch = await tx.spot.create({
      data: {
        dayId: DAY_ID,
        orderNo: 7,
        name: "内子のあたりで昼食",
        address: "愛媛県喜多郡内子町内子",
        lat: 33.549829,
        lng: 132.652553,
        visitTime: dt(12, 34),
        stayDurationMin: 45,
        memo: LUNCH_UCHIKOZA,
      },
    });
    await tx.spotTransitLeg.create({ data: { spotId: lunch.id, orderNo: 1, transitMode: "walk", transitDurationMin: 7, transitLine: null } }); // ビジターセンター→昼食(バス停「内子」node3152604058)

    // 既存の区間の直し・追加
    await tx.spotTransitLeg.deleteMany({
      where: { spotId: { in: ["c38ebedd-3111-4c0b-b214-8ca199d29fa5", "1dd8a940-c604-44bb-950d-6f397e6debb8", "c23abb2c-9c65-42cf-9f4a-8133222e9532"] } },
    });
    await tx.spotTransitLeg.create({ data: { spotId: "c38ebedd-3111-4c0b-b214-8ca199d29fa5", orderNo: 1, transitMode: "walk", transitDurationMin: 5, transitLine: null } }); // 高昌寺→木蝋資料館
    await tx.spotTransitLeg.create({ data: { spotId: "1dd8a940-c604-44bb-950d-6f397e6debb8", orderNo: 1, transitMode: "walk", transitDurationMin: 3, transitLine: null } }); // 木蝋資料館→大村家住宅
    await tx.spotTransitLeg.create({ data: { spotId: "c23abb2c-9c65-42cf-9f4a-8133222e9532", orderNo: 1, transitMode: "walk", transitDurationMin: 6, transitLine: null } }); // 昼食(内子のあたり)→商いと暮らし博物館(新規挿入により付け替え)

    await tx.spotTransitLeg.deleteMany({ where: { spotId: "5aca81fc-9f13-4d1c-8430-e8e7cbbeeb69" } });
    await tx.spotTransitLeg.create({ data: { spotId: "5aca81fc-9f13-4d1c-8430-e8e7cbbeeb69", orderNo: 1, transitMode: "walk", transitDurationMin: 3, transitLine: null } }); // 内子座楽屋→ビジターセンター
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
