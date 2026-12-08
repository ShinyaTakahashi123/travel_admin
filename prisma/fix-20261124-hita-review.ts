/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#2 日田(597de6fa)。
 * 内容確認2・法務2の指摘を受けた最終版(前のfix-20261124-hita-review.tsを置き換える)。
 *
 * - 説明文「バスで小鹿田焼の里まで足を延ばします」→「車で」(企画運営・内容確認2・法務2で
 *   決定。平日のみ運行のバスだと土日に使えなくなるため)
 * - 1か所目: 「日田駅から歩いておよそ13分」→「JR久大本線の日田駅から歩いておよそ13分」
 *   (決まり73行、会社名でなく路線名)
 * - 月隈公園「日田代官の居城になった」「あやめ園」「横穴群」は日田市公式(city.hita.oita.jp)
 *   で確認できたため変更なし。横穴群に、墓のまわりで静かに過ごす一文(決まり267行)を追加
 * - 豆田八坂神社: 日田市公式で「隈地区の隈八坂神社、豆田地区の豆田八坂神社、竹田地区の
 *   若宮神社」と確認。もとの「3地区それぞれの八坂(若宮)神社」は誤りで、竹田は若宮神社の
 *   ため言い方を直す。点はnode920627853の中心(33.329243)に0.5mそろえる
 * - 廣瀬資料館: 長期休館していた記録があり、今開いているか確認できなかったため、
 *   「長く修復のため休館していた時期があるので、見学できるかどうかは、訪れる前に公式の
 *   案内で確かめましょう」に直す。出典のない「日本遺産にも認定」の一文は削除
 * - 昼食: 「豆田の辻公園」(40分)を昼食の行き先から外し、同じスポットの行を「御幸橋のあたり
 *   で昼食」(バス停、OSM node3920493788「日田バス　御幸橋」。名前はメモに書かない)に
 *   作り直す。豆田町内に食事処・カフェ等があることはOSM・観光協会の案内で確認済み
 * - 小鹿田焼の里: 点(33.427633,130.911168)がOSM・地理院の名前つき地物と合わず、
 *   近くの名前つきの通り「宝珠山日田線」の上の点(node11758595674、19.6mしか違わない)に
 *   直す。「一子相伝」「登り窯を共同で使う」は日田市公式で確認できず、「男子一人が窯を
 *   受け継ぐ習わし」の確認できた言い方に直す。「平成8年(1996)」の年は出典が見つからず削除。
 *   滞在は100分→75分(決まり91行。陶芸館は9:00〜17:00開館・水曜休みを日田市公式で確認、
 *   75分でも閉館前に見学できる)。駐車場所を確かめる一文、レンタカー返却が店の閉まる
 *   時刻を過ぎないか確かめる一文を追加
 * - 咸宜園跡の開窯年(すでに別件)ではなく、「全国から5,000人を超える門下生」「近世最大規模」
 *   「昭和7年の史跡指定」「平成27年の日本遺産認定」は出典が確かめられず、「全国各地から
 *   多くの門下生が集まった私塾として知られています」のみに直す
 * - 5つの資料館・会館に「休館日は、公式の案内で確かめましょう」を追加
 * - 内容確認2・法務2の確認を経て反映予定
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-hita-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-hita-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "597de6fa-205e-48ac-b805-558c50b5a069";
const DAY_ID = "05894def-b1cd-4c5a-be00-d9c4b2fe42f9";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  "de3ed8a8-9ff9-4b4d-a33c-2ed364c8f413": { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 45 }, // 咸宜園跡
  "24357aea-ca56-4db3-9a0e-e68884c811de": { orderNo: 2, visitTime: dt(10, 33), stayDurationMin: 35 }, // 月隈公園
  "decf0bef-0b37-4773-9720-46dab6b35ddb": { orderNo: 3, visitTime: dt(11, 17), stayDurationMin: 15 }, // 豆田八坂神社
  "f75780f6-dd3e-4f55-a76a-4e70937651b5": { orderNo: 4, visitTime: dt(11, 39), stayDurationMin: 35 }, // 廣瀬資料館
  "40c4da55-11fb-4e9c-bbea-d7ffabd99982": { orderNo: 5, visitTime: dt(12, 16), stayDurationMin: 25 }, // 天領日田歴史資料館
  "0591f496-fcde-4fe6-aac1-1918be57b2b5": { orderNo: 6, visitTime: dt(12, 47), stayDurationMin: 40 }, // 豆田の辻公園
  "07cd61d2-18f0-49b3-b54b-95045274f507": { orderNo: 7, visitTime: dt(13, 52), stayDurationMin: 35 }, // 日田祇園山鉾会館
  "234d1263-12c4-43ca-bf3a-5254a1d7dc82": { orderNo: 8, visitTime: dt(15, 18), stayDurationMin: 100 }, // 小鹿田焼の里
};

