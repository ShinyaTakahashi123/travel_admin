/**
 * 公開中「秩父神社と長瀞ライン下り、定番の秩父を巡る日帰りプラン」(b0b18b71)、
 * 「宝登山山頂」(34a0faf8。2026-12-16に座標をOSMの頂上へ直し済み)→
 * 「宝登山小動物公園」(6433e0bd)の歩きの区間を、5分→7分に直す(企画運営2026-12-16指示)。
 *
 * 【測り直し】measure-route.ts foot で、直した後の宝登山山頂の点(36.093132,139.091622)→
 * 宝登山小動物公園(36.094534,139.092012)は454m→6.1分→ceil(454/75)=7分
 * (決まり: 歩きは道のり÷75の切り上げ。itinerary-rules.md 408行)。
 * 直す前の点(36.091125,139.093264)でも500m→ceil(500/75)=7分で同じ値になるため、
 * 今回の座標の直し自体はこの区間の分数に影響しない(もともとDBの値「5分」が
 * 正しい値「7分」と食いちがっていた)。
 *
 * 【メモの文】宝登山山頂の結びの文・宝登山小動物公園の書き出しの文のどちらにも、
 * この区間の分数を書いた言葉(「およそ5分」などの数字)はない(宝登山山頂「この後は、
 * 歩いて宝登山小動物公園へ向かいましょう。」、宝登山小動物公園「宝登山山頂から歩いて
 * すぐ、宝登山小動物公園に着きます。」。本番のメモ全8件をgrepして確認済み)。
 * 直す文はなし。
 *
 * 【時刻のずれ】2分遅れる。宝登山小動物公園は最後の行き先のため、後ろにずらす
 * スポットはない。終わりの時刻は16:43→16:45(日帰りの終わりの決まり15:00〜17:00
 * (itinerary-rules.md 57行)の範囲内)。
 *
 * 【重要・別途ご判断ください】宝登山小動物公園の公式の営業時間は10:00〜16:00
 * (季節により変更あり)、入園券の発売は閉園30分前まで=15:30まで
 * (出典: https://hodosan-ropeway.co.jp/zoo/ )。この直し後の到着16:00はもちろん、
 * 直す前の到着15:58でも、すでに入園券発売の締切(15:30)を過ぎており、着いても
 * 入園できないおそれがある。これは今回の座標・分数の直しとは別の、もともとの
 * 問題のため、このスクリプトでは触れていない。
 *
 * 【この日のほかの区間の測り直し(すべてmeasure-route.tsで確認。この区間以外は
 * 変更しない)】
 * - 秩父神社→秩父まつり会館(walk, DBの値3分): 493m→ceil(493/75)=7分。DBの値(3分)・
 *   メモの文(両スポットとも「およそ3分」)と4分の食いちがいがあるが、今回の指示の対象
 *   (宝登山山頂→小動物公園)ではないため直していない
 * - 秩父まつり会館→羊山公園(car, DBの値7分): 1828m、OSRM所要3.8分。
 *   3.8×1.5+5=10.7分までは直さない決まり(itinerary-rules.md 413行)の範囲内。問題なし
 * - 羊山公園→長瀞岩畳(car, DBの値15分): 14825m、OSRM所要14.8分。
 *   14.8×1.5+5=27.2分までは直さない範囲内。問題なし
 * - 長瀞岩畳→長瀞ライン下り(car, DBの値8分): 548m、OSRM所要1.4分。
 *   1.4×1.5+5=7.1分で、DBの値(8分)がわずかに超えている(乗船の手続きなどの
 *   ゆとりとも考えられる)。今回の指示の対象ではないため直していない
 * - 長瀞ライン下り→宝登山神社(car, DBの値5分): 648m、OSRM所要1.3分。
 *   1.3×1.5+5=6.95分までは直さない範囲内。問題なし
 * - 宝登山神社→宝登山山頂(ropeway、other、10分): OSRM/routed-footでは測れない
 *   乗り物のため対象外(前回の報告のとおり、公式の所要(乗車5分+徒歩5〜6分)と合う)
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261216-b0b18b71-zoo-leg.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261216-b0b18b71-zoo-leg.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "b0b18b71-d709-4122-a5ed-effd5296f6a3";

const LEG_ID = "c780b1ce-2099-4a07-a187-cf3ee338bbd6"; // 宝登山山頂→宝登山小動物公園
const ZOO_SPOT_ID = "6433e0bd-e4bd-42ce-8ab1-257123c14c0c"; // 宝登山小動物公園

const T = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "null");

async function show(label: string) {
  const days = await prisma.day.findMany({
    where: { itineraryId: ITINERARY_ID },
    orderBy: { dayNumber: "asc" },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  console.log(`  --- ${label}`);
  for (const d of days) {
    let prevEnd: number | null = null;
    for (const s of d.spots) {
      const legSum = s.transitLegs.reduce((a, l) => a + (l.transitDurationMin ?? 0), 0);
      const t = s.visitTime ? s.visitTime.getUTCHours() * 60 + s.visitTime.getUTCMinutes() : null;
      const ok = prevEnd === null || t === null ? "" : prevEnd + legSum === t ? " ✓" : ` ✗(前の終わり+移動=${Math.floor((prevEnd + legSum) / 60)}:${String((prevEnd + legSum) % 60).padStart(2, "0")})`;
      console.log(`  [${d.dayNumber}-${s.orderNo}] ${hm(s.visitTime)}${ok} 滞在${s.stayDurationMin} ${s.name} 移動=${JSON.stringify(s.transitLegs.map((l) => [l.transitMode, l.transitDurationMin]))}`);
      prevEnd = t === null ? null : t + (s.stayDurationMin ?? 0);
    }
    if (prevEnd !== null) console.log(`  終わり ${Math.floor(prevEnd / 60)}:${String(prevEnd % 60).padStart(2, "0")}`);
  }
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const leg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: LEG_ID } });
  if (leg.spotId !== ZOO_SPOT_ID || leg.transitMode !== "walk" || leg.transitDurationMin !== 5) {
    throw new Error(`移動の今の値が想定と違います(今: ${JSON.stringify(leg)})。書き込みを止めます`);
  }
  const zooSpot = await prisma.spot.findUniqueOrThrow({ where: { id: ZOO_SPOT_ID } });
  if (zooSpot.name !== "宝登山小動物公園" || hm(zooSpot.visitTime) !== "15:58") {
    throw new Error(`宝登山小動物公園の今の値が想定と違います(今: ${JSON.stringify(zooSpot)})。書き込みを止めます`);
  }
  console.log("[OK] 移動・スポットはともに想定どおりです");

  console.log("\n[予定している内容]");
  console.log("  移動 宝登山山頂→宝登山小動物公園: walk 5分 → 7分");
  console.log("  時刻 宝登山小動物公園: 15:58 → 16:00");
  console.log("  メモの変更: なし(対象の文言が存在しないことを確認済み)");

  await show("直す前");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    const r1 = await tx.spotTransitLeg.updateMany({ where: { id: LEG_ID, transitDurationMin: 5 }, data: { transitDurationMin: 7 } });
    if (r1.count !== 1) throw new Error(`移動の更新件数が想定外: ${r1.count}`);
    const r2 = await tx.spot.updateMany({ where: { id: ZOO_SPOT_ID, visitTime: T(15, 58) }, data: { visitTime: T(16, 0) } });
    if (r2.count !== 1) throw new Error(`時刻の更新件数が想定外: ${r2.count}`);
  });

  await show("読み戻し");
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
