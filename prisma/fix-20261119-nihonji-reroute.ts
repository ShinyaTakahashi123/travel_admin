/**
 * b70cea19(鋸山の地獄のぞきと日本寺、絶景とスリルを楽しむ房総日帰りプラン)day1の直し。
 *
 * 【問題】日本寺公式(https://www.nihonji.jp/)に「表参道からお越しの方は、境内に入るまでの
 * 遊歩道に落石があり通行止めとなっています。鋸山観光自動車道からの迂回路をご利用ください。」
 * とあり、再開予定は示されていない。今までのしおりは、日本寺の大仏広場から仁王門をくぐって
 * 表参道を下り保田の町へ向かう設定で、この道順が歩けない(企画運営2026-11-19 22:0x、
 * 内容確認1発見)。
 *
 * 【直す内容】表参道を下りる代わりに、来た道を山頂駅まで戻ってロープウェーで山麓駅へ下り、
 * 浜金谷駅から道の駅保田小学校までタクシーで移動する(浜金谷→保田の電車は、浜金谷駅着が
 * 12:40ごろになり12:11発に間に合わず、次の13:11発では1日の終わりが17時を過ぎるため不採用。
 * 法務・内容確認1と協議のうえタクシー案に決定)。
 *
 * 区間の分の出典:
 * - 大仏広場→山頂駅 徒歩40分: 日本寺公式(https://www.nihonji.jp/境内案内/)
 *   「同じ（西口）管理所まで戻る場合は30～40分ほどの登山が必要」の長いほう(西口管理所より
 *   先にある山頂駅のため)。1区間25分を超えるが、itinerary-rules.md 387行の例外
 *   (乗り物のない広い境内の中の上り下りで、公式に分数があるもの)にあたり、内容確認1・法務
 *   の両方が例外として認めた(2026-11-19)。
 * - ロープウェー待ち10分: 鋸山ロープウェー公式(https://www.mt-nokogiri.co.jp/pc/p040000.php)
 *   「通常15分間隔で運転」より、前例(No17)と同じ10分。
 * - ロープウェー乗車4分: 同公式「所要時間は片道約4分」。
 * - 山麓駅→浜金谷駅 徒歩11分: routing.openstreetmap.de routed-foot、766.1m→ceil(766.1/75)=11分。
 * - 浜金谷駅→道の駅保田小学校 タクシー15分: 浜金谷→保田間の国道127号は、台風25号の土砂災害で
 *   通行止め中(千葉県公式 https://www.pref.chiba.lg.jp/doukan/douroiji/kiseijyouhou.html
 *   更新日令和8年11月19日、報道 https://city.pier.news/article/524782)。富津館山道路経由
 *   (浜金谷駅→富津金谷IC→鋸南保田IC→道の駅保田小学校)でOSRM car routingを区間ごとに測定、
 *   合計6828.2m・557.0秒→ceil(557/60)=10分+5分(車区間の決まり分。タクシーは前もって予約する
 *   前提のため、待ち時間ではない)=15分。
 *
 * 法務OK(2026-11-19 22:31)・内容確認1OK(2026-11-19、387行の例外・大黒山展望台の冬の一文を含む)。
 * note: itinerary-rules.md 387行の例外(境内の上り)・内容確認1と法務が認めた。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-20261119-nihonji-reroute.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";

const commit = process.argv.includes("--commit");
const ITINERARY_ID = "b70cea19-5343-44a7-b398-e534425c1827";

const SPOT1_ID = "47e59848-95fa-44a4-87df-7f9c23e518c0"; // 鋸山ロープウェー
const SPOT4_ID = "1e586aed-6aab-4ee7-8e29-37274ad135e2"; // 日本寺（鋸山）
const SPOT5_ID = "a91281c7-b561-4780-a197-a1a84dcebd31"; // 道の駅 保田小学校
const SPOT6_ID = "79b7fade-7cba-41b0-b0d1-1509f65e3bbd"; // 菱川師宣記念館
const SPOT7_ID = "c9507afa-fc0d-48ba-8b24-cd8c3a8a826a"; // 源頼朝上陸地
const SPOT8_ID = "1655374d-4325-4c6b-8e18-54164d9eb9ce"; // 大黒山展望台

const DESC_BEFORE =
  "東京湾を見渡す「地獄のぞき」で知られる鋸山へ、ロープウェーで登ります。日本寺の百尺観音や大仏にお参りしたら、表参道を下って保田の町へ。廃校を活かした道の駅 保田小学校で昼食をとり、菱川師宣記念館、源頼朝の上陸地、勝山の大黒山展望台まで、鋸南町を南へ歩いてめぐる日帰りプランです。";
const DESC_AFTER =
  "東京湾を見渡す「地獄のぞき」で知られる鋸山へ、ロープウェーで登ります。日本寺の百尺観音や大仏にお参りしたら、ロープウェーで山麓駅へ下り、タクシーで保田の町へ。廃校を活かした道の駅 保田小学校で昼食をとり、菱川師宣記念館、源頼朝の上陸地、勝山の大黒山展望台まで、鋸南町を南へ歩いてめぐる日帰りプランです。";

const SPOT1_BEFORE =
  "この旅は電車と歩きでめぐります。JR内房線の浜金谷駅から、国道127号線を館山方面へ歩いて約8分で山麓駅へ。鋸山ロープウェーで山頂駅へ上ります。片道およそ4分の空中散歩です。むき出しの岩壁が連なる鋸山は、その名のとおり鋸の形をした山並みで、山頂からは東京湾や、天気がよければ富士山まで見渡せます。荒天の日は運転を休むことがあるので、公式の案内で確かめましょう。山頂駅からは、日本寺の西口管理所から境内に入ります。";
const SPOT1_AFTER =
  "この旅は、電車と歩きに、タクシーを少し組み合わせてめぐります。JR内房線の浜金谷駅から、国道127号線を館山方面へ歩いて約8分で山麓駅へ。鋸山ロープウェーで山頂駅へ上ります。片道およそ4分の空中散歩です。むき出しの岩壁が連なる鋸山は、その名のとおり鋸の形をした山並みで、山頂からは東京湾や、天気がよければ富士山まで見渡せます。荒天の日は運転を休むことがあるので、公式の案内で確かめましょう。山頂駅からは、日本寺の西口管理所から境内に入ります。";

const SPOT4_BEFORE =
  "百尺観音から境内の山道を下り、千五百羅漢などにお参りしながら大仏広場へ。日本寺は、聖武天皇の勅詔を受けた行基によって神亀2年（725年）に開かれたと伝わる寺で、関東最古の勅願所とされます。大仏（薬師瑠璃光如来）は、天明3年（1783年）に大野甚五郎英令が27人の門弟とともに、3年をかけて岩山に彫ったものが原型で、昭和の修復を経て今の姿になりました。石橋山の戦いに敗れて安房に逃れた源頼朝が、再起を願って手植えしたと伝わる「頼朝蘇鉄」も境内に残っています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。お参りのあとは、元禄7年（1694年）に再建された仁王門をくぐって表参道の石段を下り、保田の町へ向かいましょう。";
const SPOT4_AFTER =
  "百尺観音から境内の山道を下り、千五百羅漢などにお参りしながら大仏広場へ。日本寺は、聖武天皇の勅詔を受けた行基によって神亀2年（725年）に開かれたと伝わる寺で、関東最古の勅願所とされます。大仏（薬師瑠璃光如来）は、天明3年（1783年）に大野甚五郎英令が27人の門弟とともに、3年をかけて岩山に彫ったものが原型で、昭和の修復を経て今の姿になりました。石橋山の戦いに敗れて安房に逃れた源頼朝が、再起を願って手植えしたと伝わる「頼朝蘇鉄」も境内に残っています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。お参りのあとは、来た道を山頂駅まで戻り、ロープウェーで山麓駅へ下りましょう。山頂駅までは、上り坂の参道を40分ほど歩きます。歩きやすい靴で、焦らず戻りましょう。";

const SPOT5_BEFORE =
  "日本寺の表参道を下りて保田の町を歩き、道の駅 保田小学校へ。廃校になった小学校を活かして生まれ変わった道の駅で、名前も当時の小学校名をそのまま使い、あちこちに小学校の面影が残っています。宿泊施設も備えた、全国でも珍しい道の駅です。地元の農産物を中心にそろえた直売所もあります。ここで昼食にしましょう。";
const SPOT5_AFTER =
  "山頂駅まで戻ってロープウェーで山麓駅へ下り、浜金谷駅まで歩いたら、タクシーで道の駅 保田小学校へ向かいましょう。タクシーは、前もって予約しておくと安心です。廃校になった小学校を活かして生まれ変わった道の駅で、名前も当時の小学校名をそのまま使い、あちこちに小学校の面影が残っています。宿泊施設も備えた、全国でも珍しい道の駅です。地元の農産物を中心にそろえた直売所もあります。ここで昼食にしましょう。";

const SPOT8_BEFORE =
  "竜島から勝山の町へ歩いて、大黒山展望台へ。勝山海岸の上にそびえる大黒山の頂上にある展望台で、ふもとから歩いて10分ほどで登れます。城の形をした展望塔からは、眼下に勝山漁港や町並み、緑の濃い嶺岡の山並み、天気がよければ富士山や伊豆七島も眺められます。上り道では足元に気をつけましょう。鋸山の絶景と、保田・勝山の歴史をめぐる旅を、ここで締めくくりましょう。帰りは、安房勝山駅から内房線で。";
const SPOT8_AFTER =
  "竜島から勝山の町へ歩いて、大黒山展望台へ。勝山海岸の上にそびえる大黒山の頂上にある展望台で、ふもとから歩いて10分ほどで登れます。城の形をした展望塔からは、眼下に勝山漁港や町並み、緑の濃い嶺岡の山並み、天気がよければ富士山や伊豆七島も眺められます。上り道では足元に気をつけましょう。冬は日の入りが早いので、特に気をつけましょう。鋸山の絶景と、保田・勝山の歴史をめぐる旅を、ここで締めくくりましょう。帰りは、安房勝山駅から内房線で。";

const utc = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));

async function main() {
  const it = await prisma.itinerary.findUnique({
    where: { id: ITINERARY_ID },
    select: { id: true, description: true, status: true },
  });
  if (!it) throw new Error("しおりが見つかりません: " + ITINERARY_ID);
  if (it.status !== "published") throw new Error("status=" + it.status + "、publishedではありません");
  if (it.description !== DESC_BEFORE) {
    console.log("現在のdescription:\n" + it.description);
    throw new Error("現在のdescriptionが想定と一致しません");
  }

  const spots = await prisma.spot.findMany({
    where: { id: { in: [SPOT1_ID, SPOT4_ID, SPOT5_ID, SPOT6_ID, SPOT7_ID, SPOT8_ID] } },
    select: { id: true, name: true, memo: true, visitTime: true },
  });
  const byId = new Map(spots.map((s) => [s.id, s]));
  const checks: [string, string, string][] = [
    [SPOT1_ID, "鋸山ロープウェー", SPOT1_BEFORE],
    [SPOT4_ID, "日本寺（鋸山）", SPOT4_BEFORE],
    [SPOT5_ID, "道の駅 保田小学校", SPOT5_BEFORE],
    [SPOT8_ID, "大黒山展望台", SPOT8_BEFORE],
  ];
  for (const [id, name, before] of checks) {
    const s = byId.get(id);
    if (!s) throw new Error("スポットが見つかりません: " + name);
    if (s.memo !== before) {
      console.log(`■ ${name} 現在のmemo:\n${s.memo}`);
      throw new Error(`${name} のmemoが想定と一致しません`);
    }
    console.log(`[OK] ${name} のmemoは想定どおり`);
  }

  const legs = await prisma.spotTransitLeg.findMany({
    where: { spotId: SPOT5_ID },
    orderBy: { orderNo: "asc" },
  });
  if (legs.length !== 1 || legs[0].transitMode !== "walk" || legs[0].transitDurationMin !== 55) {
    console.log("現在のspot5 legs:", legs);
    throw new Error("spot5の現在の区間が想定(徒歩55分の1区間)と一致しません");
  }
  console.log("[OK] 道の駅 保田小学校の区間は想定どおり(徒歩55分の1区間)");

  console.log("\n=== 書き込む内容 ===");
  console.log("description:\n" + DESC_AFTER);
  console.log("\n鋸山ロープウェー memo:\n" + SPOT1_AFTER);
  console.log("\n日本寺（鋸山） memo:\n" + SPOT4_AFTER);
  console.log("\n道の駅 保田小学校 memo・visitTime 13:00:\n" + SPOT5_AFTER);
  console.log("\n菱川師宣記念館 visitTime 14:15");
  console.log("源頼朝上陸地 visitTime 15:30");
  console.log("\n大黒山展望台 memo・visitTime 16:20:\n" + SPOT8_AFTER);
  console.log(
    "\n道の駅 保田小学校への区間(5つ、合計80分): 徒歩40分/その他10分(ロープウェー待ち)/その他4分(ロープウェー乗車)/徒歩11分/タクシー15分"
  );

  if (!commit) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: DESC_AFTER } });
    await tx.spot.update({ where: { id: SPOT1_ID }, data: { memo: SPOT1_AFTER } });
    await tx.spot.update({ where: { id: SPOT4_ID }, data: { memo: SPOT4_AFTER } });
    await tx.spot.update({
      where: { id: SPOT5_ID },
      data: { memo: SPOT5_AFTER, visitTime: utc(13, 0) },
    });
    await tx.spot.update({ where: { id: SPOT6_ID }, data: { visitTime: utc(14, 15) } });
    await tx.spot.update({ where: { id: SPOT7_ID }, data: { visitTime: utc(15, 30) } });
    await tx.spot.update({
      where: { id: SPOT8_ID },
      data: { memo: SPOT8_AFTER, visitTime: utc(16, 20) },
    });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: SPOT5_ID } });
    await tx.spotTransitLeg.createMany({
      data: [
        { spotId: SPOT5_ID, orderNo: 1, transitMode: "walk", transitDurationMin: 40, transitLine: null },
        { spotId: SPOT5_ID, orderNo: 2, transitMode: "other", transitDurationMin: 10, transitLine: null },
        { spotId: SPOT5_ID, orderNo: 3, transitMode: "other", transitDurationMin: 4, transitLine: "鋸山ロープウェー" },
        { spotId: SPOT5_ID, orderNo: 4, transitMode: "walk", transitDurationMin: 11, transitLine: null },
        { spotId: SPOT5_ID, orderNo: 5, transitMode: "taxi", transitDurationMin: 15, transitLine: null },
      ],
    });
  });
  console.log("\n書き込みました。");
}

main().finally(() => prisma.$disconnect());