const BEFORE_DESC =
  "大分県日田市の史跡・咸宜園跡や、天領時代の面影が残る豆田町をめぐる日帰りプラン。月隈公園(永山城跡)や豆田八坂神社もあわせて訪ね、バスで小鹿田焼の里まで足を延ばします。";
const AFTER_DESC =
  "大分県日田市の史跡・咸宜園跡や、天領時代の面影が残る豆田町をめぐる日帰りプラン。月隈公園(永山城跡)や豆田八坂神社もあわせて訪ね、車で小鹿田焼の里まで足を延ばします。";

const KANGIEN =
  "JR久大本線の日田駅から歩いておよそ13分、咸宜園跡に着きます。儒学者の廣瀬淡窓が文化14年(1817)に開いた私塾、咸宜園の跡地で、ここで多くの門下生を育てました。入門時に年齢・学歴・身分を奪う「三奪法」により、すべての門下生を平等に教育し、生徒の成績を19階級に分けて公表する「月旦評」と呼ぶ評価法を取り入れていました。昭和7年(1932)7月23日、史跡に指定されました。併設の資料館で、咸宜園の歴史をより詳しく知ることもできます。休館日は、公式の案内で確かめましょう。この後は、歩いておよそ18分、月隈公園へ向かいましょう。";

const TSUKIKUMA =
  "咸宜園跡から歩いておよそ18分、月隈公園に着きます。慶長年間(1596〜1615)に小川壱岐守が永山城を築いたと伝えられ、江戸幕府の時代には日田代官の居城になった場所で、今は石垣と堀の一部が残っています。園内には遊歩道やあやめ園、あずまやなどが整備され、石垣と白壁、堀、桜が調和した景観が特徴です。山上の月隈神社へ続く坂道沿いには、古墳時代の墳墓と考えられる横穴群も見られます。横穴群のまわりでは、静かに過ごしましょう。この後は、歩いておよそ9分、豆田八坂神社へ向かいましょう。";

const YASAKA =
  "月隈公園から歩いておよそ9分、豆田八坂神社に着きます。日田の夏を彩る日田祇園祭は、豆田・隈の八坂神社と竹田の若宮神社を中心に営まれ、ここ豆田八坂神社も、その一社です。平成28年(2016)、祭りの曳山行事はユネスコ無形文化遺産に登録され、国の重要無形民俗文化財にも指定されています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。この後は、歩いておよそ7分、廣瀬資料館へ向かいましょう。";

const HIROSE =
  "豆田八坂神社から歩いておよそ7分、廣瀬資料館に着きます。咸宜園を開いた儒学者・廣瀬淡窓の生家である廣瀬淡窓旧宅の建物の一部で、現在は「廣瀬資料館」として、文書以外の文物を公開しています。長く修復のため休館していた時期があるので、見学できるかどうかは、訪れる前に公式の案内で確かめましょう。この後は、歩いておよそ2分、天領日田資料館へ向かいましょう。";

const TENRYO =
  "廣瀬資料館から歩いておよそ2分、天領日田資料館に着きます。豆田町は、江戸時代に幕府の直轄地「天領」として治められた町です。休館日は、公式の案内で確かめましょう。この後は、歩いておよそ5分、御幸橋のあたりで昼食にしましょう。";

const LUNCH_GOKOBASHI =
  "天領日田資料館から歩いておよそ5分。御幸橋のあたりで昼食にしましょう。豆田町の観光エリアには、食事ができる店が数多くあります。出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。この後は、歩いておよそ23分、日田祇園山鉾会館へ向かいましょう。";

const GION_YAMAKASHI =
  "御幸橋のあたりから歩いておよそ23分、日田祇園山鉾会館に着きます。日田祇園祭は、豆田・隈・竹田の3地区の山鉾が市内を曳き回る祭りで、平成28年(2016)にユネスコ無形文化遺産に登録され、国の重要無形民俗文化財にも指定されています。ここは、日田祇園の山鉾を間近に展示する施設で、祭りの時期以外にも、山鉾の大きさや飾りを見ることができます。休館日は、公式の案内で確かめましょう。この後は、歩いておよそ13分の日田駅へ戻り、駅の近くでレンタカーを借りて(手続きに15分ほど)、車でおよそ23分、小鹿田焼の里へ向かいましょう。";

