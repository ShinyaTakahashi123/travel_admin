/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#1 近江八幡(c11e9dff)。
 * 内容確認1・法務の複数回の指摘を受けて直した最終版。
 *
 * - 1か所目: バス(分の出典なし)→タクシーに変更。近江八幡駅から日牟禮八幡宮まで歩くと
 *   routed-footで約35分かかり、内容確認1の「25分を超えるならタクシー」の基準に当たるため。
 *   タクシーはOSRM実測(車259秒)+5分=10分。理由の一文を添える
 * - 日牟禮八幡宮の藤原不比等の言い伝えは、tabi-mag.jp・jbpressいずれも旅行メディアで、
 *   公的な観光の公式・市の文化財ページでは確かめられなかったため、文章から外した
 * - 昼食: 新町通りから外し、新しいスポット「大杉町のあたりで昼食」(案内板、OSM
 *   node4469630838「大杉町」、新町通りと旧西川家住宅のほぼ中間、行って戻る形にならない
 *   場所)を作る。新町通りの滞在は見るだけの20分
 * - 西の湖(水郷めぐり): 公式サイト(元祖近江八幡水郷めぐり・近江八幡市観光公式サイト)で
 *   確かめたところ、予約のいらない定期船は4月〜11月の毎日、10時・15時の1日2回のみで、
 *   冬(12〜2月)は運航していない。もとの到着(15:17)では15時の船に間に合わないため、
 *   八幡山ロープウェー(90→70分)・旧西川家住宅(35→30分)の滞在を短縮し、14:52着に調整。
 *   最終便の都合で終わりが16:30より早くなる(決まり121行の例外)。seasonsもwinterを外す
 * - 歩きの移動3区間をrouting.openstreetmap.de/routed-footで測り直し、ceil(秒/60)に直す
 *   (八幡堀→新町通り 2→3分、旧西川家住宅→旧八幡郵便局 5→6分)
 * - タクシー2区間(旧八幡郵便局→西の湖・西の湖→近江八幡駅)に、バスの本数が少ないための
 *   利用である理由を一文で補う(決まり103行)
 * - 旧八幡郵便局は、国交省多言語観光DBで公開が土日祝日だけと確認できたため、外観を見る
 *   形に書き直し、滞在を30分→15分に短縮(曜日は本文に書かないため「中を見られる日は
 *   限られています」の言い方、法務指摘)
 * - 日牟禮八幡宮の「毎年3月の左義長まつりと4月の八幡まつりは、ともに国の選択無形民俗
 *   文化財」は、観光物産協会の公式ページ(omi8.com)で確かめたところ、指定は2つをまとめた
 *   「近江八幡の火まつり」に対するものだったため言い方を直した。「毎年」は「例年」に
 * - 西の湖のヨシ原「近畿地方でも最大級とされるおよそ109ha」は出典が見つからず削除
 *   (西の湖自体は382ha、ラムサール拡大登録の資料で確認)。ラムサール条約への登録年
 *   (2008年、平成20年、琵琶湖湿地の拡大登録)を滋賀県の資料で確認し補った
 * - 内容確認1・法務の確認を経て反映予定
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-oumi-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-oumi-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "c11e9dff-0397-486c-b42e-49c3d3b6924c";
const DAY_ID = "75c56e84-5386-4d3f-9c17-7686dbaee123";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  "dab8fab5-5dd9-4392-a83a-2be8e68d09d9": { orderNo: 1, visitTime: dt(9, 19), stayDurationMin: 30 }, // 日牟禮八幡宮
  "9e16fa57-bcee-4fbe-ab35-cbca4c378b85": { orderNo: 2, visitTime: dt(9, 53), stayDurationMin: 40 }, // かわらミュージアム
  "80af38ba-02f0-44ea-9602-24914d7355de": { orderNo: 3, visitTime: dt(10, 42), stayDurationMin: 90 }, // 八幡山ロープウェー
  "1ed846d3-0121-4376-838e-3633491f62ae": { orderNo: 4, visitTime: dt(12, 24), stayDurationMin: 35 }, // 八幡堀
  "51dc4aa3-1267-4bd7-a357-6358ba9516aa": { orderNo: 5, visitTime: dt(13, 1), stayDurationMin: 40 }, // 新町通り
  "a1ef6392-3225-41d8-af1b-bc87d4d47640": { orderNo: 6, visitTime: dt(13, 42), stayDurationMin: 35 }, // 旧西川家住宅
  "008db3c2-29e0-40f0-badb-f1b1ff7be774": { orderNo: 7, visitTime: dt(14, 22), stayDurationMin: 30 }, // 旧八幡郵便局
  "5ec12f92-a1b0-422b-924f-cd35dcfd6ccc": { orderNo: 8, visitTime: dt(15, 0), stayDurationMin: 90 }, // 西の湖
};

