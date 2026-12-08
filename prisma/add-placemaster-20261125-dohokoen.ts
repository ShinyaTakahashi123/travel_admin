/**
 * #15つくば(625bdb23)に新しく追加する洞峰公園スポット用のPlaceMasterを作る。
 * 地質標本館(企画運営の確認で、公開中のd20ff955「筑波宇宙センターとエキスポセンターを学ぶ
 * 日帰り旅」とJAXA・エキスポ・地図科学館と合わせて4か所重なるため不可)の代わりに追加する
 * (企画運営2026-11-25指示)。
 * 点は、決まり377(広い公園は境界の中心でなく、入口・案内所などの名前つきの点)に従い、
 * バス停ではなくOSM node 5099551777(name="Lakeside Plaza"、name:ja="洞峰公園"、
 * place=square、洞峰沼のほとりの広場、内容確認1の指摘で特定)を使う。36.0614152,140.1229931。
 * category="park"。敷地面積20.0ha(茨城県議会資料
 * https://www.pref.ibaraki.jp/gikai/report/kenyushisetsu/02/2-1.pdf の「洞峰公園の概要」表)
 * の広い公園のため、isWideArea=true(法務指摘)。項目の付け方は、同じしおりの地図と測量の
 * 科学館のPlaceMaster(0c2c89ee-28b1-4091-8021-3ff1929e51d8)を手本にそろえる。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/add-placemaster-20261125-dohokoen.ts
 *   本登録     : npm run prod -- npx tsx prisma/add-placemaster-20261125-dohokoen.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const MODEL_PM_ID = "0c2c89ee-28b1-4091-8021-3ff1929e51d8"; // 地図と測量の科学館(手本)

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const existing = await prisma.placeMaster.findFirst({ where: { name: "洞峰公園" } });
  if (existing) throw new Error(`同名のPlaceMasterが既に存在します(${existing.id})。書き込みを止めます`);

  const model = await prisma.placeMaster.findUniqueOrThrow({ where: { id: MODEL_PM_ID }, select: { source: true, prefectureAreaId: true } });
  console.log("[手本] 地図と測量の科学館PlaceMaster:", JSON.stringify(model));

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  const pm = await prisma.placeMaster.create({
    data: {
      name: "洞峰公園",
      address: "茨城県つくば市二の宮2-20",
      lat: 36.0614152,
      lng: 140.1229931,
      prefectureAreaId: model.prefectureAreaId,
      category: "park",
      isWideArea: true,
      source: model.source,
      positionSource: "osm",
      websiteUrl: null,
    },
  });
  console.log("作成したPlaceMaster id:", pm.id);
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
