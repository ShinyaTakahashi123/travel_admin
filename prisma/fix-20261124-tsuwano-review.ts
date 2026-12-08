/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#3 津和野(cf2d028e)。
 *
 * - 歩き4区間をrouting.openstreetmap.de/routed-footで測り直し、ceil(秒/60)に直す
 *   (津和野城跡→弥栄神社 10→11分、弥栄神社→殿町通り 7→8分、藩校養老館→津和野町郷土館
 *   2→3分、津和野町郷土館→カトリック津和野教会 4→5分)。残り3区間(津和野駅→太皷谷稲成
 *   神社18分、太皷谷稲成神社→森鴎外記念館18分、森鴎外記念館→津和野城跡11分、殿町通り→
 *   藩校養老館5分、カトリック津和野教会→津和野駅10分)はもとから合っていた
 * - 森鴎外記念館の「独立した鴎外の専門の記念館としては世界で初めてのものとされています」は
 *   出典が見つからず削除
 * - 津和野城跡の「元亨4年(1324)に完成したと伝えられる」の具体的な年と、「貞享3年(1686)の
 *   落雷で三重の天守を焼失し、以後は再建されませんでした」は出典が見つからず削除(築城・
 *   坂崎直盛の改修・亀井氏の居城・一城別郭などのほかの事実は文化遺産オンラインで確認できた
 *   ため変更なし)
 * - 森鴎外記念館・藩校養老館・津和野町郷土館に「休館日は、公式の案内で確かめましょう」を追加
 * - 殿町通りの点(多胡家表門、OSM node5435044882とほぼ同じ)は店の点でないため変更なし
 * - 内容確認1・法務の確認を経て反映予定
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-tsuwano-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-tsuwano-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "cf2d028e-098e-46e2-937e-5eea3f98805a";
const DAY_ID = "df596505-3f3e-4417-9da3-ef2f60f95849";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  "f2931912-cbf6-44fd-a980-ea59b0fdb1c2": { orderNo: 1, visitTime: dt(9, 0), stayDurationMin: 45 }, // 太皷谷稲成神社
  "024bc965-4a81-4e91-95cf-6f873bec15de": { orderNo: 2, visitTime: dt(10, 3), stayDurationMin: 40 }, // 森鴎外記念館
  "dc190f08-92fb-485c-a957-8e155f962d89": { orderNo: 3, visitTime: dt(10, 54), stayDurationMin: 95 }, // 津和野城跡
  "774e4003-d500-464a-8c63-e16ce4d2021a": { orderNo: 4, visitTime: dt(12, 39), stayDurationMin: 30 }, // 弥栄神社
  "0b91ae0d-85f0-4efc-8671-2f3a8c1a017e": { orderNo: 5, visitTime: dt(13, 16), stayDurationMin: 70 }, // 殿町通り
  "27572433-5c63-44e7-93c2-69533bf35868": { orderNo: 6, visitTime: dt(14, 31), stayDurationMin: 25 }, // 藩校養老館
  "87a91070-51e6-44c6-9bc4-a317141dfdb9": { orderNo: 7, visitTime: dt(14, 58), stayDurationMin: 60 }, // 津和野町郷土館
  "a90f1705-b695-45d9-98f4-6d1093840a25": { orderNo: 8, visitTime: dt(16, 2), stayDurationMin: 30 }, // カトリック津和野教会
};

const TAIKODANI =
  "山口線の津和野駅から歩いておよそ18分、太皷谷稲成神社に着きます。安永2年(1773)、津和野藩7代藩主・亀井矩貞が、城と領民の安穏を願って京都の伏見稲荷から神霊を迎えたのが始まりと伝えられ、宇迦之御魂神と伊弉冉尊の2柱を祭神としています。「稲荷」でなく「稲成」と表記するのは、願いごとがかなう「成就」の意味を込めたためと伝えられ、日本五大稲荷のひとつとされています。山の斜面に連なる約1,000基の朱の鳥居をくぐって参道を登ると、津和野の町並みを見下ろす高台の社殿に着きます。江戸時代は藩主一族だけが参拝を許された社でしたが、廃藩後に一般の参拝ができるようになりました。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。見学を終えたら、歩いておよそ18分、森鴎外記念館へ向かいましょう。";