const HIMURE =
  "近江八幡駅でタクシーに乗り、およそ10分で日牟禮八幡宮に着きます。歩くと35分ほどかかるため、タクシーを利用します。古くからこの地に鎮座し、近江商人の信仰を集めてきた古社です。例年3月の左義長まつりと例年4月の八幡まつりは、「近江八幡の火まつり」として国の選択無形民俗文化財になっています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、歩いておよそ4分、近江八幡市立かわらミュージアムへ向かいましょう。";

const HACHIMANBORI =
  "八幡山ロープウェーから歩いておよそ12分、八幡堀に着きます。豊臣秀次が八幡山城を築いた際、外堀として開かれたと伝えられる水路で、琵琶湖水運の港としても使われ、近江商人の活躍を支えました。堀端に続く白壁の土蔵や石垣は、今も水路沿いの景観を形づくっています。堀の周辺一帯は、西の湖や円山の集落とともに、文化庁の重要文化的景観「近江八幡の水郷」の一部にもなっています。水辺の柵のない場所では、足元に気をつけましょう。この後は、歩いておよそ3分、新町通りへ向かいましょう。";

const SHINMACHI =
  "八幡堀から歩いておよそ3分、新町通りに着きます。豊臣秀次が天正13年(1585)に八幡山城の城下町を整えた際に区画されたと伝えられる通りで、白壁と格子戸が続く近江商人の本宅が軒を連ねています。平成3年(1991)、国の重要伝統的建造物群保存地区に選定されました。この後は、歩いておよそ3分、大杉町のあたりで昼食にしましょう。";

const LUNCH_OSUGICHO =
  "新町通りから歩いておよそ3分。大杉町のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、歩いておよそ3分、近江八幡市立資料館(旧西川家住宅)へ向かいましょう。";

const NISHIKAWA =
  "大杉町のあたりから歩いておよそ3分、近江八幡市立資料館の一つ、旧西川家住宅に着きます。近江商人として活躍した西川利右衛門家の住まいで、3代目の西川利右衛門が宝永3年(1706)に建てたと伝えられ、国の重要文化財に指定されています。帳場や中庭、土蔵など、近江商人の暮らしと商いの様子を間近に見ることができます。この後は、歩いておよそ6分、旧八幡郵便局へ向かいましょう。";

const YUBINKYOKU =
  "旧西川家住宅から歩いておよそ6分、旧八幡郵便局に着きます。近江八幡を拠点に活動したアメリカ出身の建築家・ヴォーリズが設計し、大正10年(1921)に完成した建物です。和風とスペイン風のコロニアル様式を組み合わせた意匠が特徴で、郵便局としての役目を終えたあと、取り壊された玄関部分は、地元のNPO法人の手で復元されました。現在はギャラリーなどに使われていますが、中を見られる日は限られています。外観の意匠を眺めましょう。公開日や時間は公式の案内で確かめましょう。この後は、バスの本数が少ないため、タクシーでおよそ8分、西の湖(水郷めぐり)へ向かいましょう。";

