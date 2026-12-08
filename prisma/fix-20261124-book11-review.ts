/**
 * 四国八十八か所の見直し(docs/specs/20261120-shikoku88-review.md)、シリーズ11(db56a312、
 * 讃岐・84番屋島寺〜88番大窪寺、結願、1泊2日)。
 *
 * - 1日目の始まりが9:00だったのを、10/29仕様どおり泊まりの初日の窓(10:45〜11:45)に直す。
 *   入口は高松駅(10:30ごろ着・手続き15分・車で約24分)。もとの9:00〜16:34の7か所では、
 *   始まりを遅らせるとどうしても収まらないため、本文に見どころとして出てこない「やしまーる」
 *   「四国村ミウゼアム」を外し(大堂海岸と同じ扱い。タイトル・説明文の一番の見どころ=屋島寺・
 *   大窪寺は外さない)、1日目は屋島寺→八栗寺→昼食→志度寺→平賀源内記念館の5か所にする
 * - 車の移動はOSRM実測ceil(秒/60)+5分で測り直し(もとの値は+5分が入っておらず、全区間で違う)
 * - 88shikokuhenro.jp(各寺の公式)で5寺とも事実を確かめ直し、出典のない主張(屋島寺の開創年・
 *   鐘の銘年・「ただ一つの寺」、八栗寺の歓喜天を大師が刻んだ・ケーブルの長さ・崩落の年、
 *   志度寺の開基の尼僧名・堂宇増築の年・玉取り伝説の詳細・五重塔の建立年、長尾寺の経幢の
 *   年号、大窪寺の奥の院の名前・女体山の標高)を削除・修正。平賀源内記念館は公式サイト
 *   (hiragagennai.com)、前山おへんろ交流サロン・旧恵利家住宅・道の駅津田の松原・
 *   津田石清水神社は観光協会・県の公式ページで確かめ直した
 * - 2日目の昼食の点(道の駅ながお)・1日目の昼食の点(道の駅源平の里むれ)を、決まり383行の
 *   順番(バス停→案内板→通りの線→郵便局)どおり、国道11号・志度山川線の上の点に変更
 * - 大窪寺の滞在を110分→90分に短縮(100分は海水浴・大きな国営公園などに限るため)
 * - 最後に車返却・帰路の一文を追加(高松駅へ戻る。レンタカーの往復なので乗り捨てではない)
 * - 内容確認1・法務の確認を経て反映予定
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-book11-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-book11-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "db56a312-ebb6-4971-9d28-8095944e3a14";
const DAY1_ID = "a6adc43f-94cd-4ba2-823d-c320f30c74ba";
const DAY2_ID = "03167e6a-33ac-4c88-afc0-c2d92aef4ae7";

const DELETE_SPOT_IDS = [
  "57a1e6e5-c960-4828-8cb3-e7983ab64fe8", // やしまーる(Day1)
  "23be8e6e-8510-4a2f-86ba-229d7650a765", // 四国村ミウゼアム(Day1)
];

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const expectedBefore: Record<string, { dayId: string; orderNo: number }> = {
  "a125f0db-6fbd-40f7-8ae3-a3eb7b3a9e7f": { dayId: DAY1_ID, orderNo: 1 }, // 屋島寺
  "57a1e6e5-c960-4828-8cb3-e7983ab64fe8": { dayId: DAY1_ID, orderNo: 2 }, // やしまーる
  "23be8e6e-8510-4a2f-86ba-229d7650a765": { dayId: DAY1_ID, orderNo: 3 }, // 四国村ミウゼアム
  "035fa9e9-8afe-4a44-900a-866bf826c104": { dayId: DAY1_ID, orderNo: 4 }, // 八栗寺
  "2ca614f8-efc0-44d6-9a82-20b099fa64b7": { dayId: DAY1_ID, orderNo: 5 }, // 道の駅源平の里むれ
  "dd875664-b533-408f-b8d0-099a15d484b3": { dayId: DAY1_ID, orderNo: 6 }, // 志度寺
  "d2390b41-542d-4426-afb4-d281a44d6ee8": { dayId: DAY1_ID, orderNo: 7 }, // 平賀源内記念館
  "b592c57a-1a6b-46c8-a912-b95eff8eb2c9": { dayId: DAY2_ID, orderNo: 1 }, // 長尾寺
  "92d5b3d1-b373-4737-a3f9-1a86c7f0e9aa": { dayId: DAY2_ID, orderNo: 2 }, // 大窪寺
  "e6c70f60-3acf-4333-9aef-0474c6ac12a6": { dayId: DAY2_ID, orderNo: 3 }, // 道の駅ながお
  "d03d6b1e-c15a-445e-b42a-7f16f7eada88": { dayId: DAY2_ID, orderNo: 4 }, // 前山おへんろ交流サロン
  "d8ad3974-d847-458b-854d-1e4a97ab842b": { dayId: DAY2_ID, orderNo: 5 }, // 旧恵利家住宅
  "8c0c54e8-eeb0-4413-b136-c2e1af632bc9": { dayId: DAY2_ID, orderNo: 6 }, // 道の駅津田の松原
  "fee7ef8a-2896-44c1-86a7-b5c5150bb3c3": { dayId: DAY2_ID, orderNo: 7 }, // 津田石清水神社
};

const PRAYER = "今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。";

const YASHIMAJI = `高松駅に10時30分ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約24分で屋島寺に着きます。四国霊場の第84番です。天平勝宝年間(749〜756)、唐から来日した鑑真和上が、屋島の北嶺に普賢堂を建てて普賢菩薩像を祀ったのが始まりと伝わります。弘仁6年(815)、嵯峨天皇の勅願を受けた弘法大師が、伽藍を北嶺から現在の南嶺に移し、十一面千手観音像を本尊として刻んだとされ、中興の祖として知られています。本堂は鎌倉時代の建立で、同じ時代の梵鐘とともに国の重要文化財です。元暦2年(1185)、屋島一帯は源義経と平家が戦った「屋島の戦い」の舞台となり、義経の奇襲によって平家は敗れ、瀬戸内の制海権を失いました。『平家物語』には、那須与一が船上の扇を弓で射抜く「扇の的」など、この戦いを彩る名場面が描かれています。境内から少し歩いた「獅子の霊巌」は、高松港や瀬戸内海の島々を一望できる展望台です。本堂脇には「太三郎狸」を祀る蓑山大明神もあります。${PRAYER}この後は、車でおよそ21分、八栗寺へ向かいましょう。`;

const YAKURIJI = `屋島寺から車で約19分。八栗登山口のあたりに車を置いて、ケーブルカーで上がりましょう。四国霊場の第85番、五剣山の中腹に立つ寺です。天長6年(829)、弘法大師がこの山で求聞持法を修めていたところ、天から5本の剣が降り、蔵王権現が現れたと伝わります。大師は守りとして剣を山に埋め、大日如来像を刻んで祀り、山を「五剣山」と名づけました。入唐に向かう道中、大師が炒った8つの栗をこの山に植え、帰国したときに芽を出していたという言い伝えから、寺は「八栗寺」と呼ばれるようになったといわれます。江戸時代には、高松藩主・松平頼重によって本堂が再建されました。聖天堂に祀られる歓喜天は、後水尾天皇の皇后・東福門院から授けられたと伝わり、「八栗の聖天さん」として親しまれています。多くのお遍路さんは、ケーブルカーで上がります。五剣山は、もとは5つの峰を持つ山でしたが、宝永3年(1706)の地震で峰の一部が崩れました。${PRAYER}この後は、車でおよそ12分、牟礼のあたりで昼食にしましょう。`;

const LUNCH_MURE = `八栗登山口のあたりから車で約12分。牟礼のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、車でおよそ11分、志度寺へ向かいましょう。`;

const SHIDOJI = `牟礼のあたりから車で約11分。四国霊場の第86番です。推古天皇33年(625)、海人族の凡園子(おおしそのこ)が霊木を十一面観音像に刻み、精舎を建てたのが始まりと伝わります。のちに、公卿・藤原不比等がこの地に妻の墓を建てて「死度道場」と名づけたとされています。持統天皇7年(693)には、不比等の子・藤原房前が行基とともに堂宇を拡充しました。境内に残る「海女の墓」は、房前が母の供養に建てたと伝わり、「海女の玉取り」の物語にゆかりの場所として知られています。仁王門は、運慶作と伝わる仁王像を納め、江戸時代、高松藩主・松平頼重の寄進によって建てられた国の重要文化財です。本尊の十一面観世音菩薩像も国の重要文化財です。境内には、高さ33mの朱塗りの五重塔もあります。江戸時代に志度に生まれた発明家・平賀源内の故郷としても知られています。${PRAYER}この後は、車でおよそ8分、平賀源内記念館へ向かいましょう。`;

const GENNAI_MUSEUM = `志度寺から車で約8分。江戸時代、志度に生まれた平賀源内の生涯と業績を紹介する記念館です。発明家・本草家・文芸家など、さまざまな分野で才能を発揮した源内の歩みを、「志度・高松」「長崎」「伊豆・秩父・秋田」「江戸」の4つの地域に分けてたどることができます。源内はエレキテル(摩擦発電の起電機)の復元に成功したことで知られ、館内の体験コーナーでは、実際に発電する仕組みを体験できます。550mほど離れた場所にある源内の旧邸や、隣接する薬草園もあわせて見学できます。この夜は、志度の宿に泊まりましょう。`;

const NAGAOJI = `志度駅のあたりの宿から、車で約15分で長尾寺に着きます。四国霊場の第87番です。天平11年(739)、行基が夢に見た柳の木から聖観音菩薩像を刻んで開いたのが始まりと伝わります(聖徳太子の開創説もあります)。のちに弘法大師が入唐の成就を願い、年頭七夜にわたって護摩を修め、大日経の供養塔を建てたことから真言宗となり、天正の兵火で多くの堂宇を焼失したのち、江戸時代に高松藩主・松平頼重が天台宗の寺として再建しました。門前には、元寇で出征した将兵の霊を慰めるために建てられたと伝わる「経幢(きょうどう)」があり、国の重要文化財です。源義経と別れたのちこの寺を訪れたという静御前が、母・磯禅師とともに得度したと伝わり、境内には「剃髪塚」が残っています。${PRAYER}この後は、車でおよそ22分、大窪寺へ向かいましょう。`;

const OKUBOJI = `長尾寺から車で約22分。四国霊場の第88番、結願(88か寺すべてを巡り終えること)の寺です。養老元年(717)、行基がこの地を訪れ、草庵を結んで修行したのが始まりと伝わります。弘仁6年(815)、唐から帰国した弘法大師がこの地の岩窟で虚空蔵求聞持法を修め、等身の薬師如来坐像を本尊として刻んで安置し、恵果阿闍梨から授かったという三国(天竺・唐・日本)伝来の錫杖を納めて「大窪寺」と名づけ、四国霊場の結願の地と定めたとされています。独鈷で湧かせたと伝わる霊水が、今も本尊のかたわらに湧いています。女性の参拝が早くから許されていたことから、「女人高野」としても栄えました。境内の後ろにそびえる女体山の山中には奥の院があります。境内の「宝杖堂」には、お遍路の金剛杖を納める慣習があり、堂内には多くの杖が納められています。1番霊山寺から始まった四国八十八ヶ所の旅は、ここで結願となります。結願したのち、発願の寺である1番霊山寺へ感謝を伝えに戻る「お礼参り」や、弘法大師が眠るとされる高野山の奥の院へ参拝する習わしも、古くから広く行われています。${PRAYER}この後は、車でおよそ15分、前山のあたりで昼食にしましょう。`;

const LUNCH_MAEYAMA = `大窪寺から車で約15分。前山のあたりで昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、徒歩でおよそ1分、前山おへんろ交流サロンへ向かいましょう。`;

const OHENRO_SALON = `前山のあたりから徒歩で約1分。四国遍路の歴史を伝える資料館で、お遍路さんどうしが交流できる場としても親しまれています。館内の「へんろ資料展示室」には、江戸時代の紀行本や古地図、遍路が残した納札・納経帳など、四国遍路の歴史を物語る品々が展示されています。歩きや自転車で八十八ヶ所を巡り終えたお遍路さんに、巡礼を終えたことを証明する証明書を渡す制度もあります(車で巡った場合は対象外です。詳しくは公式の案内で確かめましょう)。この後は、車でおよそ19分、旧恵利家住宅へ向かいましょう。`;

const ERIKE = `前山おへんろ交流サロンから車で約19分。もとは別の場所にあった民家を、ここに移築したものです。香川県内最古とされる民家で、国の重要文化財に指定されています。見学時間や休館日は、公式の案内で確かめましょう。この後は、車でおよそ12分、道の駅津田の松原へ向かいましょう。`;

const TSUDA_MATSUBARA = `旧恵利家住宅から車で約12分。「日本の渚百選」に選ばれた津田の松原(琴林公園)のそばにある道の駅です。海沿いに黒松の松原が続き、散策できるほか、地元の特産品を扱う売店や食事処もあります。この後は、歩いておよそ5分、津田石清水神社へ向かいましょう。`;

const TSUDA_SHRINE = `道の駅津田の松原から歩いて約5分。仁和年間(885〜889)に、山城国(現在の京都府)の石清水八幡宮から分霊を迎えて創建されたと伝わる神社です。慶長5年(1600)、境内にため池を新たに造るため、現在地へ遷座したとされ、このとき氏子たちが神域に松を植えたのが、隣接する津田の松原の始まりといわれています。${PRAYER}見学を終えたら、道の駅に戻り、車で高松駅へ向かって、車を返しましょう。`;

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const currentSpots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, dayId: true, orderNo: true },
  });
  if (currentSpots.length !== Object.keys(expectedBefore).length) {
    throw new Error(`想定した${Object.keys(expectedBefore).length}件に対し、実際は${currentSpots.length}件でした。書き込みを止めます`);
  }
  for (const s of currentSpots) {
    const exp = expectedBefore[s.id];
    if (!exp || s.dayId !== exp.dayId || s.orderNo !== exp.orderNo) {
      throw new Error(`スポット${s.id}の場所が想定(${JSON.stringify(exp)})と違います(今: dayId=${s.dayId}, orderNo=${s.orderNo})。書き込みを止めます`);
    }
  }
  console.log(`[OK] 直す前の${Object.keys(expectedBefore).length}スポットの場所はすべて想定どおりです(消す${DELETE_SPOT_IDS.length}・直したあと${Object.keys(expectedBefore).length - DELETE_SPOT_IDS.length})`);

  console.log("\n[予定している内容]");
  console.log("Day1(5か所): 84番屋島寺11:09(60分)→85番八栗寺12:28(50分)→昼食/牟礼13:30(45分)→86番志度寺14:26(55分)→平賀源内記念館15:29(80分、終わり16:49)");
  console.log("Day2(7か所): 87番長尾寺9:00(45分)→88番大窪寺10:07(90分)→昼食/前山11:52(50分)→前山おへんろ交流サロン12:43(45分)→旧恵利家住宅13:47(55分)→道の駅津田の松原14:54(60分)→津田石清水神社15:59(45分、終わり16:44)");
  console.log("削除: やしまーる・四国村ミウゼアム(本文・説明文の見どころではないため。屋島寺・大窪寺は残す)");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(
    async (tx) => {
      // 1. やしまーる・四国村ミウゼアムを削除
      await tx.spotTransitLeg.deleteMany({ where: { spotId: { in: DELETE_SPOT_IDS } } });
      await tx.spot.deleteMany({ where: { id: { in: DELETE_SPOT_IDS } } });

      // 2. 残り全スポットのtransitLegsを削除(あとで正しい値を作り直す)
      const remainingIds = Object.keys(expectedBefore).filter((id) => !DELETE_SPOT_IDS.includes(id));
      await tx.spotTransitLeg.deleteMany({ where: { spotId: { in: remainingIds } } });

      // 3. Day1のorderNoを詰める(4→2,5→3,6→4,7→5。削除で空いた2・3から順に詰めるので衝突しない)
      await tx.spot.update({ where: { id: "035fa9e9-8afe-4a44-900a-866bf826c104" }, data: { orderNo: 2 } }); // 八栗寺
      await tx.spot.update({ where: { id: "2ca614f8-efc0-44d6-9a82-20b099fa64b7" }, data: { orderNo: 3 } }); // 道の駅源平の里むれ
      await tx.spot.update({ where: { id: "dd875664-b533-408f-b8d0-099a15d484b3" }, data: { orderNo: 4 } }); // 志度寺
      await tx.spot.update({ where: { id: "d2390b41-542d-4426-afb4-d281a44d6ee8" }, data: { orderNo: 5 } }); // 平賀源内記念館

      // 4. 各スポットの時刻・滞在・メモ・名前・点を直す
      type Update = { id: string; visitTime: Date; stayDurationMin: number; memo: string; name?: string; lat?: number; lng?: number };
      const updates: Update[] = [
        { id: "a125f0db-6fbd-40f7-8ae3-a3eb7b3a9e7f", visitTime: dt(11, 9), stayDurationMin: 60, memo: YASHIMAJI }, // 屋島寺
        { id: "035fa9e9-8afe-4a44-900a-866bf826c104", visitTime: dt(12, 28), stayDurationMin: 50, memo: YAKURIJI }, // 八栗寺
        {
          id: "2ca614f8-efc0-44d6-9a82-20b099fa64b7",
          visitTime: dt(13, 30),
          stayDurationMin: 45,
          memo: LUNCH_MURE,
          lat: 34.3330559,
          lng: 134.1565647,
          name: "牟礼のあたりで昼食",
        }, // 道の駅源平の里むれ(点を国道11号・node307663350に。名前を昼食の形に)
        { id: "dd875664-b533-408f-b8d0-099a15d484b3", visitTime: dt(14, 26), stayDurationMin: 55, memo: SHIDOJI }, // 志度寺
        { id: "d2390b41-542d-4426-afb4-d281a44d6ee8", visitTime: dt(15, 29), stayDurationMin: 80, memo: GENNAI_MUSEUM }, // 平賀源内記念館

        { id: "b592c57a-1a6b-46c8-a912-b95eff8eb2c9", visitTime: dt(9, 0), stayDurationMin: 45, memo: NAGAOJI }, // 長尾寺
        { id: "92d5b3d1-b373-4737-a3f9-1a86c7f0e9aa", visitTime: dt(10, 7), stayDurationMin: 90, memo: OKUBOJI }, // 大窪寺(110分→90分)
        {
          id: "e6c70f60-3acf-4333-9aef-0474c6ac12a6",
          visitTime: dt(11, 52),
          stayDurationMin: 50,
          memo: LUNCH_MAEYAMA,
          lat: 34.2212776,
          lng: 134.1736959,
          name: "前山のあたりで昼食",
        }, // 道の駅ながお(点を志度山川線・node540517758に。名前を昼食の形に)
        { id: "d03d6b1e-c15a-445e-b42a-7f16f7eada88", visitTime: dt(12, 43), stayDurationMin: 45, memo: OHENRO_SALON }, // 前山おへんろ交流サロン
        { id: "d8ad3974-d847-458b-854d-1e4a97ab842b", visitTime: dt(13, 47), stayDurationMin: 55, memo: ERIKE }, // 旧恵利家住宅
        { id: "8c0c54e8-eeb0-4413-b136-c2e1af632bc9", visitTime: dt(14, 54), stayDurationMin: 60, memo: TSUDA_MATSUBARA }, // 道の駅津田の松原
        { id: "fee7ef8a-2896-44c1-86a7-b5c5150bb3c3", visitTime: dt(15, 59), stayDurationMin: 45, memo: TSUDA_SHRINE }, // 津田石清水神社
      ];
      for (const u of updates) {
        await tx.spot.update({
          where: { id: u.id },
          data: {
            visitTime: u.visitTime,
            stayDurationMin: u.stayDurationMin,
            memo: u.memo,
            ...(u.name !== undefined ? { name: u.name } : {}),
            ...(u.lat !== undefined ? { lat: u.lat } : {}),
            ...(u.lng !== undefined ? { lng: u.lng } : {}),
          },
        });
      }

      // 5. transitLegsを作り直す(1日の最初のスポットには付けない)
      type Leg = { spotId: string; mode: "walk" | "car"; min: number };
      const legs: Leg[] = [
        // Day1
        { spotId: "035fa9e9-8afe-4a44-900a-866bf826c104", mode: "car", min: 19 }, // 屋島寺→八栗登山口(八栗寺)
        { spotId: "2ca614f8-efc0-44d6-9a82-20b099fa64b7", mode: "car", min: 12 }, // 八栗登山口→昼食(牟礼)
        { spotId: "dd875664-b533-408f-b8d0-099a15d484b3", mode: "car", min: 11 }, // 昼食→志度寺
        { spotId: "d2390b41-542d-4426-afb4-d281a44d6ee8", mode: "car", min: 8 }, // 志度寺→平賀源内記念館

        // Day2
        { spotId: "92d5b3d1-b373-4737-a3f9-1a86c7f0e9aa", mode: "car", min: 22 }, // 長尾寺→大窪寺
        { spotId: "e6c70f60-3acf-4333-9aef-0474c6ac12a6", mode: "car", min: 15 }, // 大窪寺→昼食(前山)
        { spotId: "d03d6b1e-c15a-445e-b42a-7f16f7eada88", mode: "walk", min: 1 }, // 昼食→前山おへんろ交流サロン(56m)
        { spotId: "d8ad3974-d847-458b-854d-1e4a97ab842b", mode: "car", min: 19 }, // 前山おへんろ交流サロン→旧恵利家住宅
        { spotId: "8c0c54e8-eeb0-4413-b136-c2e1af632bc9", mode: "car", min: 12 }, // 旧恵利家住宅→道の駅津田の松原
        { spotId: "fee7ef8a-2896-44c1-86a7-b5c5150bb3c3", mode: "walk", min: 5 }, // 道の駅津田の松原→津田石清水神社(342m、車は道の駅に置く)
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
