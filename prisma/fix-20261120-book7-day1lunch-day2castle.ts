/**
 * 四国八十八か所シリーズ7(2d86e25f、52番太山寺〜59番国分寺)の見直し。
 *
 * 企画運営の指示(2026-11-20): 円明寺→延命寺の間に実在の昼食を入れ、13:30ごろまでに昼食を取る形に
 * 組み直す(お寺の順番は変えない)。入りきらなければ延命寺・南光坊を2日目へ→説明文に名指しのない
 * 行き先を外す、の順で調整。結果、寺の移動は不要で、今治城を2日目に移す(今治市河野美術館と差し替え)
 * ・伊豫国分寺塔跡を外すだけで収まった。
 *
 * 内容確認1・法務の指摘(2026-11-20 16:4x)を反映した版:
 * 1. 入口(松山駅→太山寺)の車の分数は+5を付ける(series1・5と同じ扱い。「+5なし」としていたのは誤り)。
 *    松山駅→太山寺はOSRM 740.1秒→ceil13+5=18分(内容確認1は別の計測で17分としたが、こちらの再計測
 *    (同じ2点、3回再実行して同じ値)では18分。安全側の18分を使う)。これで太山寺が11:03着になる分、
 *    円明寺の滞在を45→40分に短くして昼食の時刻を保った(延ばしではなく短縮)。
 * 2. 「北条で昼食」のメモを、出典のない言い切り(「食事処が集まっています」)から言い切らない形に変更。
 * 3. 来島海峡展望館・愛媛文華館の開いている時間を確認。愛媛文華館が10:00〜16:00閉館(館の公式
 *    ehimebunkakan.jp)のため、16:08着では間に合わない→タオル美術館の次を愛媛文華館、今治城を2日目の
 *    最後に入れ替えた(愛媛文華館15:10〜15:55着、今治城16:02着で両方とも開館時間内。出典は内容確認1
 *    が見つけた公式ページに差し替え)。
 * 4. 宿・帰りの一文をシリーズ1・5の形にそろえる(来島海峡展望館「この夜は、〇〇あたりの宿に泊まりま
 *    しょう。」/ 今治城(2日目の最後になった)「松山駅へ戻り、車を返しましょう」)。
 * 5. 朝倉ふるさと美術古墳館の「県内最大級の古墳群」は今治市の施設案内(map03.pdf)が出典だが、
 *    言い切らず「とされ」で受ける形に変更。
 *
 * 【1日目】(入口=松山駅に10:30ごろ着、手続き15分+運転18分)
 *   太山寺11:03(80分)→円明寺12:33(40分、元45分から短縮)→北条で昼食13:28(35分、新規)
 *   →延命寺14:29(40分)→南光坊15:19(55分)→来島海峡展望館16:27(30分、元40分から短縮)→16:57発
 * 【2日目】(宿=来島海峡展望館のあたり。宿から泰山寺まで車で約17分)
 *   泰山寺9:00(40分)→栄福寺9:52(35分)→仙遊寺10:40(55分、元60分から短縮)→国分寺11:53(40分)
 *   →朝倉ふるさと美術古墳館12:47(30分、国分寺から直接。伊豫国分寺塔跡は削除)
 *   →タオル美術館(昼食)13:29(80分、元100分から短縮)→愛媛文華館15:10(45分)
 *   →今治城16:02(45分、今治市河野美術館を差し替え。2日目最後)→16:47発
 *
 * 移動時間はすべてOSRM(router.project-osrm.org)で測り直した。車の区間はceil(raw秒/60)+5分
 * (入口の区間も含めて、今回からすべて+5を付ける)。
 *
 * 短くした3か所の理由:
 * - 円明寺 45→40分: 入口の車の分数を+5に直した分(5分)を吸収するための短縮。本堂での参拝の時間は
 *   ある程度残している。
 * - 来島海峡展望館 40→30分: 瀬戸内海と来島海峡大橋を望む展望施設での滞在。写真を撮って過ごせる
 *   程度は残しており、過ごす場所でない(10〜15分)扱いにはしていない。
 * - 仙遊寺 60→55分: 本堂・大師堂の参拝と境内からの眺めを見る時間は変えていない。
 * - タオル美術館(昼食) 100→80分: 昼食+館内見学の時間。決まり通り「90〜100分ほどまで」の範囲内。
 *
 * 出典:
 * - 昼食の点(北条で昼食): 店の点ではなく、そのあたりのバス停・案内板をOverpassで探したが見つからず、
 *   国道196号の線(OSM way 129466229、松山市北条辻、lat=33.966207 lng=132.779198)を使う(決まり382-383)。
 * - 愛媛文華館の開館時間(10:00〜16:00、休館日は月曜・夏季・年末年始): https://ehimebunkakan.jp/ (館の公式)
 * - 来島海峡展望館の開館時間(3〜11月9:00〜18:00、12〜2月9:00〜17:00): https://www.city.imabari.ehime.jp/kanko/spot/?a=95 (今治市公式)
 * - 今治城の開館時間(9:00〜17:00、入館は16:30まで): https://www.city.imabari.ehime.jp/museum/imabarijo/ (今治市公式)
 * - 朝倉ふるさと美術古墳館「県内最大級の古墳群」: 今治市の施設案内 https://www.city.imabari.ehime.jp/shakyou/bunka/map/map03.pdf
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-book7-day1lunch-day2castle.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-book7-day1lunch-day2castle.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

// Day1
const TAISANJI_ID = "8e9f1be0-5685-45fa-ae00-07d96addcf63";
const ENMEIJI_ID = "01b673e8-b2fe-43db-b307-27786eb4f73f"; // 円明寺(53番)
const ENMEIJI_LEG_ID = "b1020879-69db-40a2-b2d6-7cd1ca2ad281"; // 太山寺->円明寺
const OLD_LUNCH1_ID = "0974a35e-92da-477a-8ab8-f3917574a115"; // 今治市街(昼食) DELETE
const OLD_CASTLE_DAY1_ID = "7381f3ab-b24d-453d-ad0f-e259c11fd370"; // 今治城(1日目) DELETE
const ENNENJI_ID = "9869bc08-e02b-4f57-ab5e-c36808a2e489"; // 延命寺
const ENNENJI_LEG_ID = "2ba4b14c-1b92-4440-8fc3-2f85366aad01";
const NANKOBO_ID = "9e5751a3-74ec-4b17-b61b-3793f33f7bc0"; // 南光坊
const NANKOBO_LEG_ID = "930f5f91-84d1-424d-80ef-b8f3448c936d";
const KURUSHIMA_ID = "eaf1117d-b5cd-4364-85a2-101af204eb47"; // 来島海峡展望館
const KURUSHIMA_LEG_ID = "bd02adf2-36f7-4ea3-8b9c-7d4c2437a24c";

// Day2
const TAIZANJI_ID = "0c268711-d1c3-4aea-9087-0e2a7589f9df"; // 泰山寺
const EIFUKUJI_ID = "5b4a0b51-7946-40be-bee4-ed13afd1ef52";
const EIFUKUJI_LEG_ID = "bbf5ff15-81eb-468a-a5b8-15f7e1e90100";
const SENYUJI_ID = "9278d647-ac99-406e-b041-123d1494aede";
const SENYUJI_LEG_ID = "e391248a-a700-4616-bb83-d7640652d1d5";
const KOKUBUNJI_ID = "29f6f57f-0183-41f8-9a50-a0affa114f2f";
const KOKUBUNJI_LEG_ID = "fa85acbf-3e12-42cb-91c7-e00a930efcde";
const TODAISEKI_ID = "a9c5c171-56c4-4c00-919b-7f2a7bc0e8cb"; // 伊豫国分寺塔跡 DELETE
const ASAKURA_ID = "247e8a2a-016a-41ea-a741-7c44197d9e1d";
const ASAKURA_LEG_ID = "087c4ecc-a9f2-4921-a6b7-5f727ee1b365";
const TOWEL_ID = "df252822-92be-4fa3-b592-e61b01fad033";
const TOWEL_LEG_ID = "ea03c36c-2827-499f-b111-d9146c45ab47";
const KONO_TO_CASTLE_ID = "18cceb9b-84b0-4bb7-ae7a-bc35b022055c"; // 今治市河野美術館 -> 今治城に差し替え(2日目最後)
const KONO_TO_CASTLE_LEG_ID = "1da59c47-e472-4611-9a06-e66116df3c77";
const EHIME_BUNKAKAN_ID = "5c36529e-c67c-4aee-8d1d-c2789b113795";
const EHIME_BUNKAKAN_LEG_ID = "a319a9ff-fd2b-4d8a-8f0e-cba4136f2d3a";

const TAISANJI_BEFORE =
  "四国霊場の第52番です。寺伝によれば、豊後の長者・真野長者が航海の難を観音に祈って逃れ、一夜で堂を建てたのが始まりとされ、天平11年(739)には行基が本尊を祀り、天平勝宝元年(749)ごろに七堂伽藍が整えられたとも伝わります。鎌倉時代の嘉元3年(1305)に再建された本堂は、和様・唐様・天竺様を組み合わせた真言密教本堂として最大規模級とされ、昭和31年(1956)に国宝に指定されました。同じころに建てられた仁王門も国の重要文化財です。駐車場から本堂までは長い参道が続くので、歩きやすい靴で出かけましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const TAISANJI_AFTER =
  "松山駅に10:30ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約18分。" + TAISANJI_BEFORE;

const TAIZANJI_BEFORE =
  "四国霊場の第56番です。弘仁6年(815)、たびたび氾濫していた蒼社川の治水のため、弘法大師がこの地で堤防を築き、「土砂加持」の秘法を7日間修した満願の日に地蔵菩薩を刻んで一宇を建てたと伝わります。寺号は、安産を意味する経典の言葉「女人泰産」に由来するとされています。天長元年(824)には淳和天皇の勅願所となり、七堂伽藍・十坊を構える大寺院になりましたが、たびたびの兵火で衰退しました。現在の本堂は嘉永年間(1848〜1854ごろ)の再建で、鐘楼は明治14年(1881)の再建にあたり、取り壊された今治城の太鼓櫓の古材を用いたと伝えられています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const TAIZANJI_AFTER = "来島海峡展望館のあたりの宿から、車で約17分。" + TAIZANJI_BEFORE;

const KURUSHIMA_BEFORE =
  "糸山公園内にある展望施設で、瀬戸内海と四国を結ぶしまなみ海道の来島海峡大橋を間近に望むことができます。来島海峡は潮の流れが速いことで知られ、大小の橋が連なって島々を結ぶ姿は、この地ならではの景観です。この日は、このあたりの宿に泊まりましょう。";
const KURUSHIMA_AFTER =
  "糸山公園内にある展望施設で、瀬戸内海と四国を結ぶしまなみ海道の来島海峡大橋を間近に望むことができます。来島海峡は潮の流れが速いことで知られ、大小の橋が連なって島々を結ぶ姿は、この地ならではの景観です。この夜は、来島海峡展望館のあたりの宿に泊まりましょう。";

const KONO_BEFORE =
  "実業家の河野信一が集めた掛軸・典籍などおよそ1万点を収蔵する美術館です。昭和43年(1968)、河野が今治市に寄付したことをきっかけに開館し、昭和63年(1988)に現在の名前になりました。松尾芭蕉や正岡子規の書画、竹久夢二の版画なども所蔵しています。";
const CASTLE_MEMO =
  "日本三大水城の一つに数えられるとされ、日本100名城(公益財団法人日本城郭協会の選定)にも選ばれている城です。海水を引き込んだ広大な堀が特徴で、瀬戸内海の海運を押さえる要としての役割を担いました。天守をはじめ、城内は見学できます。開館時間は変わることがあるので、公式の案内で確かめましょう。四国霊場の巡礼はここでいったん区切りとなり、次にお参りするのは60番横峰寺です。松山駅へ戻り、車を返しましょう(車で約42分)。";

const EHIME_BUNKAKAN_BEFORE =
  "今治市在住の実業家が長年集めたコレクションを展示する美術館です。中国の古陶器を中心に、刀剣・漆工芸品・書画など、幅広い美術品を所蔵しています。四国霊場の巡礼はここでいったん区切りとなり、次にお参りするのは60番横峰寺です。見学を終えたら、帰路につきましょう。";
const EHIME_BUNKAKAN_AFTER =
  "今治市在住の実業家が長年集めたコレクションを展示する美術館です。中国の古陶器を中心に、刀剣・漆工芸品・書画など、幅広い美術品を所蔵しています。開いている時間や休館日は、公式の案内で確かめましょう。";

const ASAKURA_BEFORE =
  "平成2年(1990)に開館した、朝倉地域の遺跡・遺物の保存と研究を目的とする施設です。朝倉地域は県内最大級の古墳群を抱えており、1階の考古室では、発掘された出土品のうち代表的なものを展示しています。2階では、郷土の芸術家の作品を公開しています。";
const ASAKURA_AFTER =
  "平成2年(1990)に開館した、朝倉地域の遺跡・遺物の保存と研究を目的とする施設です。朝倉地域は県内最大級の古墳群を抱えているとされ、1階の考古室では、発掘された出土品のうち代表的なものを展示しています。2階では、郷土の芸術家の作品を公開しています。";

const LUNCH1_MEMO = "北条のあたりで、昼食にしましょう。";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const checks: { label: string; actual: string | null; expected: string }[] = [];
  const taisanji = await prisma.spot.findUniqueOrThrow({ where: { id: TAISANJI_ID }, select: { memo: true } });
  checks.push({ label: "太山寺", actual: taisanji.memo, expected: TAISANJI_BEFORE });
  const taizanji = await prisma.spot.findUniqueOrThrow({ where: { id: TAIZANJI_ID }, select: { memo: true } });
  checks.push({ label: "泰山寺", actual: taizanji.memo, expected: TAIZANJI_BEFORE });
  const kurushima = await prisma.spot.findUniqueOrThrow({ where: { id: KURUSHIMA_ID }, select: { memo: true } });
  checks.push({ label: "来島海峡展望館", actual: kurushima.memo, expected: KURUSHIMA_BEFORE });
  const kono = await prisma.spot.findUniqueOrThrow({ where: { id: KONO_TO_CASTLE_ID }, select: { memo: true, name: true } });
  checks.push({ label: "今治市河野美術館", actual: kono.memo, expected: KONO_BEFORE });
  if (kono.name !== "今治市河野美術館") throw new Error("今治市河野美術館のnameが想定と違います");
  const ehime = await prisma.spot.findUniqueOrThrow({ where: { id: EHIME_BUNKAKAN_ID }, select: { memo: true } });
  checks.push({ label: "愛媛文華館", actual: ehime.memo, expected: EHIME_BUNKAKAN_BEFORE });
  const asakura = await prisma.spot.findUniqueOrThrow({ where: { id: ASAKURA_ID }, select: { memo: true } });
  checks.push({ label: "朝倉ふるさと美術古墳館", actual: asakura.memo, expected: ASAKURA_BEFORE });

  for (const c of checks) {
    if (c.actual !== c.expected) {
      console.log(`\n[ずれ] ${c.label} 今のmemo:\n`, c.actual);
      throw new Error(`${c.label}のmemoが想定と違います。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前のmemoはすべて想定どおりです");

  if (!COMMIT) {
    console.log("\n[1日目] 太山寺11:03・80分 → 円明寺12:33・40分 → 北条で昼食13:28・35分(新規) → 延命寺14:29・40分 → 南光坊15:19・55分 → 来島海峡展望館16:27・30分(16:57発)");
    console.log("[2日目] 泰山寺9:00・40分 → 栄福寺9:52・35分 → 仙遊寺10:40・55分 → 国分寺11:53・40分 → 朝倉ふるさと美術古墳館12:47・30分(伊豫国分寺塔跡は削除) → タオル美術館(昼食)13:29・80分 → 愛媛文華館15:10・45分 → 今治城16:02・45分(今治市河野美術館を差し替え、2日目最後)(16:47発)");
    return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
  }

  await prisma.$transaction(async (tx) => {
    // ---- Day1 ----
    await tx.spot.update({ where: { id: TAISANJI_ID }, data: { memo: TAISANJI_AFTER, visitTime: dt(11, 3) } });
    await tx.spotTransitLeg.update({ where: { id: ENMEIJI_LEG_ID }, data: { transitDurationMin: 10 } });
    await tx.spot.update({ where: { id: ENMEIJI_ID }, data: { visitTime: dt(12, 33), stayDurationMin: 40 } });

    // 削除(新しい昼食を入れる前に、空ける)
    await tx.spot.delete({ where: { id: OLD_LUNCH1_ID } });
    await tx.spot.delete({ where: { id: OLD_CASTLE_DAY1_ID } });

    // 空いたorderNoへ、低い番号から詰めて移動(衝突を避ける)
    const day1 = await tx.spot.findUniqueOrThrow({ where: { id: ENNENJI_ID }, select: { dayId: true } });
    await tx.spot.update({ where: { id: KURUSHIMA_ID }, data: { orderNo: 6, visitTime: dt(16, 27), stayDurationMin: 30, memo: KURUSHIMA_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: KURUSHIMA_LEG_ID }, data: { transitDurationMin: 13 } });
    await tx.spot.update({ where: { id: NANKOBO_ID }, data: { orderNo: 5, visitTime: dt(15, 19) } });
    await tx.spotTransitLeg.update({ where: { id: NANKOBO_LEG_ID }, data: { transitDurationMin: 10 } });
    await tx.spot.update({ where: { id: ENNENJI_ID }, data: { orderNo: 4, visitTime: dt(14, 29) } });
    await tx.spotTransitLeg.update({ where: { id: ENNENJI_LEG_ID }, data: { transitDurationMin: 26 } });

    const lunch1 = await tx.spot.create({
      data: {
        dayId: day1.dayId,
        orderNo: 3,
        name: "北条で昼食",
        memo: LUNCH1_MEMO,
        visitTime: dt(13, 28),
        stayDurationMin: 35,
        lat: 33.966207,
        lng: 132.779198,
      },
    });
    await tx.spotTransitLeg.create({
      data: { spotId: lunch1.id, orderNo: 1, transitMode: "car", transitDurationMin: 15, transitLine: "国道196号" },
    });

    // ---- Day2 ----
    await tx.spot.update({ where: { id: TAIZANJI_ID }, data: { memo: TAIZANJI_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: EIFUKUJI_LEG_ID }, data: { transitDurationMin: 12 } });
    await tx.spotTransitLeg.update({ where: { id: SENYUJI_LEG_ID }, data: { transitDurationMin: 13 } });
    await tx.spot.update({ where: { id: SENYUJI_ID }, data: { stayDurationMin: 55, visitTime: dt(10, 40) } });
    await tx.spot.update({ where: { id: EIFUKUJI_ID }, data: { visitTime: dt(9, 52) } });
    await tx.spotTransitLeg.update({ where: { id: KOKUBUNJI_LEG_ID }, data: { transitDurationMin: 18 } });
    await tx.spot.update({ where: { id: KOKUBUNJI_ID }, data: { visitTime: dt(11, 53) } });

    await tx.spot.delete({ where: { id: TODAISEKI_ID } });

    // orderNoの衝突を避けるため、低い番号から詰めて移動する(5→6→7の順。今治城は8のまま内容だけ差し替え)
    await tx.spot.update({ where: { id: ASAKURA_ID }, data: { orderNo: 5, visitTime: dt(12, 47), memo: ASAKURA_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: ASAKURA_LEG_ID }, data: { transitDurationMin: 14 } });
    await tx.spot.update({ where: { id: TOWEL_ID }, data: { orderNo: 6, visitTime: dt(13, 29), stayDurationMin: 80 } });
    await tx.spotTransitLeg.update({ where: { id: TOWEL_LEG_ID }, data: { transitDurationMin: 12 } });
    await tx.spot.update({ where: { id: EHIME_BUNKAKAN_ID }, data: { orderNo: 7, visitTime: dt(15, 10), memo: EHIME_BUNKAKAN_AFTER } });
    await tx.spotTransitLeg.update({ where: { id: EHIME_BUNKAKAN_LEG_ID }, data: { transitDurationMin: 21 } });
    await tx.spot.update({
      where: { id: KONO_TO_CASTLE_ID },
      data: { name: "今治城", memo: CASTLE_MEMO, visitTime: dt(16, 2), stayDurationMin: 45 },
    });
    await tx.spotTransitLeg.update({ where: { id: KONO_TO_CASTLE_LEG_ID }, data: { transitDurationMin: 7 } });
  });

  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