const MORIOGAI =
  "太皷谷稲成神社から歩いておよそ18分、森鴎外記念館に着きます。文久2年(1862)、津和野に生まれた文豪・森鴎外の生涯と作品を、映像や写真パネル、遺品などの資料で紹介する記念館です。南側には、鴎外が生まれてから10歳で上京するまで過ごした旧宅が隣接し、記念館の展示の一部として公開されています。鴎外は東京大学医学部を卒業後、軍医として日清・日露の両戦争に従軍する一方、「雁」や「青年」などの作品で、夏目漱石と並び称される文豪としての地位を築き、晩年には「渋江抽斎」などの史伝という新しい分野を切り開きました。休館日は、公式の案内で確かめましょう。見学を終えたら、歩いておよそ11分、津和野城跡(観光リフト乗り場)へ向かいましょう。";

const TSUWANOJO =
  "森鴎外記念館から歩いておよそ11分、津和野城跡の観光リフト乗り場に着きます。鎌倉時代末、地頭の吉見頼行が築城を始め、子の頼直の代に完成したと伝えられる山城で、当初は一本松城、のちに三本松城と呼ばれました。江戸時代初めには坂崎直盛が近世城郭として大改修し、元和3年(1617)からは亀井氏の居城として明治維新まで続きました。霊亀山に本丸と出丸(織部丸)を構える「一城別郭」の山城で、中世と近世、両方の山城の遺構が同じ場所に残っています。観光リフトで山腹まで登り、歩いて本丸跡を目指すと、山麓から標高差およそ200mの高台に、随所で高石垣を見ることができます。リフトは、冬の点検期間や荒天のときに運休することがあるので、運行日や時間は公式の案内で確かめましょう。石垣のふちには近づかず、足元に気をつけて見学しましょう。国指定史跡で、日本100名城のひとつにも選ばれています。見学を終えたら、歩いておよそ11分、弥栄神社へ向かいましょう。";

const YASAKA_TSUWANO =
  "津和野城跡から歩いておよそ11分、弥栄神社に着きます。例年7月の祭礼で奉納される「鷺舞」で知られる神社です。京都の祇園会で演じられていた鷺舞が室町時代に山口の祇園会へ伝わり、さらにこの弥栄神社の祭礼にも伝えられたとされ、一度途絶えたのち、江戸時代初めに改めて京都から伝え直されて今に受け継がれています。白い羽根を負い、鷺の頭をかたどった被り物をつけた舞人が、棒振りや羯鼓、笛、太鼓とともに練り歩き、向かい合う雌雄の鷺が羽根を広げて舞う姿が特徴です。国の重要無形民俗文化財に指定され、令和4年(2022)には「風流踊」のひとつとしてユネスコ無形文化遺産の代表一覧表にも記載されました。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。見学を終えたら、歩いておよそ8分、殿町通りへ向かいましょう。";

const TONOMACHI =
  "弥栄神社から歩いておよそ8分、殿町通りに着きます。かつて武家屋敷が立ち並んだ城下町の通りで、津和野藩の筆頭家老を務めた多胡家の表門をはじめ、史跡が通りに沿って残っています。土塀沿いの掘割には大小さまざまな鯉が泳ぎ、餌をやることもできます。初夏には掘割沿いの花菖蒲が、秋には銀杏が通りを彩ります。このあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。見学を終えたら、歩いておよそ5分、藩校養老館へ向かいましょう。";

const YORO_KAN =
  "殿町通りから歩いておよそ5分、藩校養老館に着きます。江戸時代の津和野藩士の学校を復元した建物で、パネルや資料の展示を通して、藩校の歴史と教育の内容、ここから巣立った人物たちを紹介しています。休館日は、公式の案内で確かめましょう。見学を終えたら、歩いておよそ3分、津和野町郷土館へ向かいましょう。";

const KYODOKAN =
  "藩校養老館から歩いておよそ3分、津和野町郷土館に着きます。大正10年(1921)、当時としては県内唯一の郷土歴史博物館として設立されたとされる資料館で、国の登録有形文化財に登録されています。吉見・坂崎・亀井の3氏にわたる津和野藩政の史料や、藩校養老館にゆかりの資料、哲学者・西周をはじめとする津和野ゆかりの先哲の遺品など、島根県指定文化財を含む数千点を収蔵・展示しています。明治初期にこの地で起きたキリシタン弾圧に関する資料も収められています。休館日は、公式の案内で確かめましょう。見学を終えたら、歩いておよそ5分、カトリック津和野教会へ向かいましょう。";

