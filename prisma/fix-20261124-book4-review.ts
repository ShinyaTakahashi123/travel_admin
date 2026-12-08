/**
 * 四国八十八か所シリーズ4(fcd98df3、土佐・34番種間寺〜39番延光寺、2泊3日)の見直し
 * (docs/specs/20261120-shikoku88-review.md)。10/29仕様の決まりに合わせて組み直す。
 * 内容確認2・法務2のOK(2026-11-23/24)。
 *
 * 主な変更:
 * - 入口を高知駅に。初日は桂浜+34〜36番+昼食の6か所に。道の駅かわうその里すさき・
 *   黒潮本陣・久礮大正町市場・道の駅なかとさを外す(時間が足りないため)
 * - 2日目: 37・38番はそのまま。昼食45分にそろえ、郷土資料館を現在の名称
 *   「四万十市郷土博物館しろっと」に、灯台を50分に短縮
 * - 3日目(2泊以上の最終日): 大堂海岸を外し、ジョン万次郎資料館を60分に短縮。
 *   咸陽島は渡る内容がなくなったため40分に短縮。帰りは高知駅でなく中村駅で
 *   レンタカーを乗り捨て(内容確認2・法務2・企画運営確認済み、itinerary-rules.md更新済み)
 * - 車の移動はOSRM実測ceil(秒/60)+5分、歩きはceil(距離/75)で測り直し
 * - 88shikokuhenro.jpと各施設の公式で事実を確かめ直し、出典のない主張を削除
 *   (一斗俵沈下橋の所在地訂正=四万十町、青龍寺の創建年訂正=弘仁6年など)
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-book4-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-book4-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID = "fcd98df3-e32a-46d9-b84b-c9020f53ec42";
const DAY1_ID = "6b70fb71-9b55-457a-803f-2d5043ab4172";
const DAY2_ID = "f0fb7689-0891-45f3-b6b6-7c8e66ebc07d";
const DAY3_ID = "474b8f8b-5c58-43f7-9d51-49033a89f725";

const DELETE_SPOT_IDS = [
  "5deb5704-3e9f-48a7-9d42-a50fb0b7182c", // 道の駅かわうその里すさき(Day1)
  "5ee1501d-4af6-4e20-abf4-136053194301", // 黒潮本陣(Day1)
  "d50514bc-f30f-4909-a4bf-6ada6ef12cda", // 久礮大正町市場(Day1)
  "c211ae15-5a0d-4afa-ba46-391433108d43", // 道の駅なかとさ(Day1)
  "d263181f-3686-4296-8b81-3757f9b99771", // 大堂海岸(Day3)
];

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { status: true, title: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);
  if (it.status !== "pending") throw new Error(`想定外のstatus(${it.status})のため止めます`);

  const expectedBefore: Record<string, { dayId: string; orderNo: number }> = {
    "59b26b8c-31e7-4b3f-8e2d-f12971f2f70e": { dayId: DAY1_ID, orderNo: 1 }, // 桂浜
    "c6014e73-32b2-46b2-8057-42c3b1063133": { dayId: DAY1_ID, orderNo: 2 }, // 種間寺
    "a555341e-a605-4d2e-8a0e-d02a515b5f1b": { dayId: DAY1_ID, orderNo: 3 }, // 清瀧寺
    "8fd11d0c-3461-4449-a871-3059022dfeda": { dayId: DAY1_ID, orderNo: 4 }, // 青龍寺
    "f8f0eff5-bf94-4a1d-bdbe-b1aade1837cf": { dayId: DAY1_ID, orderNo: 5 }, // 帷子崎展望所
    "5deb5704-3e9f-48a7-9d42-a50fb0b7182c": { dayId: DAY1_ID, orderNo: 6 }, // 道の駅かわうその里すさき
    "5ee1501d-4af6-4e20-abf4-136053194301": { dayId: DAY1_ID, orderNo: 7 }, // 黒潮本陣
    "d50514bc-f30f-4909-a4bf-6ada6ef12cda": { dayId: DAY1_ID, orderNo: 8 }, // 久礮大正町市場
    "c211ae15-5a0d-4afa-ba46-391433108d43": { dayId: DAY1_ID, orderNo: 9 }, // 道の駅なかとさ
    "15549989-3ac0-4e45-a336-6935228647da": { dayId: DAY2_ID, orderNo: 1 }, // 岩本寺
    "91c4f658-2094-4960-96d2-96aa4ee7ac41": { dayId: DAY2_ID, orderNo: 2 }, // 一斗俵沈下橋
    "88095c7c-e198-4e4e-81cf-644a01790594": { dayId: DAY2_ID, orderNo: 3 }, // 四万十川学遊館
    "f5603e1d-72c2-46f6-a592-b0d5544b7dd2": { dayId: DAY2_ID, orderNo: 4 }, // 四万十市立郷土資料館
    "65456fc4-6bd6-457d-a74b-27f73df196ef": { dayId: DAY2_ID, orderNo: 5 }, // 道の駅めじかの里土佐清水
    "0d604ad3-d7a5-455d-b420-99f28adaa7c9": { dayId: DAY2_ID, orderNo: 6 }, // 竜串ビジターセンター
    "55eab58b-cc26-42fb-ae4b-d0fea6ba58f9": { dayId: DAY2_ID, orderNo: 7 }, // 金剛福寺
    "f22745fa-e270-4395-aad5-adbbd1141336": { dayId: DAY2_ID, orderNo: 8 }, // 足摺岬灯台
    "9c2bfbba-e163-4d69-abda-a891320c2b10": { dayId: DAY3_ID, orderNo: 1 }, // 白山洞門
    "ca71aa3c-a53c-4fd6-ad90-dfecbb2a9579": { dayId: DAY3_ID, orderNo: 2 }, // ジョン万次郎資料館
    "a0f96af0-7b90-44d2-bc32-5e7edc4eb9e8": { dayId: DAY3_ID, orderNo: 3 }, // 延光寺
    "5687cb26-b924-41cb-bb34-ad9a12bd9309": { dayId: DAY3_ID, orderNo: 4 }, // 宿毛の市街
    "308169a9-e3e9-4935-82f9-942fdea4c002": { dayId: DAY3_ID, orderNo: 5 }, // 咸陽島
    "d263181f-3686-4296-8b81-3757f9b99771": { dayId: DAY3_ID, orderNo: 6 }, // 大堂海岸
  };
  const currentSpots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, dayId: true, orderNo: true, name: true },
  });
  if (currentSpots.length !== Object.keys(expectedBefore).length) {
    throw new Error(`スポットの数が想定と違います(今${currentSpots.length}件、想定${Object.keys(expectedBefore).length}件)。書き込みを止めます`);
  }
  for (const s of currentSpots) {
    const exp = expectedBefore[s.id];
    if (s.dayId !== exp.dayId || s.orderNo !== exp.orderNo) {
      throw new Error(`${s.name}(${s.id})の今の場所(dayId=${s.dayId}, orderNo=${s.orderNo})が想定(dayId=${exp.dayId}, orderNo=${exp.orderNo})と違います。書き込みを止めます`);
    }
  }
  console.log(`[OK] 直す前の${Object.keys(expectedBefore).length}スポットの場所はすべて想定どおりです(消す${DELETE_SPOT_IDS.length}・作る1・直したあと${Object.keys(expectedBefore).length - DELETE_SPOT_IDS.length + 1})`);

  const PRAYER = "今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。";

  const KATSURAHAMA = `高知駅に11時10分ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約21分で桂浜に着きます。このしおりでは、3日目に中村駅で車を返します。借りるときに、ほかの場所で返せるかを、レンタカー会社の案内で確かめておきましょう。龍頭岬と龍王岬の間に弓なりに広がる砂浜で、古くから「月の名所」とうたわれ、土佐民謡「よさこい節」の歌詞にも登場する景勝地です。龍頭岬の高台には、昭和3年(1928年)、高知県の青年有志の募金により建てられた坂本龍馬像が立ち、太平洋を見つめています。龍王岬には、海の守りの神を祀る海津見神社があります。波の変化が激しく、遊泳は禁止されています。波打ち際には近づきすぎないようにしましょう。この後は、徒歩でおよそ1分、桂浜のあたりで昼食にしましょう。`;

  const LUNCH_KATSURAHAMA = `桂浜のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、車でおよそ21分、種間寺へ向かいましょう。`;

  const TANEMAJI = `桂浜のあたりから車で約21分。用明天皇の時代(6世紀)、大阪の四天王寺の建立に携わった百済の仏師たちが、帰国の途中に暴風に遭い、この地に避難したのが始まりと伝えられます。仏師たちは航海の安全を祈願して薬師如来像を刻み、本尾山に安置しました。弘仁年間(810〜824年)、この地を訪れた弘法大師が寺として整え、唐から持ち帰った五穀の種をこの地にまいたことから「種間寺」と名づけられたといわれます。本尊の薬師如来坐像は、国の重要文化財に指定されています。安産の薬師さんとしても知られ、寺が底を抜いた柄杓で二夜三日の安産祈祷をしたのち、妊婦に授ける独特の風習が伝わります。${PRAYER}この後は、車でおよそ21分、清瀧寺へ向かいましょう。`;

  const KIYOTAKIJI = `種間寺から車で約21分。養老7年(723年)、行基がこの地の霊気を感じて薬師如来像を刻んで開いたと伝わる寺です。弘仁年間(810〜824年)、この地を訪れた弘法大師が五穀豊穣を願って7日間の祈祷を行い、満願の日に金剛杖で壇を突くと清水が湧き出て鏡のような池ができたと伝わり、のちに「清瀧寺」と名づけられました。境内には昭和8年(1933年)建立の高さ約15mの薬師如来像があり、台座の中には88段の戒壇巡りがあります。山の中腹にあるため、道中の運転には十分注意し、対向車にも気を配りましょう。${PRAYER}この後は、車でおよそ24分、青龍寺へ向かいましょう。`;

  const SHORYUJI = `清瀧寺から車で約24分。唐から帰国した弘法大師が、恩師・恵果阿闍梨が住した長安の青龍寺への感謝を込め、独鈷杵を東の空へ投げたところ、のちに四国を巡っていた大師がこの地の松の木にかかっているのを見つけ、恩師の寺と同じ名を付けて、弘仁6年(815年)に開いたと伝えられます。本尊は、波切不動明王です。宇佐大橋を渡った先の岬にあり、宇佐の海を望みます。${PRAYER}この後は、車でおよそ13分、帷子崎展望所へ向かいましょう。`;

  const KATABIRAZAKI = `青龍寺から車で約13分。須崎市にある、横波黒潮ラインの途中の展望地です。浦ノ内湾と太平洋を見渡せます。足もとに気をつけて歩きましょう。冬は日の入りが早いので、明るいうちに見ましょう。この夜は、須崎駅のあたりの宿に泊まりましょう。`;

  const IWAMOTOJI = `須崎駅のあたりの宿から、車で約30分で着きます。天平年間(729〜749年)、聖武天皇の勅を受けた行基が、地元の仁井田明神の別当寺として建てたと伝わる「福圓満寺」が始まりとされます。弘仁年間、この地を訪れた弘法大師が、仁井田明神の御神体を5つの社に分けて祀り、それぞれに不動明王・観世音菩薩・阿弥陀如来・薬師如来・地蔵菩薩を本尊として安置したと伝えられます。天正年間の復興後、「岩本寺」がその法灯と別当の役目を引き継ぎ、明治の神仏分離により、5つの社にあった本尊がこの寺にまとめられ、5体の本尊を祀る寺となりました。昭和53年(1978年)の本堂再建の際、全国から公募した575枚の絵を組み込んだ格天井が見どころで、花鳥風月から人物を描いた絵まで、多彩な作品が並んでいます。${PRAYER}この後は、車でおよそ17分、一斗俵沈下橋へ向かいましょう。`;

  const ITTOBYO = `岩本寺から車で約17分。「日本最後の清流」と呼ばれる四万十川に架かる沈下橋(増水時に川に沈むよう欄干を設けない橋)で、昭和10年(1935年)に架けられた鉄筋コンクリート造です。国の登録有形文化財です。老朽化のため車両の通行はできず、現在は近くに架かる別の橋を車で渡ります。欄干がないので、歩くときは端に寄りすぎないように気をつけ、川の水が増えているときは渡らないようにしましょう。この後は、車でおよそ62分、四万十川学遊館へ向かいましょう。`;

  const GAKUYUKAN = `一斗俵沈下橋から車で約62分。四万十川の流れの下に広がる、約180種の魚と約90種のトンボたちの世界を学べる施設です。生き物探しのゲームなどを通して、四万十川の自然を体験できます。休館日は、公式の案内で確かめましょう。この後は、車でおよそ11分、四万十市郷土博物館しろっとへ向かいましょう。`;

  const SHIROTTO = `四万十川学遊館から車で約11分。四万十川や支流とともに紡いできた暮らしや歴史・文化を、「川と共に生きるまち」として紹介する博物館です。中村出身の思想家・幸徳秋水や、幕末の志士・樋口真吉にゆかりの資料も収められています。休館日は、公式の案内で確かめましょう。この後は、車でおよそ40分、三崎のあたりで昼食にしましょう。`;

  const LUNCH_MEJIKA = `四万十市郷土博物館しろっとから車で約40分。三崎のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、車でおよそ7分、竜串ビジターセンターへ向かいましょう。`;

  const TATSUKUSHI_VC = `三崎のあたりから車で約7分。足摺宇和海国立公園のビジターセンターです。100種を超えるサンゴや、384種を超えるウミウシなど、さまざまな海の生き物を紹介しています。休館日は、公式の案内で確かめましょう。この後は、車でおよそ27分、金剛福寺へ向かいましょう。`;

  const KONGOFUKUJI = `竜串ビジターセンターから車で約27分。四国霊場の第38番、太平洋を望む足摺岬に鎮座する金剛福寺です。仁王門には、弘仁13年(822年)の開創にあたり嵯峨天皇自らが書いたと伝わる勅額「補陀洛東門」が掲げられています。嵯峨天皇は、空海・橘逸勢とともに「三筆」に数えられる名筆家です。境内は約12万平方メートルにおよぶ広さで、大きな池のまわりに堂が立ち、土佐五色石が水面に映ります。足摺岬一帯は、観音菩薩の住む浄土「補陀落」に見立てられてきました。${PRAYER}この後は、徒歩でおよそ5分、足摺岬灯台へ向かいましょう。`;

  const ASHIZURI_LIGHTHOUSE = `金剛福寺から徒歩で約5分。大正3年(1914年)に初点灯した白亜の灯台で、太平洋を一望できます。老朽化により昭和35年(1960年)に改築されました。灯台からは遊歩道が整備され、足もとに気をつけながら、その一部を歩いてみましょう。あたり一帯にはヤブツバキが群生しています。岬は四国最南端として親しまれています。この日は、このあたりの宿に泊まりましょう。`;

  const HAKUSANDOMON = `宿から、車で約6分で着きます。長い年月をかけて波の浸食を受けてできた花崗岩の海食洞門で、高知県の天然記念物に指定されています。洞門の目の前には、ジョン万次郎にちなんで名づけられた足湯「万次郎足湯」が整備されており、太平洋の眺めと洞門を目にしながら、歩き疲れた足を休めることができます。足もとに気をつけて歩きましょう。この後は、車でおよそ21分、ジョン万次郎資料館へ向かいましょう。`;

  const MANJIRO_MUSEUM = `白山洞門から車で約21分。足摺岬近くの中浜(現在の土佐清水市中浜)の漁師の子として生まれたジョン万次郎(中浜万次郎)の生涯を紹介する資料館です。1841年、14歳だった万次郎は、漁の途中で嵐に遭って遭難し、鳥島に漂着したのち、アメリカの捕鯨船に救助されました。その後アメリカで英語や航海術などを学び、鎖国下の日本へ帰国したのちは、幕末から明治にかけて国の近代化にかかわったと伝えられます。館内には、万次郎ゆかりの品や、捕鯨・航海に関する資料が展示されています。休館日は、公式の案内で確かめましょう。この後は、車でおよそ45分、延光寺へ向かいましょう。`;

  const ENKOJI = `ジョン万次郎資料館から車で約45分。四国霊場の第39番、土佐路の西南端にある霊場です。神亀元年(724年)、聖武天皇の勅願により行基が本尊の薬師如来像を刻んで開いたと伝わり、当初は「亀鶴山施薬院宝光寺」と呼ばれていました。延喜11年(911年)、竜宮に棲んでいた赤い亀が、背に梵鐘を背負ってきたという言い伝えが残り、この出来事にちなんで山号が「赤亀山」と改められました。仁王門をくぐった先には、この言い伝えにちなむ赤い亀の石像が立っています。実際に伝わる梵鐘は、延喜11年の銘とともに国の重要文化財に指定されています。本堂の右手には、弘法大師が錫杖で地面を突いて湧き出させたと伝わる「眼洗い井戸」があります。${PRAYER}この後は、車でおよそ15分、宿毛駅のあたりで昼食にしましょう。`;

  const LUNCH_SUKUMO = `延光寺から車で約15分。宿毛駅のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、車でおよそ14分、咸陽島へ向かいましょう。`;

  const KANYOJIMA = `宿毛駅のあたりから車で約14分。宿毛湾に浮かぶ大島の西側にある小島で、大島には宿毛から橋で渡れます。岸から、宿毛湾に浮かぶ島々の景色を眺めましょう。足もとは岩場でやや歩きにくく、波の高い日は岩場の先に近づかないようにしましょう。見学を終えたら、車で約32分の中村駅へ向かい、レンタカーを返しましょう。中村駅からは、列車で高知方面へ戻りましょう。`;

  if (!COMMIT) {
    console.log("\n[予定している内容]");
    console.log("Day1(6か所): 桂浜11:45(35分)→昼食/桂浜公園12:21(45分)→34番種間寺13:27(35分)→35番清瀧寺14:23(45分)→36番青龍寺15:32(50分)→帷子崎展望所16:35(10分、終わり16:45)");
    console.log("Day2(8か所): 37番岩本寺9:00(40分)→一斗俵沈下橋9:57(25分)→四万十川学遊館11:24(35分)→四万十市郷土博物館しろっと12:10(30分)→昼食/三崎のあたり13:20(45分)→竜串ビジターセンター14:12(20分)→38番金剛福寺14:59(45分)→足摺岬灯台15:49(50分、終わり16:39)");
    console.log("Day3(5か所): 白山洞門9:20(35分)→ジョン万次郎資料館10:16(60分)→39番延光寺12:01(60分)→昼食/宿毛駅13:16(45分)→咸陽島14:15(20分、終わり14:35)");
    console.log("削除: 道の駅かわうその里すさき・黒潮本陣・久礮大正町市場・道の駅なかとさ・大堂海岸");
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  await prisma.$transaction(
    async (tx) => {
      // 1. 消すスポットのtransitLegsと本体を削除
      await tx.spotTransitLeg.deleteMany({ where: { spotId: { in: DELETE_SPOT_IDS } } });
      await tx.spot.deleteMany({ where: { id: { in: DELETE_SPOT_IDS } } });

      // 2. 残り全スポットのtransitLegsを削除(あとで正しい値を作り直す)
      const remainingIds = Object.keys(expectedBefore).filter((id) => !DELETE_SPOT_IDS.includes(id));
      await tx.spotTransitLeg.deleteMany({ where: { spotId: { in: remainingIds } } });

      // 3. Day1で衝突を避けるため、昼食挿入位置より後ろのスポットのorderNoを一時的に+1000する
      const day1ShiftIds = [
        "c6014e73-32b2-46b2-8057-42c3b1063133", // 種間寺
        "a555341e-a605-4d2e-8a0e-d02a515b5f1b", // 清瀧寺
        "8fd11d0c-3461-4449-a871-3059022dfeda", // 青龍寺
        "f8f0eff5-bf94-4a1d-bdbe-b1aade1837cf", // 帷子崎展望所
      ];
      for (const id of day1ShiftIds) {
        const cur = currentSpots.find((s) => s.id === id)!;
        await tx.spot.update({ where: { id }, data: { orderNo: cur.orderNo + 1000 } });
      }

      // 4. 既存スポットを最終の時刻・滞在・メモ・orderNoに更新
      const updates: { id: string; orderNo?: number; visitTime: Date; stayDurationMin: number; memo: string; name?: string; lat?: number; lng?: number }[] = [
        { id: "59b26b8c-31e7-4b3f-8e2d-f12971f2f70e", visitTime: dt(11, 45), stayDurationMin: 35, memo: KATSURAHAMA }, // 桂浜
        { id: "c6014e73-32b2-46b2-8057-42c3b1063133", orderNo: 3, visitTime: dt(13, 27), stayDurationMin: 35, memo: TANEMAJI }, // 種間寺
        { id: "a555341e-a605-4d2e-8a0e-d02a515b5f1b", orderNo: 4, visitTime: dt(14, 23), stayDurationMin: 45, memo: KIYOTAKIJI }, // 清瀧寺
        { id: "8fd11d0c-3461-4449-a871-3059022dfeda", orderNo: 5, visitTime: dt(15, 32), stayDurationMin: 50, memo: SHORYUJI }, // 青龍寺
        { id: "f8f0eff5-bf94-4a1d-bdbe-b1aade1837cf", orderNo: 6, visitTime: dt(16, 35), stayDurationMin: 10, memo: KATABIRAZAKI }, // 帷子崎展望所

        { id: "15549989-3ac0-4e45-a336-6935228647da", visitTime: dt(9, 0), stayDurationMin: 40, memo: IWAMOTOJI }, // 岩本寺
        { id: "91c4f658-2094-4960-96d2-96aa4ee7ac41", visitTime: dt(9, 57), stayDurationMin: 25, memo: ITTOBYO }, // 一斗俵沈下橋
        { id: "88095c7c-e198-4e4e-81cf-644a01790594", visitTime: dt(11, 24), stayDurationMin: 35, memo: GAKUYUKAN }, // 四万十川学遊館
        { id: "f5603e1d-72c2-46f6-a592-b0d5544b7dd2", visitTime: dt(12, 10), stayDurationMin: 30, memo: SHIROTTO, name: "四万十市郷土博物館しろっと" }, // 郷土資料館→しろっと
        { id: "65456fc4-6bd6-457d-a74b-27f73df196ef", visitTime: dt(13, 20), stayDurationMin: 45, memo: LUNCH_MEJIKA, lat: 32.7909417, lng: 132.8778360, name: "三崎のあたりで昼食" }, // 道の駅めじか(点を国道321号・node1332003419に。周辺にバス停・案内板なし、通りの線=way491994697の国道321号のため決まり383行どおり通りの線の点)
        { id: "0d604ad3-d7a5-455d-b420-99f28adaa7c9", visitTime: dt(14, 12), stayDurationMin: 20, memo: TATSUKUSHI_VC }, // 竜串ビジターセンター(観光庁多言語DBで内容確認、復活)
        { id: "55eab58b-cc26-42fb-ae4b-d0fea6ba58f9", visitTime: dt(14, 59), stayDurationMin: 45, memo: KONGOFUKUJI }, // 金剛福寺
        { id: "f22745fa-e270-4395-aad5-adbbd1141336", visitTime: dt(15, 49), stayDurationMin: 50, memo: ASHIZURI_LIGHTHOUSE }, // 足摺岬灯台(歩き10→5分で5分早着)

        { id: "9c2bfbba-e163-4d69-abda-a891320c2b10", visitTime: dt(9, 20), stayDurationMin: 35, memo: HAKUSANDOMON }, // 白山洞門
        { id: "ca71aa3c-a53c-4fd6-ad90-dfecbb2a9579", visitTime: dt(10, 16), stayDurationMin: 60, memo: MANJIRO_MUSEUM }, // ジョン万次郎資料館
        { id: "a0f96af0-7b90-44d2-bc32-5e7edc4eb9e8", visitTime: dt(12, 1), stayDurationMin: 60, memo: ENKOJI }, // 延光寺
        { id: "5687cb26-b924-41cb-bb34-ad9a12bd9309", visitTime: dt(13, 16), stayDurationMin: 45, memo: LUNCH_SUKUMO, lat: 32.9321476, lng: 132.7135069, name: "宿毛駅のあたりで昼食" }, // 宿毛の市街(点を宿毛駅バス停に、名前を昼食の形に)
        { id: "308169a9-e3e9-4935-82f9-942fdea4c002", visitTime: dt(14, 15), stayDurationMin: 20, memo: KANYOJIMA }, // 咸陽島
      ];
      for (const u of updates) {
        await tx.spot.update({
          where: { id: u.id },
          data: {
            visitTime: u.visitTime,
            stayDurationMin: u.stayDurationMin,
            memo: u.memo,
            ...(u.orderNo !== undefined ? { orderNo: u.orderNo } : {}),
            ...(u.name !== undefined ? { name: u.name } : {}),
            ...(u.lat !== undefined ? { lat: u.lat } : {}),
            ...(u.lng !== undefined ? { lng: u.lng } : {}),
          },
        });
      }

      // 5. 桂浜のあたりで昼食(新規スポット、Day1のorderNo2に挿入)
      const lunchKatsurahama = await tx.spot.create({
        data: {
          dayId: DAY1_ID,
          orderNo: 2,
          name: "桂浜のあたりで昼食",
          lat: 33.4976376,
          lng: 133.5744242,
          visitTime: dt(12, 21),
          stayDurationMin: 45,
          memo: LUNCH_KATSURAHAMA,
        },
      });

      // 6. transitLegsを作り直す(1日の最初のスポットには付けない)
      type Leg = { spotId: string; mode: "walk" | "car"; min: number };
      const legs: Leg[] = [
        // Day1
        { spotId: lunchKatsurahama.id, mode: "walk", min: 1 },
        { spotId: "c6014e73-32b2-46b2-8057-42c3b1063133", mode: "car", min: 21 }, // 種間寺
        { spotId: "a555341e-a605-4d2e-8a0e-d02a515b5f1b", mode: "car", min: 21 }, // 清瀧寺
        { spotId: "8fd11d0c-3461-4449-a871-3059022dfeda", mode: "car", min: 24 }, // 青龍寺
        { spotId: "f8f0eff5-bf94-4a1d-bdbe-b1aade1837cf", mode: "car", min: 13 }, // 帷子崎展望所

        // Day2
        { spotId: "91c4f658-2094-4960-96d2-96aa4ee7ac41", mode: "car", min: 17 }, // 一斗俵沈下橋
        { spotId: "88095c7c-e198-4e4e-81cf-644a01790594", mode: "car", min: 62 }, // 四万十川学遊館
        { spotId: "f5603e1d-72c2-46f6-a592-b0d5544b7dd2", mode: "car", min: 11 }, // しろっと
        { spotId: "65456fc4-6bd6-457d-a74b-27f73df196ef", mode: "car", min: 40 }, // 道の駅めじか
        { spotId: "0d604ad3-d7a5-455d-b420-99f28adaa7c9", mode: "car", min: 7 }, // 竜串ビジターセンター
        { spotId: "55eab58b-cc26-42fb-ae4b-d0fea6ba58f9", mode: "car", min: 27 }, // 金剛福寺
        { spotId: "f22745fa-e270-4395-aad5-adbbd1141336", mode: "walk", min: 5 }, // 足摺岬灯台

        // Day3
        { spotId: "ca71aa3c-a53c-4fd6-ad90-dfecbb2a9579", mode: "car", min: 21 }, // ジョン万次郎資料館
        { spotId: "a0f96af0-7b90-44d2-bc32-5e7edc4eb9e8", mode: "car", min: 45 }, // 延光寺
        { spotId: "5687cb26-b924-41cb-bb34-ad9a12bd9309", mode: "car", min: 15 }, // 宿毛の市街
        { spotId: "308169a9-e3e9-4935-82f9-942fdea4c002", mode: "car", min: 14 }, // 咸陽島
      ];
      for (const l of legs) {
        await tx.spotTransitLeg.create({
          data: { spotId: l.spotId, orderNo: 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null },
        });
      }
    },
    { timeout: 30000 },
  );

  console.log("\n書き込みました。");
}

main().finally(() => prisma.$disconnect());
