/**
 * 四国八十八か所シリーズ5(f22cbf27、40〜43番)の見直し。
 * docs/specs/20261120-shikoku88-review.md、内容確認1・法務の両OK(2026-11-20)に基づく。
 *
 * 1日目:
 * - 道の駅みしょうMIC・津島やすらぎの里・宇和島市立伊達博物館を外す(伊達博物館は
 *   令和9年3月29日から改築工事による長期休館のため。他の2つは説明文に名指しなく、
 *   昼食を13:30ごろまでに収める時間不足のため)
 * - 初日の時刻を10:45〜11:45の枠に直す(観自在寺は宇和島駅から遠いため、入口の
 *   到着10:30・手続き15分・運転37分で11:22着)
 * - 宇和島城の点を天守の実際の位置(OSM way 353618787)に直し、昼食→駐車場(車)+
 *   駐車場→天守(徒歩、案内サイトの長いほう20分)の2レグに分ける。天守の滞在は
 *   65→20分(上り下り徒歩40分を吸収するための短縮。延ばしではない)
 * - 天赦園の手前に、天守から駐車場への徒歩(20分)+駐車場から天赦園への車(8分)の
 *   2レグを追加
 * - 歴史資料館のmemoを、公式(city.uwajima.ehime.jp/site/siryoukan/)で確認した
 *   建物の由来・展示内容に入れ替え、休みの日の注意・宿の一文を追加
 * - 全区間、OSRMで測り直した移動分数に直す(元データは全区間、実際より短く記録)
 *
 * 2日目:
 * - 宇和民具館を外す(説明文・他のメモに名指しなし、近接する3つの資料館のうち
 *   1つを削って時間枠(16:30〜17:00)に収める)
 * - 龍光寺のmemoに宿からの道のり(法務指摘、2026-11-20)を追加
 * - 愛媛県歴史文化博物館の最後の一文を、宇和島駅へ戻って車を返す形に直す
 * - 全区間、OSRMで測り直した移動分数に直す
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-ohenro-book5-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-ohenro-book5-review.ts --commit
 *
 * 【内容確認1の指摘によるメモ(本文は変えない、記録として残す。2026-11-20)】
 * - 宇和島城の天守までの徒歩20分: 公式の分数が見つからず、案内サイト(rurubu.jp・
 *   tabi-mag.jp・banzokubiology.com等)で多くそろう「登城口から天守まで徒歩15〜20分」
 *   の長いほうを使用。routed-footの実測(駐車場→天守427m→6分)は石段の上り下りを
 *   考えないため不採用。
 * - 宇和島駅近くのレンタカー店(JR宇和島駅店、宇和島市錦町10-1、駅の改札から徒歩1分)の
 *   営業時間: 第三者の掲載(jcation.com)で9:00〜18:00とあり、10:30の入口着より前に
 *   開いている。公式(rent.toyota.co.jp/shop/?muni=38201は松山市の一覧になってしまい
 *   対象外、nipponrentacar.co.jpの店舗検索も404)では確認できず、第三者の掲載どまり
 *   (内容確認1指摘、2026-11-20。シリーズ1はrent.toyota.co.jpの公式ページで確認済み
 *   のため「同じ状況」ではないとの訂正あり)。
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "f22cbf27-466d-455e-90c5-3b4c6b9f1323";
const DAY1_ID = "fd3a4919-f4ed-44a8-a03f-446136906a9c";
const DAY2_ID = "c8e77b3c-f752-49df-b17f-d987c72fabf3";

function t(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

// --- 1日目 ---
const KANJIZAIJI_ID = "b1d0d9ae-3af9-4ac3-8e2f-dd398efc5098";
const MISHOU_MIC_ID = "f5a27cba-96fe-4cbd-b1ec-0b8ccc007e9c";
const TSUSHIMA_ID = "eff074a3-231b-495c-87aa-1516b8cab47d";
const UWAJIMAJO_ID = "cb202026-5fad-4a75-8d0f-f526d7da04b3";
const LUNCH1_ID = "a13a29c9-3ca6-4829-96e7-243ee1bf9f67";
const DATE_MUSEUM_ID = "2b877a7f-e35e-4541-8593-10fe7cd68ce7";
const TENSHAEN_ID = "2a6616a3-0598-439e-953b-a5af9f4874c4";
const REKISHI_ID = "1dafd0b9-9ea3-4d1e-9f7b-e0607c48a4d4";

const UWAJIMAJO_LEG_ID = "e6ccc69e-60b7-4204-b7e9-33ce9ec70ecf";
const LUNCH1_LEG_ID = "c3713252-f918-4129-b680-ee3ac2d5e0bd";
const TENSHAEN_LEG_ID = "f5c8ca40-78e6-4c0d-bc80-750271491352";
const REKISHI_LEG_ID = "a1a8fdb0-f166-4cef-9ff1-26c9475b11fd";

const KANJIZAIJI_BEFORE =
  "四国霊場の第40番、阿波・土佐から伊予に入って最初の札所です。大同2年(807)、平城天皇の勅願所として弘法大師が開いたと伝わり、一本の霊木から本尊の薬師如来と脇仏の阿弥陀如来・十一面観世音菩薩の3体を刻んだとされています。1番札所からもっとも遠いとされることから「四国霊場の裏関所」とも呼ばれています。江戸時代には宇和島藩主・伊達宗利の祈願所にもなりました。昭和34年(1959)の火災で本堂を焼失し、昭和39年(1964)に再建、大師堂も平成5年(1993)に再建されています。総ケヤキ造りの仁王門は愛南町の有形文化財に指定されています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const KANJIZAIJI_AFTER =
  "宇和島駅に10:30ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約37分。" + KANJIZAIJI_BEFORE;

const UWAJIMAJO_BEFORE =
  "慶長元年(1596)、築城の名手として知られる藤堂高虎が築いた城で、寛文6年(1666)ごろに伊達家2代藩主・伊達宗利によって、現存する天守に建て替えられたと伝わります。江戸時代から姿を残す「現存12天守」の一つで、宇和島伊達家9代の居城として明治を迎えました。三重三階の天守は、装飾性の高い破風や格子窓が特徴で、実戦向けの造りだった藤堂期の城から、泰平の世にふさわしい意匠へと生まれ変わった様子がうかがえます。";
const UWAJIMAJO_AFTER =
  UWAJIMAJO_BEFORE +
  "車は城山のふもとの駐車場に止め、天守まで徒歩で登りましょう(石段の急な上りがあるので、足もとに気をつけましょう。およそ20分)。見学を終えたら、同じ道を駐車場まで戻りましょう(およそ20分)。";

const TENSHAEN_BEFORE =
  "寛文12年(1672)、宇和島藩2代藩主・伊達宗利が海を埋め立てて造った浜御殿の跡地に、7代藩主・伊達宗紀が隠居所として文久2〜3年(1862〜63)に着工し、慶応2年(1866)に完成させた池泉回遊式庭園です。国の名勝に指定されています。名前は、仙台藩祖・伊達政宗が詠んだ漢詩「酔余口号」の一節「残躯天所赦（残躯は天の赦す所）」に由来するとされ、宇和島伊達家と仙台伊達家のつながりを今に伝えています。園内には藤棚や、伊達家の家紋にちなむ竹が植えられ、四季折々の花が池に映ります。";
const TENSHAEN_AFTER =
  "宇和島城から、歩いて駐車場まで戻り(およそ20分)、車でおよそ8分で着きます。" +
  TENSHAEN_BEFORE +
  "休みの日は公式の案内で確かめましょう。";

const REKISHI_BEFORE = "宇和島市の歴史を伝える資料館です。この日は、このあたりの宿に泊まりましょう。";
const REKISHI_AFTER =
  "明治17年(1884)、宇和島広小路に建てられた宇和島警察署の庁舎を使った資料館です。昭和28年(1953)に西海町(今の愛南町)に移されて役場として使われ、平成4年(1992)に宇和島へ移築・復元されました。擬洋風建築として国の登録有形文化財に登録されています。館内では、宇和島の古写真や古地図、考古資料など、宇和島の歴史のあらましを見学できます。休みの日は公式の案内で確かめましょう。この夜は、宇和島市街あたりの宿に泊まりましょう。";

// --- 2日目 ---
const RYUKOJI_ID = "2bd871fb-81cf-4a10-9975-38763ded97bb";
const BUSSUJI_ID = "45097d3b-f391-4ffc-90d4-cdebc0252241";
const MEISEKIJI_ID = "b761b70c-6b62-4bc9-8739-fc61a7f4c28a";
const LUNCH2_ID = "dd3c0287-2e8b-4f6e-bcf4-196867d1f990";
const UNOMACHI_ID = "58696118-3c26-44c4-8d0f-167c99bc3620";
const KOMEHAKU_ID = "1a57860a-90e3-4fbb-b075-bf9040e125db";
const MINGUKAN_ID = "b1b4c653-d07b-498d-b26d-28108c36a393";
const REKIBUNHAKU_ID = "2ec4b67a-300e-49aa-b827-a67aff3af134";

const BUSSUJI_LEG_ID = "569a3aef-bc40-44d5-bd13-1047234866e4";
const MEISEKIJI_LEG_ID = "3da20a6f-3de7-4f71-9e7c-3a30bd9fd36f";
const LUNCH2_LEG_ID = "75d77c8e-62bf-414d-8430-b00552217ecc";
const UNOMACHI_LEG_ID = "41a428e7-62f8-4be4-9e83-315b03821930";
const KOMEHAKU_LEG_ID = "2c27e5c6-fca3-4ec6-9b3c-a83e6b1d9a71";
const REKIBUNHAKU_LEG_ID = "ffde4d88-647d-42a8-8d27-63204a319c7d";

const RYUKOJI_BEFORE =
  "四国霊場の第41番、「三間のお稲荷さん」として親しまれる寺です。大同2年(807)、この地を訪れた弘法大師が、稲束を背負った白髪の老人に出会い、五穀大明神の化身と悟って稲荷明神像を刻んで安置したのが始まりと伝わります。四国霊場全体の「総鎮守」ともされています。山門に鳥居、境内に狛犬が立つ、神仏習合の名残りを今に伝える珍しい姿の寺です。明治の神仏分離により本尊は新しい本堂に移され、稲荷神社と分かれて現在の姿になりました。もとは現在地から少し離れた場所にありましたが、火災を経て元禄元年(1688)に現在地へ移ったと伝えられています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。";
const RYUKOJI_AFTER = "宇和島市街あたりの宿から、車で約17分。" + RYUKOJI_BEFORE;

const REKIBUNHAKU_BEFORE = "愛媛県の歴史や文化を紹介する県立の博物館です。見学を終えたら、帰路につきましょう。";
const REKIBUNHAKU_AFTER = "愛媛県の歴史や文化を紹介する県立の博物館です。見学を終えたら、車で宇和島駅へ戻り(約23分)、車を返しましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const day1 = await prisma.day.findUniqueOrThrow({ where: { id: DAY1_ID }, select: { itineraryId: true } });
  const day2 = await prisma.day.findUniqueOrThrow({ where: { id: DAY2_ID }, select: { itineraryId: true } });
  if (day1.itineraryId !== ITINERARY_ID || day2.itineraryId !== ITINERARY_ID) {
    throw new Error("day→itineraryのidがシリーズ5と一致しません。書き込みを止めます");
  }

  const checks: Array<{ label: string; actual: string | null; expected: string }> = [];
  const kanjizaiji = await prisma.spot.findUniqueOrThrow({ where: { id: KANJIZAIJI_ID }, select: { memo: true } });
  checks.push({ label: "観自在寺", actual: kanjizaiji.memo, expected: KANJIZAIJI_BEFORE });
  const uwajimajo = await prisma.spot.findUniqueOrThrow({ where: { id: UWAJIMAJO_ID }, select: { memo: true } });
  checks.push({ label: "宇和島城", actual: uwajimajo.memo, expected: UWAJIMAJO_BEFORE });
  const tenshaen = await prisma.spot.findUniqueOrThrow({ where: { id: TENSHAEN_ID }, select: { memo: true } });
  checks.push({ label: "天赦園", actual: tenshaen.memo, expected: TENSHAEN_BEFORE });
  const rekishi = await prisma.spot.findUniqueOrThrow({ where: { id: REKISHI_ID }, select: { memo: true } });
  checks.push({ label: "歴史資料館", actual: rekishi.memo, expected: REKISHI_BEFORE });
  const ryukoji = await prisma.spot.findUniqueOrThrow({ where: { id: RYUKOJI_ID }, select: { memo: true } });
  checks.push({ label: "龍光寺", actual: ryukoji.memo, expected: RYUKOJI_BEFORE });
  const rekibunhaku = await prisma.spot.findUniqueOrThrow({ where: { id: REKIBUNHAKU_ID }, select: { memo: true } });
  checks.push({ label: "歴史文化博物館", actual: rekibunhaku.memo, expected: REKIBUNHAKU_BEFORE });

  let bad = false;
  for (const c of checks) {
    if (c.actual !== c.expected) {
      bad = true;
      console.log(`[ずれ] ${c.label}\n  今の値: ${c.actual}\n  期待値: ${c.expected}`);
    } else {
      console.log(`[OK] ${c.label} は想定どおりです`);
    }
  }
  if (bad) throw new Error("本文が想定と違う項目があります。書き込みを止めます");

  console.log("\n[1日目] 観自在寺11:22・60分 → うわじまきさいや広場12:58・60分 → 宇和島城14:25・20分 → 天赦園15:13・50分 → 歴史資料館16:12・35分(16:47発)");
  console.log("外す: 道の駅みしょうMIC・津島やすらぎの里・宇和島市立伊達博物館");
  console.log("[2日目] 龍光寺09:00・45分 → 仏木寺09:55・40分 → 明石寺10:55・75分 → どんぶり館12:20・60分 → 卯之町13:28・75分 → 宇和米博物館14:51・40分 → 愛媛県歴史文化博物館15:40・51分(16:31発)");
  console.log("外す: 宇和民具館");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    // --- 1日目: 削除 ---
    await tx.spot.delete({ where: { id: MISHOU_MIC_ID } });
    await tx.spot.delete({ where: { id: TSUSHIMA_ID } });
    await tx.spot.delete({ where: { id: DATE_MUSEUM_ID } });

    // --- 1日目: orderNoの付け替え(空いた枠へ、衝突しない順番で) ---
    await tx.spot.update({ where: { id: LUNCH1_ID }, data: { orderNo: 2 } });
    await tx.spot.update({ where: { id: UWAJIMAJO_ID }, data: { orderNo: 3 } });
    await tx.spot.update({ where: { id: TENSHAEN_ID }, data: { orderNo: 4 } });
    await tx.spot.update({ where: { id: REKISHI_ID }, data: { orderNo: 5 } });

    // --- 1日目: 時刻・本文・点 ---
    await tx.spot.update({ where: { id: KANJIZAIJI_ID }, data: { visitTime: t(11, 22), memo: KANJIZAIJI_AFTER } });
    await tx.spot.update({ where: { id: LUNCH1_ID }, data: { visitTime: t(12, 58) } });
    await tx.spot.update({
      where: { id: UWAJIMAJO_ID },
      data: { visitTime: t(14, 25), stayDurationMin: 20, memo: UWAJIMAJO_AFTER, lat: 33.219487, lng: 132.565206 },
    });
    await tx.spot.update({ where: { id: TENSHAEN_ID }, data: { visitTime: t(15, 13), memo: TENSHAEN_AFTER } });
    await tx.spot.update({ where: { id: REKISHI_ID }, data: { visitTime: t(16, 12), memo: REKISHI_AFTER } });

    // --- 1日目: レグ ---
    await tx.spotTransitLeg.update({ where: { id: LUNCH1_LEG_ID }, data: { transitMode: "car", transitDurationMin: 36 } });
    await tx.spotTransitLeg.update({ where: { id: UWAJIMAJO_LEG_ID }, data: { transitMode: "car", transitDurationMin: 7, transitLine: null } });
    await tx.spotTransitLeg.create({ data: { spotId: UWAJIMAJO_ID, orderNo: 2, transitMode: "walk", transitDurationMin: 20 } });
    await tx.spotTransitLeg.update({ where: { id: TENSHAEN_LEG_ID }, data: { transitMode: "walk", transitDurationMin: 20 } });
    await tx.spotTransitLeg.create({ data: { spotId: TENSHAEN_ID, orderNo: 2, transitMode: "car", transitDurationMin: 8 } });
    await tx.spotTransitLeg.update({ where: { id: REKISHI_LEG_ID }, data: { transitMode: "car", transitDurationMin: 9 } });

    // --- 2日目: 削除 ---
    await tx.spot.delete({ where: { id: MINGUKAN_ID } });
    await tx.spot.update({ where: { id: REKIBUNHAKU_ID }, data: { orderNo: 7 } });

    // --- 2日目: 時刻・本文 ---
    await tx.spot.update({ where: { id: RYUKOJI_ID }, data: { memo: RYUKOJI_AFTER } });
    await tx.spot.update({ where: { id: BUSSUJI_ID }, data: { visitTime: t(9, 55) } });
    await tx.spot.update({ where: { id: MEISEKIJI_ID }, data: { visitTime: t(10, 55) } });
    await tx.spot.update({ where: { id: LUNCH2_ID }, data: { visitTime: t(12, 20) } });
    await tx.spot.update({ where: { id: UNOMACHI_ID }, data: { visitTime: t(13, 28) } });
    await tx.spot.update({ where: { id: KOMEHAKU_ID }, data: { visitTime: t(14, 51) } });
    await tx.spot.update({ where: { id: REKIBUNHAKU_ID }, data: { visitTime: t(15, 40), memo: REKIBUNHAKU_AFTER } });

    // --- 2日目: レグ ---
    await tx.spotTransitLeg.update({ where: { id: BUSSUJI_LEG_ID }, data: { transitDurationMin: 10 } });
    await tx.spotTransitLeg.update({ where: { id: MEISEKIJI_LEG_ID }, data: { transitDurationMin: 20 } });
    await tx.spotTransitLeg.update({ where: { id: LUNCH2_LEG_ID }, data: { transitDurationMin: 10 } });
    await tx.spotTransitLeg.update({ where: { id: UNOMACHI_LEG_ID }, data: { transitDurationMin: 8 } });
    await tx.spotTransitLeg.update({ where: { id: KOMEHAKU_LEG_ID }, data: { transitDurationMin: 8 } });
    await tx.spotTransitLeg.update({ where: { id: REKIBUNHAKU_LEG_ID }, data: { transitDurationMin: 9 } });
  });

  console.log("\n書き込みました。");
}

main().finally(() => prisma.$disconnect());