const KYOKAI =
  "津和野町郷土館から歩いておよそ5分、カトリック津和野教会に着きます。昭和6年(1931)に建てられたゴシック様式の教会で、畳敷きの礼拝堂に差し込む、色とりどりのステンドグラスの光が印象的です。隣接する乙女峠の展示室では、明治初期にこの地へ送られたキリシタンたちの受難を伝える資料を見学できます。慰霊の場でもあり、今も祈りが続く場所ですので、静かに、敬意をもって見学・お参りしましょう。見学を終えたら、歩いておよそ10分の津和野駅へ戻りましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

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
  console.log("[OK] 直す前の8スポットの場所はすべて想定どおりです(作成・削除なし)");

  console.log("\n[予定している内容]");
  console.log(
    "Day1(8か所): 太皷谷稲成神社9:00(45分)→森鴎外記念館10:03(40分)→津和野城跡10:54(95分)→弥栄神社12:40(30分)→殿町通り13:18(70分)→藩校養老館14:33(25分)→津和野町郷土館15:01(60分)→カトリック津和野教会16:06(30分、終わり16:36)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: "f2931912-cbf6-44fd-a980-ea59b0fdb1c2" }, data: { memo: TAIKODANI } });
    await tx.spot.update({ where: { id: "024bc965-4a81-4e91-95cf-6f873bec15de" }, data: { memo: MORIOGAI } });
    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { seasons: ["spring", "summer", "autumn"] } }); // 津和野城跡の観光リフトが冬の平日に運休するためwinterを除外
    await tx.spot.update({ where: { id: "dc190f08-92fb-485c-a957-8e155f962d89" }, data: { memo: TSUWANOJO } });
    await tx.spot.update({ where: { id: "774e4003-d500-464a-8c63-e16ce4d2021a" }, data: { visitTime: dt(12, 40), memo: YASAKA_TSUWANO } });
    await tx.spot.update({ where: { id: "0b91ae0d-85f0-4efc-8671-2f3a8c1a017e" }, data: { visitTime: dt(13, 18), memo: TONOMACHI } });
    await tx.spot.update({ where: { id: "27572433-5c63-44e7-93c2-69533bf35868" }, data: { visitTime: dt(14, 33), memo: YORO_KAN } });
    await tx.spot.update({ where: { id: "87a91070-51e6-44c6-9bc4-a317141dfdb9" }, data: { visitTime: dt(15, 1), memo: KYODOKAN } });
    await tx.spot.update({ where: { id: "a90f1705-b695-45d9-98f4-6d1093840a25" }, data: { visitTime: dt(16, 6), memo: KYOKAI } });

    await tx.spotTransitLeg.deleteMany({
      where: { spotId: { in: ["774e4003-d500-464a-8c63-e16ce4d2021a", "0b91ae0d-85f0-4efc-8671-2f3a8c1a017e", "27572433-5c63-44e7-93c2-69533bf35868", "87a91070-51e6-44c6-9bc4-a317141dfdb9"] } },
    });
    const legFixes: { spotId: string; min: number }[] = [
      { spotId: "774e4003-d500-464a-8c63-e16ce4d2021a", min: 11 }, // 津和野城跡→弥栄神社
      { spotId: "0b91ae0d-85f0-4efc-8671-2f3a8c1a017e", min: 8 }, // 弥栄神社→殿町通り
      { spotId: "27572433-5c63-44e7-93c2-69533bf35868", min: 5 }, // 殿町通り→藩校養老館(変更なし、再作成のみ)
      { spotId: "87a91070-51e6-44c6-9bc4-a317141dfdb9", min: 3 }, // 藩校養老館→津和野町郷土館
    ];
    for (const l of legFixes) {
      await tx.spotTransitLeg.create({ data: { spotId: l.spotId, orderNo: 1, transitMode: "walk", transitDurationMin: l.min, transitLine: null } });
    }
    await tx.spotTransitLeg.deleteMany({ where: { spotId: "a90f1705-b695-45d9-98f4-6d1093840a25" } });
    await tx.spotTransitLeg.create({ data: { spotId: "a90f1705-b695-45d9-98f4-6d1093840a25", orderNo: 1, transitMode: "walk", transitDurationMin: 5, transitLine: null } }); // 津和野町郷土館→カトリック津和野教会
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
