/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#11 伊豆長岡いちご狩り(0ba3c742)。
 * #10那須で指摘された6点を踏まえ、最初から同じ形で見直す。内容確認1・法務のご指摘で、
 * 第二版(昼食の出典なし)・第三版(パノラマパークの延ばし)から直した第四版。
 *
 * - 全スポットに「〜から車で約〇分、〇〇に着きます。」の書き出しと「この後は…」の結びを追加。
 *   1か所目は伊豆長岡駅近くでレンタカー(店名なし、決まり104)、最後は伊豆長岡駅へ戻り車を返す
 *   結び。往路(伊豆長岡駅→いちご狩りセンター)・復路(パノラマパーク→伊豆長岡駅)とも
 *   measure-route.ts(car)で実測: raw7.7分→ceil8+5=13分、raw6.5分→ceil7+5=12分
 * - 車で行くときの駐車場の一言を、反射炉・願成就院・江川邸・蛭ヶ島公園・パノラマパークに追加
 *   (いちご狩りセンターは既存の「駐車場があるので、車を停めて向かいましょう」のまま)
 * - いちご狩りセンター: 「紅ほっぺ」という品種名を一般的な言い方に(決まり343)。開催時期は
 *   「例年1月ごろから5月ごろ」の形に(公式サイトhttps://izunagaoka-ichigo.com/「次回の開園は、
 *   2027年1月2日〜5月6日予定」より)。食べ放題の時間制限(30分、同サイトFAQ
 *   https://izunagaoka-ichigo.com/faq/「入園してから30分間の食べ放題」)は料金プランの言い方
 *   (決まり228)のため本文には書かず、ここに根拠として残す。同FAQ「予約は必要ございません
 *   (20名様以上の団体を除く)」より、個人客には予約の一言は不要と判断。滞在70分→60分
 *   (30分の食べ放題+受付・徒歩移動・売店での買い物を含めた見積もり)
 * - 韮山反射炉: 完成年の記述を見直し。静岡県公式サイト
 *   (https://www.pref.shizuoka.jp/kankosports/kanko/nirayamahansharo/1002804/1020281.html)で
 *   「実際に大砲を製造した反射炉としては、国内で唯一現存するものです」を確認(「実用炉として」
 *   という元の表現は同サイトの言い方ではないため修正)。完成年は、文化庁文化遺産オンライン
 *   (https://online.bunka.go.jp/heritages/detail/210270)が「安政元年工ヲ起シ同五年成ル」
 *   (安政5年/1858年完成)とする一方、ほかの資料では安政4年(1857年)とする記述もあり、
 *   英龍の子・英敏が完成させたという記述も出典により食いちがうため、確定できない細部
 *   (完成の年・代替わりの経緯)は本文から外し、「安政年間(1850年代)に築かれた」という
 *   確実な範囲の言い方にとどめる。萩・旧集成館との比較は出典未確認のため削除
 * - 昼食(第四版・第五版で全面修正): 反射炉のそばには公式の出典がある店が見つからなかった
 *   (法務・内容確認1の双方で確認)。企画運営の決め(11/24)により「出典のある店0軒」のままでは
 *   登録できないため、昼食の場所を江川邸の近くに移した。伊豆の国市観光協会公式サイト
 *   (izunotabi.com)の食べる一覧(韮山エリア)に「代官屋敷」(そば・テイクアウト、住所
 *   静岡県伊豆の国市韮山山木142-6、https://izunotabi.com/sightseeing/daikanyashiki/)を
 *   確認。江川邸公式サイト(egawatei.com)のイベント案内にも「会場は江川邸より徒歩10分」
 *   「代官屋敷売店棟」とあり、江川邸と同じ建物群であることを確認済み。
 *   【第五版での訂正(法務・内容確認1指摘2026-11-25)】「代官屋敷」は店自身の名前のため、
 *   スポット名・本文には使わず、「江川邸の近くで昼食」の場所の言い方に直した。
 *   【第六版での訂正(法務指摘)】当初、代官屋敷の住所の地理院点(35.060574,138.959335)を
 *   「公の建物」にあたるとして使ったが、法務の指摘により、店(売店棟)の住所の点にすぎず
 *   決まり382の4つのどれにも当たらないと判明。内容確認1がOSMの地図データ(Overpassでなく
 *   map APIでの範囲取得)でバス停2件を発見し、近い方の「山木口」(OSM node 9516993471、
 *   35.0586889,138.9609658、代官屋敷の点までfoot248m・3.3分→4分)を採用。決まり382の
 *   1番目(バス停)にあたる。区間を測り直し(反射炉→山木口 car raw5.3分・3351m→ceil6+5=11分、
 *   山木口→江川邸 car raw1.4分・615m→ceil2+5=7分、いずれもmeasure-route.tsで実測。
 *   内容確認1の計測値と一致、分は変わらずのため時刻もそのまま)。出典の店は1軒のため、
 *   決まり389の2文(「出かける日に開いているか、前もって確かめましょう。」「開いていない
 *   ときに備えて、軽い食べものを用意しておくと安心です。」)に差し替えた
 * - 昼食の場所移動にともない、順番を いちご狩りセンター→願成就院→反射炉→昼食(江川邸の
 *   近く)→江川邸→蛭ヶ島公園→パノラマパーク に組み直し。反射炉→昼食(raw5.1分→ceil6+5=
 *   11分、車)・昼食→江川邸(当初、徒歩888m/raw11.8分→12分としたが、車は昼食の点に止めた
 *   まま歩いて江川邸へ行くと、江川邸から先の蛭ヶ島公園への区間が車のままになり車の場所が
 *   合わなくなるため、内容確認1の指摘によりcar(measure-route raw1.7分・863m→ceil2+5=7分)
 *   に直した)をmeasure-route.tsで実測。昼食の時刻は12:50(11:30〜13:30の範囲内)
 * - 伊豆パノラマパーク: 当初、滞在100分→109分として終わりをちょうど16:30にそろえたが、
 *   決まり86行「終わりをちょうどに合わせる延ばしは1分でもしない」・決まり92行(1か所は
 *   90〜100分ほどまで)に当たるおそれがあると内容確認2・法務2の双方から指摘を受け、見直した
 *   (2026-11-25)。根拠は内容だけにする(観光ブログの数値は使わない、内容確認1指摘)。
 *   ロープウェイ往復(山麓〜山頂約1,800m、片道約7分で往復約14分)に加え、山頂の展望テラス・
 *   足湯・神社・遊歩道の見学を踏まえ、90分と見積もる(公式の所要時間の記載はないため、
 *   内容に基づく見積もり)。ロープウェイは冬期(10/16〜2/15、いちご狩りの季節(例年1月ごろ
 *   〜5月ごろ)と重なる)は上り最終16:30・営業終了17:00になるが、山頂到着は15:30(16:30より前)
 *   で、90分の滞在には下りのロープウェイに乗る時間も含めているため、営業終了前の退出になる
 *   (内容確認1指摘に対応)
 * - 昼食→江川邸をcarに直した結果(徒歩12分→車7分、5分短縮)、いちご狩りセンターの滞在は
 *   当初の見積もり(30分の食べ放題+受付・徒歩移動・売店での買い物=60分)のまま収まる
 *   ようになった(内容確認1指摘)。終わりは17:00ちょうど(16:30〜17:00の範囲内)
 * - 上の見直しで終わりが16:11相当まで早まっていたため(昼食の場所移動前の計算)、決まり85行
 *   「足りなければ実在の行き先を足す」に従い、いちご狩りセンターと韮山反射炉の間に、実在の
 *   行き先として願成就院を追加。鎌倉幕府初代執権・北条時政が文治2年(1186)に建立した北条家
 *   ゆかりの寺で、本堂の国宝仏像5躯(阿弥陀如来坐像・不動明王及び二童子像・毘沙門天像、
 *   運慶作)を、静岡県文化財ナビで確認
 *   (https://www.pref.shizuoka.jp/kankosports/bunkageijutsu/bunkazai/1002825/1041003/1041884/1004956/1020712.html
 *   「平成25年(2013)6月19日 国宝指定」、同
 *   .../1020730.html「文治2年(1186)北条時政を施主として運慶が造った」「火・水曜定休」)。
 *   滞在35分(国宝の仏像を安置する本堂・宝物館が中心のこぢんまりした寺のため、決まり89の
 *   「ふつうの公園・小さな施設は60分前後」よりさらに短い見積もり)。いちご狩りセンター→
 *   願成就院(raw7.7分→ceil8+5=13分)・願成就院→反射炉(raw5.5分→ceil6+5=11分)を
 *   measure-route.tsで実測。本文には曜日(火・水曜)を書かない決まり(228行)のため、
 *   「休みの日は、訪れる前に公式の案内で確かめましょう」に直した(法務指摘2026-11-25)。
 *   「お参りください」も、決まった文「お参りしましょう」に直した(同指摘)。PlaceMasterの
 *   結び付けは企画運営の指示待ち(別途対応予定)
 * - descriptionもレンタカーの日帰りプランと分かる形に書き直す
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-izunagaoka-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-izunagaoka-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "0ba3c742-ad3f-41e9-b5a9-164713022713";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const IDS = {
  ichigo: "5ad5cb34-3a0f-45f0-8a9e-e60b15782e20",
  hansharo: "a3ec4c91-70e9-492c-9757-00394b97c78f",
  lunch: "6ac4c70a-0282-4a06-be61-a30c40b1dfa4",
  egawa: "09e4dc85-b84f-465b-9cb0-eab50181d024",
  hiruga: "a4af490e-4b24-49ea-aa27-bcddeda25c95",
  panorama: "a334f29e-f9f9-4d27-895c-e636192f0728",
};

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  [IDS.ichigo]: { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 70 },
  [IDS.hansharo]: { orderNo: 2, visitTime: dt(10, 55), stayDurationMin: 70 },
  [IDS.lunch]: { orderNo: 3, visitTime: dt(12, 10), stayDurationMin: 45 },
  [IDS.egawa]: { orderNo: 4, visitTime: dt(13, 5), stayDurationMin: 60 },
  [IDS.hiruga]: { orderNo: 5, visitTime: dt(14, 13), stayDurationMin: 25 },
  [IDS.panorama]: { orderNo: 6, visitTime: dt(14, 50), stayDurationMin: 100 },
};

const DAY_ID_QUERY_SPOT = IDS.ichigo; // dayIdをこのスポットから取得する

const expectedLegs: Record<string, { mode: string; min: number }> = {
  [IDS.hansharo]: { mode: "car", min: 15 },
  [IDS.lunch]: { mode: "car", min: 5 },
  [IDS.egawa]: { mode: "car", min: 10 },
  [IDS.hiruga]: { mode: "car", min: 8 },
  [IDS.panorama]: { mode: "car", min: 12 },
};

const PARKING_NOTE = "車で行くときは、停められる場所を公式の案内で確かめましょう。";

const MEMO_ICHIGO =
  "伊豆長岡駅に9時すぎごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約13分、伊豆長岡いちご狩りセンターに着きます。静岡県で生まれた品種のいちごを中心に、すべてのハウスが高設栽培で、車椅子でも利用しやすいとされています。車椅子での利用は、事前に公式の案内で確かめましょう。いちご狩りは時間が決まっているので、公式サイトで確かめましょう。開催期間は例年1月ごろから5月ごろまでですが、年によって変わるため、訪れる前に公式サイトで確かめましょう。駐車場があるので、車を停めて向かいましょう。いちご狩りは、この観光農園の中だけにしましょう。観光農園以外の畑には入らないようにしましょう。この後は、車で約13分、願成就院へ向かいます。";

const MEMO_GANJOJUIN =
  "いちご狩りセンターから、車で約13分、願成就院に着きます。鎌倉幕府の初代執権・北条時政が、文治2年(1186)に建立した、北条家ゆかりの寺です。本堂の阿弥陀如来坐像・不動明王及び二童子像・毘沙門天像の5躯は、仏師・運慶の作と確かめられ、平成25年(2013)に国宝に指定されました。拝観できる時間や休みの日は、訪れる前に公式の案内で確かめましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。車で行くときは、停められる場所を公式の案内で確かめましょう。この後は、車で約11分、韮山反射炉へ向かいます。";

const MEMO_HANSHARO =
  `願成就院から、車で約11分、韮山反射炉に着きます。幕末の韮山代官・江川英龍(坦庵)の建言により築かれた、大砲を鋳造するための溶解炉です。安政年間(1850年代)に築かれ、実際に大砲を製造した反射炉としては、国内で唯一現存するものとされています。平成27年(2015)7月5日、「明治日本の産業革命遺産 製鉄・製鋼、造船、石炭産業」の構成資産の一つとして世界文化遺産に登録されました。隣接するガイダンスセンターでは、反射炉の歴史や価値を映像や展示で紹介しています。${PARKING_NOTE}この後は、車で約11分、江川邸の近くへ向かい、昼食をとります。`;

const MEMO_LUNCH =
  "韮山反射炉から、車で約11分、江川邸の近くで昼食をとります。そば処があり、持ち帰りもできます。出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。食事を終えたら、車で約7分、江川邸へ向かいます。";

const MEMO_EGAWA =
  `江川邸の近くから、車で約7分、江川邸に着きます。韮山反射炉を築いた韮山代官・江川家が、江戸時代を通じて代々暮らした屋敷です。36代当主・江川英龍(坦庵)は、韮山反射炉の建造や品川台場の築造のほか、日本で初めてパンを焼いたとされることでも知られる、幕末の多才な代官でした。主屋は昭和33年(1958)に、書院や蔵などは平成5年(1993)に、国の重要文化財に指定されています。公開の時間や休館日は季節によって変わるため、訪れる前に公式サイトで確かめましょう。${PARKING_NOTE}この後は、車で約8分、蛭ヶ島公園へ向かいます。`;

const MEMO_HIRUGA =
  `江川邸から、車で約8分、蛭ヶ島公園に着きます。源頼朝が、平治の乱のあと配流されていた地と伝わる公園です。江戸時代の学者・秋山富南が伊豆国の地誌『豆州志稿』をまとめる中でこの場所を配流地と見定め、寛政2年(1790)には碑も建てられました。現在は、頼朝と妻・北条政子の像が置かれています。発掘調査では平安時代末期の遺構は見つかっておらず、伝承地とされています。${PARKING_NOTE}この後は、車で約15分、伊豆パノラマパークへ向かいます。`;

const MEMO_PANORAMA =
  `蛭ヶ島公園から、車で約15分、伊豆パノラマパークに着きます。葛城山の山頂までロープウェイで結び、山頂からは駿河湾や富士山を見渡す眺めが広がります。山頂には、展望テラスのほか、足湯や神社、遊歩道など、いくつもの見どころがあります。冬は運行時間が短くなるため、訪れる前に公式サイトで確かめましょう。${PARKING_NOTE}見学が終わったら、車で約12分、伊豆長岡駅へ戻り、レンタカーを返しましょう。`;

const NEW_DESCRIPTION =
  "伊豆長岡駅でレンタカーを借りてめぐる日帰りプランです。観光いちご園でいちご狩りを楽しんだあと、世界遺産「明治日本の産業革命遺産」の一つ・韮山反射炉と、それを築いた江川家の屋敷・江川邸をめぐります。午後は源頼朝の配流地と伝わる蛭ヶ島公園を訪ね、伊豆パノラマパークのロープウェイで駿河湾や富士山の眺めを楽しみます。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, orderNo: true, visitTime: true, stayDurationMin: true, transitLegs: { orderBy: { orderNo: "asc" } } },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定6件に対し実際は${spots.length}件でした。書き込みを止めます`);
  for (const s of spots) {
    const exp = expectedBefore[s.id];
    if (s.orderNo !== exp.orderNo || s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stayDurationMin) {
      throw new Error(`スポット${s.id}が想定と違います(今: orderNo=${s.orderNo}, visitTime=${s.visitTime}, stay=${s.stayDurationMin})。書き込みを止めます`);
    }
    const expLeg = expectedLegs[s.id];
    if (expLeg) {
      if (s.transitLegs.length !== 1 || s.transitLegs[0].transitMode !== expLeg.mode || s.transitLegs[0].transitDurationMin !== expLeg.min) {
        throw new Error(`スポット${s.id}の区間が想定と違います。書き込みを止めます`);
      }
    } else if (s.transitLegs.length !== 0) {
      throw new Error(`スポット${s.id}(いちご狩りセンター)に想定外の区間があります。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の6スポット・区間はすべて想定どおりです");

  console.log("\n[予定している内容]");
  console.log(
    "Day1(7か所): いちご狩りセンター9:30(60分)→願成就院10:43(35分、新規)→韮山反射炉11:29(70分)→江川邸の近くで昼食12:50(45分)→江川邸13:42(60分)→蛭ヶ島公園14:50(25分)→伊豆パノラマパーク15:30(90分、終わり17:00)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  const ichigoSpot = await prisma.spot.findUniqueOrThrow({ where: { id: DAY_ID_QUERY_SPOT }, select: { dayId: true } });

  await prisma.$transaction(async (tx) => {
    // orderNoを大きい番号から先にずらす(unique制約を避けるため)
    await tx.spot.update({ where: { id: IDS.panorama }, data: { orderNo: 7, visitTime: dt(15, 30), stayDurationMin: 90, memo: MEMO_PANORAMA } });
    await tx.spot.update({ where: { id: IDS.hiruga }, data: { orderNo: 6, visitTime: dt(14, 50), memo: MEMO_HIRUGA } });
    await tx.spot.update({ where: { id: IDS.egawa }, data: { orderNo: 5, visitTime: dt(13, 42), memo: MEMO_EGAWA } });
    await tx.spot.update({
      where: { id: IDS.lunch },
      data: { orderNo: 4, name: "江川邸の近くで昼食", visitTime: dt(12, 50), memo: MEMO_LUNCH, lat: 35.058689, lng: 138.960966 },
    });
    await tx.spot.update({ where: { id: IDS.hansharo }, data: { orderNo: 3, visitTime: dt(11, 29), memo: MEMO_HANSHARO } });

    await tx.spot.create({
      data: {
        dayId: ichigoSpot.dayId,
        orderNo: 2,
        name: "願成就院",
        lat: 35.045674,
        lng: 138.939896,
        visitTime: dt(10, 43),
        stayDurationMin: 35,
        memo: MEMO_GANJOJUIN,
        transitLegs: { create: { orderNo: 1, transitMode: "car", transitDurationMin: 13 } },
      },
    });

    await tx.spot.update({ where: { id: IDS.ichigo }, data: { stayDurationMin: 60, memo: MEMO_ICHIGO } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.hansharo } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.hansharo, orderNo: 1, transitMode: "car", transitDurationMin: 11 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.lunch } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.lunch, orderNo: 1, transitMode: "car", transitDurationMin: 11 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.egawa } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.egawa, orderNo: 1, transitMode: "car", transitDurationMin: 7 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.hiruga } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.hiruga, orderNo: 1, transitMode: "car", transitDurationMin: 8 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.panorama } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.panorama, orderNo: 1, transitMode: "car", transitDurationMin: 15 } });

    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESCRIPTION } });
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
