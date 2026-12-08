/**
 * 公開中 地域19 の陵の点の直し(法務・企画運営 11/25)。案内板(tourism=information)の点は「使わない点」のため、陵の名前を持つ点に替える。
 * 企画運営の決め(11/25 11:2x):
 * - No55(35042bb2) 允恭天皇陵: 案内板 → 地理院地図の地名検索「允恭天皇陵」(27226) の点 34.575164,135.61655(鳥居から約31m)。分は変わらない(土師ノ里駅から723m→10分、道明寺天満宮へ1307m→18分)
 * - No55(35042bb2) 応神天皇陵: 案内板 → node1423000843(拝所の入口の陵墓監区事務所。広い場所の行。拝所から約57m。メモには事務所の名前を書かない)
 *     道明寺から1039m→14分(変わらない)、誉田八幡宮へ1319m→18分(17から)。メモ2か所の「17分」→「18分」、誉田八幡宮 15:49→15:50、白鳥神社 16:35→16:36
 * - No57(cc136738) 孝徳天皇陵: 案内板 → node7553078477(historic=archaeological_site「孝徳天皇陵」)
 *     昼食から973m→13分(14から)、推古天皇陵へ1179m→16分(17から)。メモ4か所の分、あとの時刻を -1〜-2分
 *     終わりは 16:29 になるが、叡福寺の滞在は60分のまま(企画運営 11/25 11:2x。終わりに届かないことを理由に延ばすのは決まりAに当たるため)
 * スポットの lat/lng と、つながっている PlaceMaster の lat/lng・positionSource、移動の分、メモ、時刻、滞在を替える。
 * どの更新も「今の値が想定どおりのときだけ」書く(ちがえば止める)。
 *
 * 確認モード: npm run prod -- npx tsx prisma/fix-20261125-r19-tomb-points.ts
 * 本登録     : npm run prod -- npx tsx prisma/fix-20261125-r19-tomb-points.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const T = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "null");

type PointFix = { spotId: string; name: string; old: [number, number]; neu: [number, number]; pmId: string; ps: string };
type LegFix = { legId: string; spotId: string; name: string; old: number; neu: number };
type MemoFix = { spotId: string; name: string; from: string; to: string };
type TimeFix = { spotId: string; name: string; old: string; neu: [number, number] };
type StayFix = { spotId: string; name: string; old: number; neu: number };

const ITS = [
  {
    prefix: "35042bb2",
    points: [
      { spotId: "21009763-5a21-4b6b-9354-52f0ca300ab7", name: "允恭天皇陵", old: [34.575103, 135.616707], neu: [34.575164, 135.61655], pmId: "b147319c-9bae-43ea-b752-53c4dbbe27b5", ps: "gsi" /* 地理院地図 地名検索「允恭天皇陵」addressCode 27226 */ },
      { spotId: "5f6c2d8d-7518-4cb6-b0b8-19ad96af4780", name: "応神天皇陵", old: [34.565989, 135.608415], neu: [34.56552, 135.608156], pmId: "288f8ca9-d96b-4bf3-a6b8-ec9fcb0905ab", ps: "osm" /* node 1423000843。陵の名前の点は墳丘の中央のため、拝所の入口の管理事務所の点(広い場所の行。拝所から約57m) */ },
    ] as PointFix[],
    legs: [
      { legId: "7f148052-c025-4a0a-8e50-5f6e5da98d70", spotId: "0f04d4dc-5a5a-499a-84ba-fc88a0ab09d6", name: "応神天皇陵→誉田八幡宮", old: 17, neu: 18 },
    ] as LegFix[],
    memos: [
      { spotId: "5f6c2d8d-7518-4cb6-b0b8-19ad96af4780", name: "応神天皇陵", from: "この後は、歩いておよそ17分で誉田八幡宮へ向かいましょう。", to: "この後は、歩いておよそ18分で誉田八幡宮へ向かいましょう。" },
      { spotId: "0f04d4dc-5a5a-499a-84ba-fc88a0ab09d6", name: "誉田八幡宮", from: "応神天皇陵の参道の入口から歩いておよそ17分で、", to: "応神天皇陵の参道の入口から歩いておよそ18分で、" },
    ] as MemoFix[],
    times: [
      { spotId: "0f04d4dc-5a5a-499a-84ba-fc88a0ab09d6", name: "誉田八幡宮", old: "15:49", neu: [15, 50] },
      { spotId: "fdebb367-6180-4408-8ef1-70e75b3c6742", name: "白鳥神社", old: "16:35", neu: [16, 36] },
    ] as TimeFix[],
    stays: [] as StayFix[],
  },
  {
    prefix: "cc136738",
    points: [
      { spotId: "9616d8b1-7f41-4049-804b-4b498538d7ed", name: "孝徳天皇陵", old: [34.517338, 135.654549], neu: [34.517599, 135.65462], pmId: "a3e9cea1-e725-4d37-bbd6-625e1b8d0887", ps: "osm" /* node 7553078477 historic=archaeological_site 孝徳天皇陵 */ },
    ] as PointFix[],
    legs: [
      { legId: "f50638de-007b-4fd0-9180-cf16f3c115aa", spotId: "9616d8b1-7f41-4049-804b-4b498538d7ed", name: "昼食→孝徳天皇陵", old: 14, neu: 13 },
      { legId: "1884aca6-f685-44a5-b655-cfde12397412", spotId: "b79756bb-d1fe-4862-93c2-2ae08e438810", name: "孝徳天皇陵→推古天皇陵", old: 17, neu: 16 },
    ] as LegFix[],
    memos: [
      { spotId: "1e98e10f-e067-4b00-8e8b-8db68f3971ea", name: "太子町役場のあたりで昼食", from: "この後は、歩いておよそ14分で孝徳天皇陵へ向かいましょう。", to: "この後は、歩いておよそ13分で孝徳天皇陵へ向かいましょう。" },
      { spotId: "9616d8b1-7f41-4049-804b-4b498538d7ed", name: "孝徳天皇陵", from: "来た道を東へ戻るように歩いておよそ14分で、", to: "来た道を東へ戻るように歩いておよそ13分で、" },
      { spotId: "9616d8b1-7f41-4049-804b-4b498538d7ed", name: "孝徳天皇陵", from: "この後は、歩いておよそ17分で推古天皇陵へ向かいましょう。", to: "この後は、歩いておよそ16分で推古天皇陵へ向かいましょう。" },
      { spotId: "b79756bb-d1fe-4862-93c2-2ae08e438810", name: "推古天皇陵", from: "孝徳天皇陵から歩いておよそ17分で、", to: "孝徳天皇陵から歩いておよそ16分で、" },
    ] as MemoFix[],
    times: [
      { spotId: "9616d8b1-7f41-4049-804b-4b498538d7ed", name: "孝徳天皇陵", old: "13:41", neu: [13, 40] },
      { spotId: "b79756bb-d1fe-4862-93c2-2ae08e438810", name: "推古天皇陵", old: "14:13", neu: [14, 11] },
      { spotId: "6ebaf8d2-db2c-40bc-bd0c-d506bc7b8e55", name: "用明天皇陵", old: "14:46", neu: [14, 44] },
      { spotId: "301092ea-586e-4a8f-97da-31557709f9cc", name: "西方院", old: "15:13", neu: [15, 11] },
      { spotId: "d35763e1-7edc-4edb-a845-f43ce61df648", name: "叡福寺", old: "15:31", neu: [15, 29] },
    ] as TimeFix[],
    stays: [] as StayFix[], // 叡福寺は60分のまま(企画運営 11/25 11:2x「終わりは 16:29 のままにしてください」。決まりA)
  },
];