const NISHINOKO =
  "旧八幡郵便局からタクシーでおよそ8分、水郷めぐりの舟の乗り場に着きます。この乗り場から、予約のいらない舟に乗り、西の湖に広がるヨシ原の間を進む水路からの眺めを楽しみましょう。西の湖は、琵琶湖で最大とされる内湖で、広大なヨシ原が広がり、2008年、ラムサール条約の登録湿地(琵琶湖)に加わりました。八幡堀と同じく、文化庁の重要文化的景観「近江八幡の水郷」の一部です。この予約のいらない舟は、例年4月から11月まで運航し、冬は運航していません。出航は1日に数回だけなので、出航の時刻や運航期間は、訪れる前に公式の案内で確かめましょう。旅の締めくくりに、近江八幡らしい水辺の景色をゆっくり眺めましょう。見学を終えたら、帰りもバスの本数が少ないため、タクシーでおよそ10分の近江八幡駅へ戻り、帰路につきましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true, seasons: true } });
  console.log(`[確認] title=${it.title} status=${it.status} seasons=${it.seasons}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, dayId: true, orderNo: true, visitTime: true, stayDurationMin: true },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定8件に対し実際は${spots.length}件でした。書き込みを止めます`);
  for (const s of spots) {
    const exp = expectedBefore[s.id];
    if (s.dayId !== DAY_ID || s.orderNo !== exp.orderNo || s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stayDurationMin) {
      throw new Error(`スポット${s.id}が想定と違います(今: dayId=${s.dayId}, orderNo=${s.orderNo}, visitTime=${s.visitTime}, stay=${s.stayDurationMin})。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の8スポットの場所はすべて想定どおりです(今回で1本作成・あと9スポットに)");

  console.log("\n[予定している内容(最終便の都合で終わりが16:30より早い。決まり121行の例外)]");
  console.log(
    "Day1(9か所): 日牟禮八幡宮9:19(30分)→かわらミュージアム9:53(40分)→八幡山ロープウェー10:42(70分)→八幡堀12:04(35分)→新町通り12:42(20分)→大杉町の昼食13:05(45分)→旧西川家住宅13:53(30分)→旧八幡郵便局14:29(15分)→西の湖14:52(90分、終わり16:22)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    // 1. orderNoを後ろから詰める(8→9,7→8,6→7)。6を空けて新規スポットを入れる
    await tx.spot.update({ where: { id: "5ec12f92-a1b0-422b-924f-cd35dcfd6ccc" }, data: { orderNo: 9 } }); // 西の湖
    await tx.spot.update({ where: { id: "008db3c2-29e0-40f0-badb-f1b1ff7be774" }, data: { orderNo: 8 } }); // 旧八幡郵便局
    await tx.spot.update({ where: { id: "a1ef6392-3225-41d8-af1b-bc87d4d47640" }, data: { orderNo: 7 } }); // 旧西川家住宅

    // 2. 内容・時刻の更新
    await tx.spot.update({ where: { id: "dab8fab5-5dd9-4392-a83a-2be8e68d09d9" }, data: { memo: HIMURE } });
    await tx.spot.update({ where: { id: "80af38ba-02f0-44ea-9602-24914d7355de" }, data: { stayDurationMin: 70 } }); // 八幡山ロープウェー(90→70)
    await tx.spot.update({ where: { id: "1ed846d3-0121-4376-838e-3633491f62ae" }, data: { visitTime: dt(12, 4), memo: HACHIMANBORI } }); // 八幡堀
    await tx.spot.update({ where: { id: "51dc4aa3-1267-4bd7-a357-6358ba9516aa" }, data: { visitTime: dt(12, 42), stayDurationMin: 20, memo: SHINMACHI } });
    await tx.spot.update({ where: { id: "a1ef6392-3225-41d8-af1b-bc87d4d47640" }, data: { visitTime: dt(13, 53), stayDurationMin: 30, memo: NISHIKAWA } }); // 旧西川家住宅(35→30)
    await tx.spot.update({ where: { id: "008db3c2-29e0-40f0-badb-f1b1ff7be774" }, data: { visitTime: dt(14, 29), stayDurationMin: 15, memo: YUBINKYOKU } });
    await tx.spot.update({ where: { id: "5ec12f92-a1b0-422b-924f-cd35dcfd6ccc" }, data: { visitTime: dt(14, 52), memo: NISHINOKO } });
    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { seasons: ["spring", "summer", "autumn"] } }); // 西の湖の定期船が冬運航なしのため冬を外す

    // 3. 新規スポット「大杉町のあたりで昼食」(orderNo6、案内板node4469630838)
    const newLunch = await tx.spot.create({
      data: {
        dayId: DAY_ID,
        orderNo: 6,
        name: "大杉町のあたりで昼食",
        lat: 35.1395038,
        lng: 136.0892116,
        visitTime: dt(13, 5),
        stayDurationMin: 45,
        memo: LUNCH_OSUGICHO,
      },
    });

    // 4. transitLegsを作り直す(各スポット1件のみのため、削除してから作る)
    await tx.spotTransitLeg.deleteMany({ where: { spotId: { in: ["1ed846d3-0121-4376-838e-3633491f62ae", "51dc4aa3-1267-4bd7-a357-6358ba9516aa", "a1ef6392-3225-41d8-af1b-bc87d4d47640", "008db3c2-29e0-40f0-badb-f1b1ff7be774"] } } });
    const legFixes: { spotId: string; mode: "walk" | "taxi"; min: number }[] = [
      { spotId: "1ed846d3-0121-4376-838e-3633491f62ae", mode: "walk", min: 12 }, // 八幡山ロープウェー→八幡堀(変更なし、再作成のみ)
      { spotId: "51dc4aa3-1267-4bd7-a357-6358ba9516aa", mode: "walk", min: 3 }, // 八幡堀→新町通り
      { spotId: newLunch.id, mode: "walk", min: 3 }, // 新町通り→大杉町
      { spotId: "a1ef6392-3225-41d8-af1b-bc87d4d47640", mode: "walk", min: 3 }, // 大杉町→旧西川家住宅
      { spotId: "008db3c2-29e0-40f0-badb-f1b1ff7be774", mode: "walk", min: 6 }, // 旧西川家住宅→旧八幡郵便局
    ];
    for (const l of legFixes) {
      await tx.spotTransitLeg.create({ data: { spotId: l.spotId, orderNo: 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null } });
    }
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
