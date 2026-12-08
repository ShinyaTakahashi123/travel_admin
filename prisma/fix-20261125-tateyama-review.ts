/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#12 館山いちご狩り(57126c5e)。
 * 第一版(sha c83c7f72)は内容確認2・法務2の指摘で6点ほど残り、第二版(sha 8fa4f7f3)でも
 * さらに数点残り、今回が第三版。
 *
 * 【第三版での直し(内容確認2・法務2 2026-11-25指摘に対応)】
 * - 渚の博物館の「観覧は無料です」「月曜日(祝日の場合は翌平日)が休館日」は、お金の言葉
 *   (決まり228)・曜日(決まり227)にあたるため削除し、「休館日は、公式の案内で確かめましょう」
 *   に差し替え
 * - 安房神社の「忌部氏の祖神・」は出典が日本語版Wikipediaだけのため削除(「天太玉命を主祭神
 *   として祀ります」のみ残す)
 * - 那古寺: 「養老元年(717)の創建」は那古寺公式サイト(https://www.nagoji.com/ 、
 *   https://www.nagoji.com/kannnonndou.html 等)で確認できなかったため削除。
 *   「千手観音を本尊とする真言宗智山派の寺院」は公式サイト(https://www.nagoji.com/)
 *   「千手観音を本尊とする真言宗智山派の寺院。古来より多くの巡礼者を迎えてきました。」で、
 *   「坂東三十三観音第三十三番結願寺」は公式サイト(https://www.nagoji.com/sacredplace.html)
 *   「坂東三十三観音霊場　第三十三番　結願所。」で、それぞれ文字どおりの引用を確認
 * - 大福寺の「平安時代中ごろ」は、館山市公式サイト(市指定文化財ページ、
 *   https://www.city.tateyama.chiba.jp/syougaigaku/page100215.html)の「平安時代中頃の
 *   様式が窺えますが、全体の痛みがひどいため、制作年代を確定することはできません」が
 *   出典のため残すが、法務2指摘によりさらにぼかし「平安時代中ごろの様式が見られるとされて
 *   いますが、傷みが大きく、制作年代は確定していません」に調整
 * - 昼食・渚の博物館の「渚の駅たてやま」の名前は、道の駅にあたる施設の名前(企画運営
 *   2026-11-06「道の駅を昼食の場所の名前にしない」決め)にあたると法務2が判断したため、
 *   地名「館山港のあたり」に差し替え(点はバス停node 9350958227のまま変更なし)
 * - 説明文の順番を、実際の順(昼食→渚の博物館→那古寺)に合わせて直した
 *
 * 【第二版での直し(内容確認2・法務2 2026-11-25指摘に対応)】
 * - 昼食45分(決まり)に戻し、終わりが16:20相当まで早まった分、決まり85「足りなければ実在の
 *   行き先を足す」に従い、渚の駅たてやま内の実在の施設「渚の博物館」(館山市立博物館の分館、
 *   観覧無料、月曜休館)を新しい行き先として追加(昼食の直後、昼食と同じ場所の近く)。
 *   重要有形民俗文化財「房総半島の漁撈用具」等を所蔵。館山市公式サイト
 *   (https://www.city.tateyama.chiba.jp/hakubutukan/page020599.html)で確認
 * - 安房神社→洲崎灯台: measure-route.tsの表示(13.0分)は四捨五入されており、実際は781.4秒
 *   (13.02分)でceil(13.02)=14、+5=19分(18分ではなく19分、内容確認2指摘)
 * - 昼食の点: 「渚の駅たてやま」という名前そのもののOSMバス停(node 9350958227、
 *   highway=bus_stop、34.989238,139.854786)が実在したため、これを使う(店の点ではなく、
 *   決まり382の1番目「バス停」にあたる。バス停自体が施設名を含むのは一般的なことのため、
 *   #10那須・#11伊豆長岡の「店名を使わない」指摘とは別枠と判断)。新設の渚の博物館は、
 *   公共施設(観覧無料の市立博物館)のため、その名前自体を行き先にしてよい(OSM node
 *   1420729468、tourism=museum、34.989723,139.854934)
 * - いちご狩りセンター: 「千葉県内でも大きな」という比べる言い方は、出典が見つからなかった
 *   ため削除。開催期間を「例年1月ごろから5月ごろ」の形に(複数の観光情報サイトで一致、
 *   JA安房運営のため単独の公式サイトは見つからず)。重なっていた2つの確かめの一言を1つに
 *   まとめた。滞在70分→50分(30分食べ放題+受付・移動の見積もり、#10・#11と同じ考え方)
 * - 館山城: 天正8年(1580)築城・天守台等未発掘・犬山城を手本、の3点は、館山市公式サイト・
 *   城山公園公式サイト(tateyamacastle.jp)のいずれでも確認できなかったため本文から削除
 *   (出典のない事実は書けない、法務2指摘)。昭和57年開館は城山公園公式サイトで確認済み
 *   (前版から変更なし)
 * - 洲崎灯台: 文化庁文化遺産オンライン(https://online.bunka.go.jp/heritages/detail/263702)で
 *   確認し直した。「指定」→「登録」に修正(登録有形文化財は「登録」、法務2指摘)。
 *   「房総半島の最西端」「房総半島南部で最も西」は同ページの表現と異なるため、同ページの
 *   「房総半島南西端に位置し」に修正。「初期の鉄筋コンクリート造灯台としても価値がある」も
 *   同ページで確認。崖の上のため、安全の一言(法務2指定の文言)を追加
 * - 大福寺(崖観音): 館山市公式サイトの市指定文化財ページ
 *   (https://www.city.tateyama.chiba.jp/syougaigaku/page100215.html)で確認し直した。
 *   「養老元年(717)・行基」の特定は同ページで確認できなかったため、同ページの「寺伝では、
 *   漁民の海上安全と豊漁を祈願するために作られたとされています」に合わせた言い方に修正。
 *   「承応2年の火災」は前版で既に削除済み。「平安時代中ごろ」は同ページの「平安時代中頃の
 *   様式が窺えますが、全体の痛みがひどいため、制作年代を確定することはできません」に
 *   合わせて断定しない言い方に修正。昭和45年(1970)市指定も追記
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-tateyama-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-tateyama-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "57126c5e-52ef-4b79-b3ff-1216c57bb7d8";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const IDS = {
  ichigo: "7aa28c11-019e-44bb-a001-6c8e34e470b4",
  castle: "a7868fe3-196b-4d4a-b131-40334edc93d0",
  lunch: "8486d830-962a-4b4c-b042-f00adc484177",
  nagoji: "66011aad-e40c-412d-8034-60723dc1d1dd",
  daifukuji: "f6e45745-2522-4979-b3ed-de41c9ea5c2a",
  awajinja: "03a9f984-2700-44e4-86ae-57b7b6da726b",
  lighthouse: "bab398ab-31bf-4ef9-92c9-53d6afea4413",
};

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  [IDS.ichigo]: { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 70 },
  [IDS.castle]: { orderNo: 2, visitTime: dt(10, 50), stayDurationMin: 60 },
  [IDS.lunch]: { orderNo: 3, visitTime: dt(11, 55), stayDurationMin: 60 },
  [IDS.nagoji]: { orderNo: 4, visitTime: dt(13, 5), stayDurationMin: 45 },
  [IDS.daifukuji]: { orderNo: 5, visitTime: dt(13, 55), stayDurationMin: 30 },
  [IDS.awajinja]: { orderNo: 6, visitTime: dt(14, 50), stayDurationMin: 40 },
  [IDS.lighthouse]: { orderNo: 7, visitTime: dt(15, 50), stayDurationMin: 40 },
};

const expectedLegs: Record<string, { mode: string; min: number }> = {
  [IDS.castle]: { mode: "car", min: 10 },
  [IDS.lunch]: { mode: "car", min: 5 },
  [IDS.nagoji]: { mode: "car", min: 10 },
  [IDS.daifukuji]: { mode: "car", min: 5 },
  [IDS.awajinja]: { mode: "car", min: 25 },
  [IDS.lighthouse]: { mode: "car", min: 20 },
};

const PARKING_NOTE = "車で行くときは、停められる場所を公式の案内で確かめましょう。";

const MEMO_ICHIGO =
  "館山駅に9時すぎごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約9分、館山いちご狩りセンターに着きます。いくつかのいちご農園が集まった観光いちご園です。園によって栽培する品種が異なります。いちご狩りは時間が決まっているので、公式サイトで確かめましょう。開催期間は例年1月ごろから5月ごろまでですが、年によって変わるため、訪れる前に公式サイトで確かめましょう。駐車場があるので、車を停めて向かいましょう。いちご狩りは、この観光農園の中だけにしましょう。観光農園以外の畑には入らないようにしましょう。この後は、車で約12分、館山城へ向かいます。";

const MEMO_CASTLE =
  `館山いちご狩りセンターから、車で約12分、館山城(八犬伝博物館)に着きます。戦国大名・里見氏の居城跡に建つ城山公園にある、三層四階の天守閣形式の資料館です。昭和57年(1982)に開館し、内部は「八犬伝博物館」として、里見氏を題材にした滝沢馬琴の読本『南総里見八犬伝』の版本や錦絵などを展示しています。天守からは館山湾を一望できます。${PARKING_NOTE}この後は、車で約10分、館山港のあたりへ向かい、昼食をとります。`;

const MEMO_LUNCH =
  "館山城から、車で約10分、館山港のあたりで昼食をとります。レストランや市場があります。出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。食事を終えたら、歩いて約2分、渚の博物館へ向かいます。";

const MEMO_NAGISA_MUSEUM =
  "館山港のあたりから、歩いて約2分、渚の博物館に着きます。重要有形民俗文化財「房総半島の漁撈用具」や、千葉県指定有形民俗文化財「房総半島の万祝及び製作関連資料」を中心に、房総の漁業にまつわる文化や漁師の暮らしを紹介する博物館です。休館日は、公式の案内で確かめましょう。この後は、車で約12分、那古寺へ向かいます。";

const MEMO_NAGOJI =
  `渚の博物館から、車で約12分、那古寺に着きます。千手観音を本尊とする真言宗智山派の寺院です。坂東三十三観音めぐりの、最後を締めくくる第三十三番・結願寺として知られています。多宝塔は江戸時代中期に建てられたもので、内部中央の宝塔に多宝如来と釈迦如来が安置されています(内部の拝観はできません)。那古山の中腹に位置し、境内からは館山湾を見渡すことができます。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。${PARKING_NOTE}この後は、車で約8分、大福寺へ向かいます。`;

const MEMO_DAIFUKUJI =
  `那古寺から、車で約8分、大福寺に着きます。崖の中腹に建つ舞台造りのお堂で、地元では「崖観音」の名で親しまれています。寺伝では、漁民の海上安全と豊漁を祈願するために、岩肌に十一面観世音菩薩像が彫られたのが始まりとされています。平安時代中ごろの様式が見られるとされていますが、傷みが大きく、制作年代は確定していません。昭和45年(1970)、館山市の有形文化財に指定されました。お堂からは館山湾を見渡すことができます。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。${PARKING_NOTE}この後は、車で約20分、安房神社へ向かいます。`;

const MEMO_AWAJINJA =
  `大福寺から、車で約20分、安房神社に着きます。安房国の一宮とされる神社で、天太玉命を主祭神として祀ります。境内には、天富命を祀る下の宮もあります。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。${PARKING_NOTE}この後は、車で約19分、洲崎灯台へ向かいます。`;

const MEMO_LIGHTHOUSE =
  `安房神社から、車で約19分、洲崎灯台に着きます。大正8年(1919)に初めて灯台がともった、房総半島南西端に立つ灯台です。初期の鉄筋コンクリート造灯台としても価値があるとされ、国の登録有形文化財に登録されています。東京湾の入口を見渡す眺めが広がります。柵の外に出たり崖に近づいたりしないようにしましょう。${PARKING_NOTE}見学が終わったら、車で約19分、館山駅へ戻り、レンタカーを返しましょう。`;

const NEW_DESCRIPTION =
  "館山駅でレンタカーを借りてめぐる日帰りプランです。いくつかの農園が集まる観光いちご園でいちご狩りを楽しんだあと、戦国大名・里見氏の居城跡に建つ館山城(八犬伝博物館)をめぐります。昼食をとったら、館山の漁業の歴史を紹介する渚の博物館、坂東三十三観音の結願寺・那古寺、崖の中腹に建つ大福寺(崖観音)、安房国の一宮とされる安房神社、房総半島南西端にある洲崎灯台をめぐります。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, orderNo: true, visitTime: true, stayDurationMin: true, transitLegs: { orderBy: { orderNo: "asc" } } },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定7件に対し実際は${spots.length}件でした。書き込みを止めます`);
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
  console.log("[OK] 直す前の7スポット・区間はすべて想定どおりです");

  console.log("\n[予定している内容]");
  console.log(
    "Day1(8か所): いちご狩りセンター9:30(50分)→館山城10:32(60分)→館山港のあたりで昼食11:42(45分)→渚の博物館12:29(30分、新規)→那古寺13:11(45分)→大福寺14:04(30分)→安房神社14:54(40分)→洲崎灯台15:53(40分、終わり16:33)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  const lunchSpot = await prisma.spot.findUniqueOrThrow({ where: { id: IDS.lunch }, select: { dayId: true } });

  await prisma.$transaction(async (tx) => {
    // orderNoを大きい番号から先にずらす(unique制約を避けるため)
    await tx.spot.update({ where: { id: IDS.lighthouse }, data: { orderNo: 8, visitTime: dt(15, 53), memo: MEMO_LIGHTHOUSE } });
    await tx.spot.update({ where: { id: IDS.awajinja }, data: { orderNo: 7, visitTime: dt(14, 54), memo: MEMO_AWAJINJA } });
    await tx.spot.update({ where: { id: IDS.daifukuji }, data: { orderNo: 6, visitTime: dt(14, 4), memo: MEMO_DAIFUKUJI } });
    await tx.spot.update({ where: { id: IDS.nagoji }, data: { orderNo: 5, visitTime: dt(13, 11), memo: MEMO_NAGOJI } });

    await tx.spot.create({
      data: {
        dayId: lunchSpot.dayId,
        orderNo: 4,
        name: "渚の博物館",
        lat: 34.989723,
        lng: 139.854934,
        visitTime: dt(12, 29),
        stayDurationMin: 30,
        memo: MEMO_NAGISA_MUSEUM,
        transitLegs: { create: { orderNo: 1, transitMode: "walk", transitDurationMin: 2 } },
      },
    });

    await tx.spot.update({
      where: { id: IDS.lunch },
      data: { name: "館山港のあたりで昼食", visitTime: dt(11, 42), stayDurationMin: 45, memo: MEMO_LUNCH, lat: 34.989238, lng: 139.854786 },
    });
    await tx.spot.update({ where: { id: IDS.castle }, data: { visitTime: dt(10, 32), memo: MEMO_CASTLE } });
    await tx.spot.update({ where: { id: IDS.ichigo }, data: { stayDurationMin: 50, memo: MEMO_ICHIGO } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.castle } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.castle, orderNo: 1, transitMode: "car", transitDurationMin: 12 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.lunch } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.lunch, orderNo: 1, transitMode: "car", transitDurationMin: 10 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.nagoji } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.nagoji, orderNo: 1, transitMode: "car", transitDurationMin: 12 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.daifukuji } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.daifukuji, orderNo: 1, transitMode: "car", transitDurationMin: 8 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.awajinja } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.awajinja, orderNo: 1, transitMode: "car", transitDurationMin: 20 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.lighthouse } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.lighthouse, orderNo: 1, transitMode: "car", transitDurationMin: 19 } });

    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESCRIPTION } });
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