async function show(itId: string, label: string) {
  const days = await prisma.day.findMany({ where: { itineraryId: itId }, orderBy: { dayNumber: "asc" }, include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } } });
  console.log(`  --- ${label}`);
  for (const d of days) {
    let prevEnd: number | null = null;
    for (const s of d.spots) {
      const legSum = s.transitLegs.reduce((a, l) => a + (l.transitDurationMin ?? 0), 0);
      const t = s.visitTime ? s.visitTime.getUTCHours() * 60 + s.visitTime.getUTCMinutes() : null;
      const ok = prevEnd === null || t === null ? "" : prevEnd + legSum === t ? " ✓" : ` ✗(前の終わり+移動=${Math.floor((prevEnd + legSum) / 60)}:${String((prevEnd + legSum) % 60).padStart(2, "0")})`;
      console.log(`  [${d.dayNumber}-${s.orderNo}] ${hm(s.visitTime)}${ok} 滞在${s.stayDurationMin} ${s.name} (${s.lat},${s.lng}) 移動=${JSON.stringify(s.transitLegs.map((l) => [l.transitMode, l.transitDurationMin]))}`);
      prevEnd = t === null ? null : t + (s.stayDurationMin ?? 0);
    }
    if (prevEnd !== null) console.log(`  終わり ${Math.floor(prevEnd / 60)}:${String(prevEnd % 60).padStart(2, "0")}`);
  }
}