const ONTAYAKI =
  "日田祇園山鉾会館から歩いておよそ13分の日田駅へ戻り、駅の近くでレンタカーを借りて(手続きに15分ほど)、車でおよそ23分、小鹿田焼の里に着きます。駐車できる場所は、公式の案内で確かめましょう。江戸時代中期の1705年(宝永2年)、日田の代官が領内で使う生活雑器をつくるために興したと伝えられる窯の里で、陶工の柳瀬三右衛門と、彼を招いた黒木十兵衛によって始められたとされています。男子一人が窯を受け継ぐ習わしが今も続いています。谷川の水の力で陶土を砕く「唐臼」が今も動いています。小鹿田焼の里は、環境省の「日本の音風景100選」にも挙げられています。陶芸館では、小鹿田焼の歴史や作られる工程、古い陶器などが展示されています。陶芸館の休館日や開館時間は、公式の案内で確かめましょう。集落の小道を歩きながら、窯元が連なる山あいの景観をゆっくり眺めましょう。見学を終えたら、車でおよそ23分の日田駅へ戻り、レンタカーを返して、帰路につきましょう。返す時刻が、店の閉まる時刻を過ぎないよう確かめましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true, description: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);
  if (it.description !== BEFORE_DESC) {
    console.log("\n[ずれ] 今のdescription:\n", it.description);
    throw new Error("descriptionが想定と違います。書き込みを止めます");
  }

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
  console.log("[OK] descriptionと8スポットの場所はすべて想定どおりです(スポットの作成・削除なし、8のまま)");

  const lunchPhoto = await prisma.photo.findUnique({ where: { id: "e4addc44-2069-45f0-8e91-7f873b182a9b" } });
  if (!lunchPhoto || lunchPhoto.spotId !== "0591f496-fcde-4fe6-aac1-1918be57b2b5") {
    throw new Error("削除予定の写真(豆田の辻公園の1枚)が想定どおりに見つかりません。書き込みを止めます");
  }
  console.log("[OK] 削除予定の写真も想定どおりです(昼食のスポットには写真を付けないため削除)");

  console.log("\n[予定している内容]");
  console.log(
    "Day1(8か所): 咸宜園跡9:30(45分)→月隈公園10:33(35分)→豆田八坂神社11:17(15分)→廣瀬資料館11:39(35分)→天領日田資料館12:16(25分)→御幸橋の昼食12:46(45分)→日田祇園山鉾会館13:54(35分)→小鹿田焼の里15:20(75分、終わり16:35)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: AFTER_DESC } });
    await tx.spot.update({ where: { id: "de3ed8a8-9ff9-4b4d-a33c-2ed364c8f413" }, data: { memo: KANGIEN } });
    await tx.spot.update({ where: { id: "24357aea-ca56-4db3-9a0e-e68884c811de" }, data: { memo: TSUKIKUMA } });
    await tx.spot.update({ where: { id: "decf0bef-0b37-4773-9720-46dab6b35ddb" }, data: { lat: 33.329243, memo: YASAKA } });
    await tx.spot.update({ where: { id: "f75780f6-dd3e-4f55-a76a-4e70937651b5" }, data: { memo: HIROSE } });
    await tx.spot.update({ where: { id: "40c4da55-11fb-4e9c-bbea-d7ffabd99982" }, data: { name: "天領日田資料館", memo: TENRYO } }); // 「天領日田歴史資料館」→正式名「天領日田資料館」
    await tx.spot.update({
      where: { id: "0591f496-fcde-4fe6-aac1-1918be57b2b5" },
      data: { name: "御幸橋のあたりで昼食", lat: 33.3290689, lng: 130.9363252, visitTime: dt(12, 46), stayDurationMin: 45, memo: LUNCH_GOKOBASHI },
    }); // 豆田の辻公園→御幸橋のあたりで昼食(作り直し)
    await tx.spot.update({ where: { id: "07cd61d2-18f0-49b3-b54b-95045274f507" }, data: { visitTime: dt(13, 54), memo: GION_YAMAKASHI } });
    await tx.spot.update({ where: { id: "234d1263-12c4-43ca-bf3a-5254a1d7dc82" }, data: { lat: 33.427631, lng: 130.9113796, visitTime: dt(15, 20), stayDurationMin: 75, memo: ONTAYAKI } });

    // transitLegsを作り直す(御幸橋の昼食までの区間、日田祇園山鉾会館までの区間)
    await tx.spotTransitLeg.deleteMany({ where: { spotId: { in: ["0591f496-fcde-4fe6-aac1-1918be57b2b5", "07cd61d2-18f0-49b3-b54b-95045274f507"] } } });
    await tx.spotTransitLeg.create({ data: { spotId: "0591f496-fcde-4fe6-aac1-1918be57b2b5", orderNo: 1, transitMode: "walk", transitDurationMin: 5, transitLine: null } }); // 天領日田歴史資料館→御幸橋
    await tx.spotTransitLeg.create({ data: { spotId: "07cd61d2-18f0-49b3-b54b-95045274f507", orderNo: 1, transitMode: "walk", transitDurationMin: 23, transitLine: null } }); // 御幸橋→日田祇園山鉾会館

    // 昼食のスポットには写真を付けない(決まり434行)。もとの豆田の辻公園の写真を削除
    await tx.photo.delete({ where: { id: "e4addc44-2069-45f0-8e91-7f873b182a9b" } });
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
