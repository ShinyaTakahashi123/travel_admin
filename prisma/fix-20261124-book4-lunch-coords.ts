/**
 * fix-20261124-book4-review.ts のバグの直し忘れ。updates配列にlat/lngを追加したのに、
 * 実際のtx.spot.update()のdataオブジェクトにlat/lngを渡していなかったため、
 * 2日目・3日目の昼食スポットの点が、レビュー済みの点(国道321号の点・宿毛駅バス停)に
 * 直らず、元の点(道の駅・宿毛の市街そのものの点)のまま本番に書き込まれていた。
 * この2スポットの点だけを、レビュー済みの値に直す。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-book4-lunch-coords.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-book4-lunch-coords.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const FIXES = [
  {
    id: "65456fc4-6bd6-457d-a74b-27f73df196ef",
    name: "三崎のあたりで昼食",
    beforeLat: 32.793457,
    beforeLng: 132.883227,
    lat: 32.7909417,
    lng: 132.877836,
  },
  {
    id: "5687cb26-b924-41cb-bb34-ad9a12bd9309",
    name: "宿毛駅のあたりで昼食",
    beforeLat: 32.931675,
    beforeLng: 132.71402,
    lat: 32.9321476,
    lng: 132.7135069,
  },
];

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  for (const f of FIXES) {
    const s = await prisma.spot.findUniqueOrThrow({ where: { id: f.id } });
    console.log(`[確認] ${s.name} lat=${s.lat} lng=${s.lng}`);
    if (s.name !== f.name) throw new Error(`名前が想定(${f.name})と違います。書き込みを止めます`);
    if (Math.abs(Number(s.lat) - f.beforeLat) > 0.0001 || Math.abs(Number(s.lng) - f.beforeLng) > 0.0001) {
      throw new Error(`座標が想定(${f.beforeLat},${f.beforeLng})と違います。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の2スポットはすべて想定どおりです");

  if (!COMMIT) {
    console.log("\n[予定している直し]");
    for (const f of FIXES) console.log(`  ${f.name}: [${f.beforeLat},${f.beforeLng}] → [${f.lat},${f.lng}]`);
    return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
  }

  for (const f of FIXES) {
    await prisma.spot.update({ where: { id: f.id }, data: { lat: f.lat, lng: f.lng } });
  }
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