async function main() {
  for (const it of ITS) {
    const rows = await prisma.$queryRaw<{ id: string }[]>`SELECT id::text AS id FROM itinerary WHERE id::text LIKE ${it.prefix + "%"}`;
    if (rows.length !== 1) throw new Error(`${it.prefix}: ${rows.length} 件`);
    const itin = await prisma.itinerary.findUniqueOrThrow({ where: { id: rows[0].id } });
    console.log(`\n=== ${itin.id} ${itin.title} (${itin.status})`);
    // 今の値が想定どおりか
    for (const p of it.points) {
      const s = await prisma.spot.findUniqueOrThrow({ where: { id: p.spotId }, include: { day: true } });
      if (s.day.itineraryId !== itin.id || s.name !== p.name) throw new Error(`spot ${p.spotId} がちがう`);
      if (Number(s.lat).toFixed(6) !== p.old[0].toFixed(6) || Number(s.lng).toFixed(6) !== p.old[1].toFixed(6)) throw new Error(`${p.name} 今の点が想定とちがう: ${s.lat},${s.lng}`);
      if (s.placeMasterId !== p.pmId) throw new Error(`${p.name} PlaceMaster がちがう: ${s.placeMasterId}`);
      const pm = await prisma.placeMaster.findUniqueOrThrow({ where: { id: p.pmId } });
      const users = await prisma.spot.findMany({ where: { placeMasterId: p.pmId }, select: { id: true } });
      if (users.length !== 1) throw new Error(`${p.name} PlaceMaster を使うスポットが ${users.length} 件`);
      console.log(`  点 ${p.name}: (${s.lat},${s.lng}) → (${p.neu[0]},${p.neu[1]}) / PM ${pm.id} ${pm.name} (${pm.lat},${pm.lng}) ${pm.positionSource} → ${p.ps}`);
    }
    for (const l of it.legs) {
      const leg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: l.legId } });
      if (leg.spotId !== l.spotId || leg.transitDurationMin !== l.old || leg.transitMode !== "walk") throw new Error(`移動 ${l.name} がちがう: ${leg.transitMode} ${leg.transitDurationMin}`);
      console.log(`  移動 ${l.name}: 歩き ${l.old} → ${l.neu}分`);
    }
    for (const m of it.memos) {
      const s = await prisma.spot.findUniqueOrThrow({ where: { id: m.spotId } });
      const n = (s.memo ?? "").split(m.from).length - 1;
      if (n !== 1) throw new Error(`${m.name} のメモに「${m.from}」が ${n} 回`);
      console.log(`  メモ ${m.name}: 「${m.from}」→「${m.to}」`);
    }
    for (const t of it.times) {
      const s = await prisma.spot.findUniqueOrThrow({ where: { id: t.spotId } });
      if (hm(s.visitTime) !== t.old) throw new Error(`${t.name} の時刻が ${hm(s.visitTime)}`);
      console.log(`  時刻 ${t.name}: ${t.old} → ${hm(T(...t.neu))}`);
    }
    for (const st of it.stays) {
      const s = await prisma.spot.findUniqueOrThrow({ where: { id: st.spotId } });
      if (s.stayDurationMin !== st.old) throw new Error(`${st.name} の滞在が ${s.stayDurationMin}`);
      console.log(`  滞在 ${st.name}: ${st.old} → ${st.neu}分`);
    }
    await show(itin.id, "今");
    if (!COMMIT) continue;

    await prisma.$transaction(async (tx) => {
      for (const p of it.points) {
        const r = await tx.spot.updateMany({ where: { id: p.spotId, lat: p.old[0], lng: p.old[1] }, data: { lat: p.neu[0], lng: p.neu[1] } });
        if (r.count !== 1) throw new Error(`spot 点 ${p.name} ${r.count}`);
        const r2 = await tx.placeMaster.updateMany({ where: { id: p.pmId }, data: { lat: p.neu[0], lng: p.neu[1], positionSource: p.ps } });
        if (r2.count !== 1) throw new Error(`PM ${p.name} ${r2.count}`);
      }
      for (const l of it.legs) {
        const r = await tx.spotTransitLeg.updateMany({ where: { id: l.legId, transitDurationMin: l.old }, data: { transitDurationMin: l.neu } });
        if (r.count !== 1) throw new Error(`移動 ${l.name} ${r.count}`);
      }
      for (const m of it.memos) {
        const s = await tx.spot.findUniqueOrThrow({ where: { id: m.spotId } });
        const oldMemo = s.memo ?? "";
        const r = await tx.spot.updateMany({ where: { id: m.spotId, memo: oldMemo }, data: { memo: oldMemo.replace(m.from, m.to) } });
        if (r.count !== 1) throw new Error(`メモ ${m.name} ${r.count}`);
      }
      for (const t of it.times) {
        const [h, mi] = t.old.split(":").map(Number);
        const r = await tx.spot.updateMany({ where: { id: t.spotId, visitTime: T(h, mi) }, data: { visitTime: T(...t.neu) } });
        if (r.count !== 1) throw new Error(`時刻 ${t.name} ${r.count}`);
      }
      for (const st of it.stays) {
        const r = await tx.spot.updateMany({ where: { id: st.spotId, stayDurationMin: st.old }, data: { stayDurationMin: st.neu } });
        if (r.count !== 1) throw new Error(`滞在 ${st.name} ${r.count}`);
      }
    });
    await show(itin.id, "読み戻し");
    for (const p of it.points) {
      const pm = await prisma.placeMaster.findUniqueOrThrow({ where: { id: p.pmId } });
      console.log(`  読み戻し PM ${p.name}: (${pm.lat},${pm.lng}) ${pm.positionSource}`);
    }
    for (const m of it.memos) {
      const s = await prisma.spot.findUniqueOrThrow({ where: { id: m.spotId } });
      console.log(`  読み戻し メモ ${m.name}: 新しい文あり=${(s.memo ?? "").includes(m.to)} 古い文なし=${!(s.memo ?? "").includes(m.from)}`);
    }
  }
  if (!COMMIT) console.log("\n確認モード: 書き込みません");
}
main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
