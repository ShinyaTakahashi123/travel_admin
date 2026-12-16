/**
 * 36-02 鳥取城跡(久松公園)の2件のPlaceMaster結び付け(企画運営2026-12-16指示)。
 * register-plan-c.tsの登録時に、点が違うため「保留」になった2件を、座標は変えずに
 * 既存のPlaceMasterへそのまま結び付ける。
 * - 鳥取城跡(久松公園) → 既存PlaceMaster 90776992-4000-460e-ae2e-a54170d475ba「鳥取城跡」
 *   (企画運営の判断: 久松公園全体を表す点のため、スポットが二ノ丸跡の点でも同じ場所として扱う)
 * - 鳥取県立博物館 → 既存PlaceMaster 6d83f3ef-450a-4a05-bc25-1fd520717bdf「鳥取県立博物館」
 *   (企画運営の判断: 数mの差で同じ場所)
 * 公開のあとに実行する(企画運営指示: 公開前の中身を動かさないため)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/link-placemaster-20261216-tottori02.ts
 *   本登録     : npm run prod -- npx tsx prisma/link-placemaster-20261216-tottori02.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "0047bff7-fc3c-4159-bcaf-0825cd9f7bc0";

const TARGETS: { spotName: string; masterId: string; masterName: string }[] = [
  { spotName: "鳥取城跡(久松公園)", masterId: "90776992-4000-460e-ae2e-a54170d475ba", masterName: "鳥取城跡" },
  { spotName: "鳥取県立博物館", masterId: "6d83f3ef-450a-4a05-bc25-1fd520717bdf", masterName: "鳥取県立博物館" },
];

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUnique({
    where: { id: ITINERARY_ID },
    select: { id: true, title: true, status: true, days: { select: { spots: { select: { id: true, name: true, placeMasterId: true } } } } },
  });
  if (!it) throw new Error("しおりが見つかりません");
  if (it.status !== "published") throw new Error(`status=${it.status}で、公開前です。公開のあとに実行してください`);
  console.log(`[OK] ${it.id}（${it.status}）${it.title}`);

  const allSpots = it.days.flatMap((d) => d.spots);

  for (const t of TARGETS) {
    const hits = allSpots.filter((s) => s.name === t.spotName);
    if (hits.length !== 1) throw new Error(`「${t.spotName}」が${hits.length}件です(1件であること)`);
    const sp = hits[0];
    if (sp.placeMasterId) throw new Error(`「${t.spotName}」はすでにplaceMasterIdがあります(${sp.placeMasterId})`);

    const master = await prisma.placeMaster.findUnique({ where: { id: t.masterId }, select: { id: true, name: true, lat: true, lng: true } });
    if (!master) throw new Error(`PlaceMaster ${t.masterId} が見つかりません`);
    if (master.name !== t.masterName) throw new Error(`PlaceMaster ${t.masterId} の名前が想定と違います(${master.name})`);

    console.log(`  結び付け予定: スポット「${sp.name}」(${sp.id}) → PlaceMaster「${master.name}」(${master.id}) ${master.lat},${master.lng}(座標は変えない)`);

    if (COMMIT) {
      const r = await prisma.spot.updateMany({ where: { id: sp.id, placeMasterId: null }, data: { placeMasterId: master.id } });
      if (r.count !== 1) throw new Error(`結び付けに失敗(すでに変わっている): ${t.spotName}`);
      console.log(`  書き込みました: ${sp.name} → ${master.id}`);
    }
  }

  if (!COMMIT) return console.log("\n確認モードです。問題なければ --commit を付けて実行してください。");
  console.log("\n完了しました。");
}
main().finally(() => prisma.$disconnect());
