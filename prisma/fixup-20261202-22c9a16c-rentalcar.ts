/**
 * 公開中「22c9a16c 青い池とラベンダー畑、パッチワークの丘を巡る日帰りプラン」
 * のレンタカーの借り方を直す(企画運営2026-12-02指示。docs/specs/20261202-followup-fix.md。
 * もとの指摘は法務、docs/content/20261128-detour-followup.md)。
 *
 * 【問題】memoは「JR美瑛駅の近くでレンタカーを借りて」が前提だが、大手(トヨタレンタリース・
 * ニッポンレンタカー・タイムズカーレンタル)の公式店舗検索で、美瑛町・美瑛駅に営業中の店舗を
 * 確認できなかった(美瑛駅の駅レンタカーは2020年閉店、トヨタの美瑛町ムニシパルコードの
 * 検索結果も旭川市の店舗のみ)。
 *
 * 【直し方(2026-12-02 法務・内容確認1指摘で旭川空港から旭川駅に修正)】旭川空港は
 * タイムズカー旭川空港前店が9:00開店で、1か所目9:30着・空港まで21分・手続き15分では
 * 8:54出発が必要で間に合わない(法務・内容確認1指摘)。旭川駅前のトヨタレンタリース
 * 旭川駅前店(公式 https://rent.toyota.co.jp/shop/?muni=01204「JR旭川駅より徒歩2分」、
 * 2026年12月は8:00〜19:00、休業日なし)に変更した。8:00開店なら、1か所目9:30着・
 * 36分・手続き15分の8:39出発にも十分間に合う。区間はmeasure-routeで測り直した(car、
 * ceil+5分、旭川駅43.7627501,142.3579263):
 *   旭川駅→1(ケンとメリーの木): 22739m/30.9分→ceil31+5=36分(旧: 美瑛駅9分)
 *   8(北西の丘展望公園)→旭川駅: 22865m/31.7分→ceil32+5=37分(旧: 美瑛駅10分)
 * どちらもDBのleg行ではなく、memo本文中の説明のみ(1か所目は入りのleg行がなく、8は
 * 帰りの文のみでleg行は変更なし)。時刻・滞在・並び・ほかのメモ・説明文は変更しない。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "22c9a16c-f753-481c-b2a1-e2c542feb897";

const SPOT1_ID = "234fc458-5f82-4d8d-a54e-c913ab86d1ea"; // ケンとメリーの木
const SPOT8_ID = "320aa224-2127-44ed-873d-65342674f1f4"; // 北西の丘展望公園

const OLD_MEMO: Record<string, string> = {
  [SPOT1_ID]:
    "JR美瑛駅の近くでレンタカーを借りて(手続きに15分ほど)、車でおよそ9分、丘の畑の中にぽつんと立つ一本の木が、この旅のスタートです。一見ポプラと呼ばれることが多いのですが、正式にはセイヨウハコヤナギ、通称イタリアヤマナラシという品種にあたります。1976年に放送された日産スカイライン(4代目)のCM「地図のない旅」のロケ地となり、劇中の主人公カップル「ケン」と「メリー」の名前にちなんでこの愛称で呼ばれるようになりました。樹齢は100年を超え、高さは約30mにも達する堂々とした姿です。木のまわりは今も農家の方が使っている私有地のため、道路から静かに眺め、畑の中へは立ち入らないようにしましょう。この後は、車でおよそ31分、十勝岳望岳台へ向かいましょう。",
  [SPOT8_ID]:
    "新栄の丘展望公園から車でおよそ15分、美瑛の丘めぐりの締めくくりとなる北西の丘展望公園に着きます。ゆるやかな丘の上に、ピラミッド形をした白い展望台が立っていて、階段を上ると、十勝岳連峰まで続く丘陵地帯をぐるりと見渡せます。園内には季節ごとの花々も植えられ、ラベンダーが咲く時期には、紫の畝と丘の起伏が織りなす眺めを楽しめます。見学を終えたら、車でおよそ10分のJR美瑛駅でレンタカーを返して、帰りましょう。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT1_ID]:
    "旭川駅でレンタカーを借りて(手続きに15分ほど)、車でおよそ36分、丘の畑の中にぽつんと立つ一本の木が、この旅のスタートです。一見ポプラと呼ばれることが多いのですが、正式にはセイヨウハコヤナギ、通称イタリアヤマナラシという品種にあたります。1976年に放送された日産スカイライン(4代目)のCM「地図のない旅」のロケ地となり、劇中の主人公カップル「ケン」と「メリー」の名前にちなんでこの愛称で呼ばれるようになりました。樹齢は100年を超え、高さは約30mにも達する堂々とした姿です。木のまわりは今も農家の方が使っている私有地のため、道路から静かに眺め、畑の中へは立ち入らないようにしましょう。この後は、車でおよそ31分、十勝岳望岳台へ向かいましょう。",
  [SPOT8_ID]:
    "新栄の丘展望公園から車でおよそ15分、美瑛の丘めぐりの締めくくりとなる北西の丘展望公園に着きます。ゆるやかな丘の上に、ピラミッド形をした白い展望台が立っていて、階段を上ると、十勝岳連峰まで続く丘陵地帯をぐるりと見渡せます。園内には季節ごとの花々も植えられ、ラベンダーが咲く時期には、紫の畝と丘の起伏が織りなす眺めを楽しめます。見学を終えたら、車でおよそ37分の旭川駅でレンタカーを返して、帰りましょう。",
};

async function main() {
  const it = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { id: true, title: true, status: true } });
  if (!it) throw new Error("しおりが見つかりません");
  if (it.status !== "published") throw new Error(`想定外の状態です: ${it.status}`);

  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT1_ID, SPOT8_ID] } }, select: { id: true, name: true, memo: true } });
  for (const s of spots) {
    if (s.memo !== OLD_MEMO[s.id]) throw new Error(`想定と違います(memo, ${s.name})`);
  }

  console.log("[確認]");
  for (const s of spots) {
    console.log(`  ${s.name}`);
    console.log(`  旧: ${OLD_MEMO[s.id]}`);
    console.log(`  新: ${NEW_MEMO[s.id]}`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    for (const id of [SPOT1_ID, SPOT8_ID]) {
      await tx.spot.update({ where: { id }, data: { memo: NEW_MEMO[id] } });
    }
    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: it.title,
          note: "企画運営指示(2026-12-02、別件の直し)により、レンタカーの借り方を直した。JR美瑛駅に営業中の店舗を公式で確認できなかったため旭川空港にしたが、空港の店は9:00開店で1か所目9:30着に間に合わないと法務・内容確認1に指摘され、旭川駅前のトヨタレンタリース旭川駅前店(公式、8:00開店)に変更した。旭川駅→ケンとメリーの木36分、北西の丘展望公園→旭川駅37分(measure-route、ceil+5分)。時刻・滞在・並び・ほかのメモ・説明文は変更なし。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
