/**
 * 公開中のしおりの「遠回り」を直す(仕様書 docs/specs/20261128-detour-fix.md、制作補助2の担当分)。
 * ユーザーの指示(2026-11-28 0時台、企画運営の画面):「5km以上を直して」
 *
 * 1本ごとの直しの内容は、prisma/detour-20261128-hojo2/<しおりIDの先頭8けた>.json に書く。
 * この道具は、その JSON のとおりに、1日のスポットの並び・到着時刻・区間・メモの書き出しと結びを
 * 入れ替える。行き先・滞在・ほかの本文は変えない。
 *
 * 安全のための確かめ(どれか1つでも合わなければ、何も書かずに止める):
 * - しおりが公開中(published)であること・題が JSON と同じであること
 * - その日のスポットの今の並び(id と名前)が、JSON の before と同じであること
 * - 今の到着時刻・滞在・区間が JSON の before と同じであること
 * - メモの置きかえの「元の文」が、今のメモにちょうど1回だけあること
 * - 並べたあとのスポットの集まりが、今の集まりから remove を除いたものと同じであること(足すはしない)
 * - remove(外すスポット)は、企画運営の判断があったときだけ書く(2026-12-08 180bc90c 小樽市総合博物館本館)。
 *   外すスポットの写真の行・区間は一緒に消える(Photo・SpotTransitLeg は onDelete: Cascade)。
 *   写真がしおりの表紙(thumbnailUrl)に使われているとき・コピー先の写真があるときは止める
 * - 説明文を直すときは、今の説明文が JSON の description.before と同じであること(法務 2026-11-28 指摘)
 *
 * 使い方(共有の admin-site で):
 *   確認: npm run prod -- npx tsx prisma/fix-detour-20261128-hojo2.ts prisma/detour-20261128-hojo2/df7271d1.json
 *   書込: npm run prod -- npx tsx prisma/fix-detour-20261128-hojo2.ts prisma/detour-20261128-hojo2/df7271d1.json --commit
 *   読戻: npm run prod -- npx tsx prisma/fix-detour-20261128-hojo2.ts prisma/detour-20261128-hojo2/df7271d1.json --readback
 */
import fs from "fs";
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

type Leg = { mode: string; min: number; line?: string | null };
type SpotSpec = { id: string; name: string; time: string; stay: number; legs: Leg[] };
type Spec = {
  itineraryId: string;
  title: string;
  dayNumber: number;
  before: SpotSpec[];
  after: SpotSpec[];
  memo: Record<string, [string, string][]>; // spot id → [元の文, 新しい文][]
  description?: { before: string; after: string }; // しおりの説明文(並びを書いているときだけ)
  // 滞在を変えてよいスポットの id(ユーザーの判断があったときだけ。2026-11-29 1c95d06d「滞在を少し短くする」)
  stayChange?: string[];
  // スポットの点を直すとき(企画運営 2026-11-30 1d1afcce)。spot id → 前と後の [緯度, 経度]。PlaceMaster は変えない
  // pm を書いたときは、そのスポットの PlaceMaster の点も直す(企画運営 2026-12-02。ほかのしおりが同じ PM を使うときは書かない)
  // pm.alsoSpots: 同じ PM を使うほかのしおりのスポットも、同じ点へ一緒に動かす(企画運営 2026-12-02 定禅寺通り PM 8d55b5e5 と af5a402c)
  points?: Record<string, { before: [number, number]; after: [number, number]; pm?: { id: string; before: [number, number]; positionSource: string; category?: { before: string | null; after: string }; alsoSpots?: { id: string; before: [number, number] }[] } }>;
  // 昼食のスポットを通り道の上に替えるとき(企画運営 2026-12-02 d0407258・66782e35)。名前・住所・点を替え、PlaceMaster のつながりを外す(PM は消さない)
  replace?: Record<string, { before: { name: string; address: string | null; lat: number; lng: number; placeMasterId: string | null }; after: { name: string; address: string | null; lat: number; lng: number } }>;
  // その日から外すスポット(企画運営の判断があったときだけ。2026-12-08 180bc90c)。photos は今の写真の行の数
  remove?: { id: string; name: string; photos: number }[];
};

const [specPath, ...flags] = process.argv.slice(2);
const commit = flags.includes("--commit");
const readback = flags.includes("--readback");
if (!specPath) throw new Error("使い方: npx tsx prisma/fix-detour-20261128-hojo2.ts <spec.json> [--commit|--readback]");
const spec: Spec = JSON.parse(fs.readFileSync(specPath, "utf8"));

const hm = (d: Date | null) => (d ? d.toISOString().slice(11, 16) : "--:--");
const t = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return new Date(Date.UTC(1970, 0, 1, h, m));
};
const legStr = (ls: { transitMode: string; transitDurationMin: number | null; transitLine?: string | null }[]) =>
  ls.map((l) => `${l.transitMode}${l.transitDurationMin}${l.transitLine ? `(${l.transitLine})` : ""}`).join("+");
const specLegStr = (ls: Leg[]) => ls.map((l) => `${l.mode}${l.min}${l.line ? `(${l.line})` : ""}`).join("+");

function applyMemo(memo: string, reps: [string, string][], name: string): string {
  let out = memo;
  for (const [from, to] of reps) {
    const n = out.split(from).length - 1;
    if (n !== 1) throw new Error(`${name}: 置きかえる元の文が ${n} 回あります(1回のはず): ${from}`);
    out = out.replace(from, to);
  }
  return out;
}

async function main() {
  console.log(commit ? "=== 書き込みモード ===" : readback ? "=== 読み戻し ===" : "=== 確認モード(--commitで書き込み) ===");
  const itin = await prisma.itinerary.findUniqueOrThrow({ where: { id: spec.itineraryId } });
  if (itin.status !== "published") throw new Error(`公開中ではありません: ${itin.status}`);
  if (itin.title !== spec.title) throw new Error(`題が違います: ${itin.title}`);
  if (spec.description) {
    const want = readback ? spec.description.after : spec.description.before;
    if (itin.description !== want) throw new Error(`説明文が${readback ? "書いたあと" : "今"}の値と違います
  DB : ${itin.description}
  期待: ${want}`);
  }
  const day = await prisma.day.findUniqueOrThrow({
    where: { itineraryId_dayNumber: { itineraryId: spec.itineraryId, dayNumber: spec.dayNumber } },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  console.log(`しおり ${spec.itineraryId}「${spec.title}」${spec.dayNumber}日目`);

  const expect = readback ? spec.after : spec.before;
  if (day.spots.length !== expect.length) throw new Error(`スポットの数が違います: ${day.spots.length}`);
  day.spots.forEach((s, i) => {
    const e = expect[i];
    const actual = `${s.id}|${s.name}|${hm(s.visitTime)}|${s.stayDurationMin}|${legStr(s.transitLegs)}`;
    const want = `${e.id}|${e.name}|${e.time}|${e.stay}|${specLegStr(e.legs)}`;
    if (actual !== want) throw new Error(`${i + 1}番目が${readback ? "書いたあと" : "今"}の値と違います\n  DB : ${actual}\n  期待: ${want}`);
  });
  for (const [pid, p] of Object.entries(spec.points ?? {})) {
    const s = day.spots.find((x) => x.id === pid);
    if (!s) throw new Error(`点を直すスポットがこの日にありません: ${pid}`);
    const want = readback ? p.after : p.before;
    if (Number(s.lat) !== want[0] || Number(s.lng) !== want[1])
      throw new Error(`${s.name}: 点が${readback ? "書いたあと" : "今"}の値と違います DB=${s.lat},${s.lng} 期待=${want.join(",")}`);
    console.log(`[点] ${s.name}: ${p.before.join(",")} → ${p.after.join(",")}${readback ? " (読み戻しOK)" : ""}`);
    if (p.pm) {
      if (s.placeMasterId !== p.pm.id) throw new Error(`${s.name}: PlaceMaster が違います DB=${s.placeMasterId} 期待=${p.pm.id}`);
      const pm = await prisma.placeMaster.findUniqueOrThrow({ where: { id: p.pm.id } });
      const pw = readback ? p.after : p.pm.before;
      if (Number(pm.lat) !== pw[0] || Number(pm.lng) !== pw[1])
        throw new Error(`${s.name}: PlaceMaster の点が${readback ? "書いたあと" : "今"}の値と違います DB=${pm.lat},${pm.lng} 期待=${pw.join(",")}`);
      if (readback && pm.positionSource !== p.pm.positionSource) throw new Error(`${s.name}: positionSource が違います DB=${pm.positionSource}`);
      if (p.pm.category) {
        const cw = readback ? p.pm.category.after : p.pm.category.before;
        if (pm.category !== cw) throw new Error(`${s.name}: PM の category が${readback ? "書いたあと" : "今"}の値と違います DB=${pm.category} 期待=${cw}`);
      }
      const users = await prisma.spot.findMany({ where: { placeMasterId: p.pm.id }, select: { id: true, name: true, lat: true, lng: true, day: { select: { dayNumber: true, itinerary: { select: { id: true, status: true } } } } } });
      const also = p.pm.alsoSpots ?? [];
      const expectIds = new Set([s.id, ...also.map((a) => a.id)]);
      if (users.length !== expectIds.size || users.some((u) => !expectIds.has(u.id)))
        throw new Error(`${s.name}: この PlaceMaster を使うスポットが JSON の alsoSpots と合いません: ${users.map((u) => u.id).join(",")}`);
      for (const a of also) {
        const u = users.find((x) => x.id === a.id)!;
        const aw = readback ? p.after : a.before;
        if (Number(u.lat) !== aw[0] || Number(u.lng) !== aw[1])
          throw new Error(`ほかのしおりのスポット ${u.id}: 点が${readback ? "書いたあと" : "今"}の値と違います DB=${u.lat},${u.lng} 期待=${aw.join(",")}`);
        console.log(`[PM を使うほかのスポット] ${u.name} ${u.id}（しおり ${u.day.itinerary.id} ${u.day.itinerary.status} ${u.day.dayNumber}日目）: ${a.before.join(",")} → ${p.after.join(",")}${readback ? " (読み戻しOK)" : ""}`);
      }
      console.log(`[PM] ${pm.name}(${pm.id}): ${p.pm.before.join(",")} → ${p.after.join(",")}、positionSource ${pm.positionSource ?? "(空)"} → ${p.pm.positionSource}${p.pm.category ? `、category ${p.pm.category.before ?? "(空)"} → ${p.pm.category.after}` : ""}${readback ? " (読み戻しOK)" : ""}`);
    }
  }
  for (const [rid, r] of Object.entries(spec.replace ?? {})) {
    const s = day.spots.find((x) => x.id === rid);
    if (!s) throw new Error(`替えるスポットがこの日にありません: ${rid}`);
    const w = readback ? { ...r.after, placeMasterId: null } : r.before;
    const now = { name: s.name, address: s.address, lat: Number(s.lat), lng: Number(s.lng), placeMasterId: s.placeMasterId };
    if (JSON.stringify(now) !== JSON.stringify({ name: w.name, address: w.address, lat: w.lat, lng: w.lng, placeMasterId: w.placeMasterId }))
      throw new Error(`替えるスポットが${readback ? "書いたあと" : "今"}の値と違います\n  DB : ${JSON.stringify(now)}\n  期待: ${JSON.stringify(w)}`);
    console.log(`[スポットを替える] ${rid}\n  前: ${JSON.stringify(r.before)}\n  後: ${JSON.stringify({ ...r.after, placeMasterId: null })}${readback ? " (読み戻しOK)" : ""}`);
  }
  const removeIds = new Set((spec.remove ?? []).map((r) => r.id));
  for (const r of spec.remove ?? []) {
    const b = spec.before.find((x) => x.id === r.id);
    if (!b || b.name !== r.name) throw new Error(`外すスポットが before にありません: ${r.id} ${r.name}`);
    const now = await prisma.spot.findUnique({ where: { id: r.id }, include: { photos: { include: { _count: { select: { copiedPhotos: true } } } }, transitLegs: { orderBy: { orderNo: "asc" } } } });
    if (readback) {
      if (now) throw new Error(`外したはずのスポットが残っています: ${r.id} ${r.name}`);
      const left = await prisma.photo.count({ where: { spotId: r.id } });
      if (left) throw new Error(`外したスポットの写真の行が残っています: ${left}`);
      console.log(`[外したスポット] ${r.name} ${r.id}: スポット・写真の行・区間は残っていません (読み戻しOK)`);
      continue;
    }
    if (!now) throw new Error(`外すスポットがありません: ${r.id}`);
    if (now.photos.length !== r.photos) throw new Error(`${r.name}: 写真の行の数が違います DB=${now.photos.length} 期待=${r.photos}`);
    for (const p of now.photos) {
      if (p.url === itin.thumbnailUrl) throw new Error(`${r.name}: 写真がしおりの表紙に使われています。先に表紙を替えてください`);
      if (p._count.copiedPhotos) throw new Error(`${r.name}: 写真にコピー先があります(${p._count.copiedPhotos})`);
    }
    console.log(`[外すスポット] ${r.name} ${r.id}（写真の行 ${now.photos.length} 枚も消える。表紙ではない・コピー先なし）`);
    for (const p of now.photos)
      console.log(`  消える写真の行: ${p.id} ${decodeURIComponent(decodeURIComponent(p.url.split("/").pop() ?? ""))}（作者 ${p.author ?? "-"}・${p.license ?? "-"}）`);
    console.log(`  消える区間(このスポットへ来る移動): [${legStr(now.transitLegs)}]`);
    const bi = spec.before.findIndex((x) => x.id === r.id);
    const prev = spec.before[bi - 1], next = spec.before[bi + 1];
    console.log(`  前後: ${prev ? prev.name : "(なし)"} → [外す] ${r.name} → ${next ? next.name : "(なし。この日の最後)"}`);
    if (next) {
      const na = spec.after.find((x) => x.id === next.id);
      console.log(`  つなぎ直し: ${next.name} へ来る移動 [${specLegStr(next.legs)}] → [${na ? specLegStr(na.legs) : "?"}]`);
    } else console.log(`  つなぎ直し: あとに続くスポットはない。前の ${prev?.name ?? "-"} がこの日の最後になる（結びの文はメモの置きかえで直す）`);
  }
  const ids = new Set(spec.before.map((s) => s.id).filter((id) => !removeIds.has(id)));
  if (spec.after.length !== ids.size || !spec.after.every((s) => ids.has(s.id))) throw new Error("並べたあとのスポットの集まりが、今から remove を除いたものと違います");
  for (const a of spec.after) {
    const b = spec.before.find((x) => x.id === a.id)!;
    const rep = spec.replace?.[a.id];
    if (rep ? a.name !== rep.after.name || b.name !== rep.before.name : a.name !== b.name) throw new Error(`${a.name}: 名前が変わっています`);
    if (a.stay !== b.stay && !(spec.stayChange ?? []).includes(a.id)) throw new Error(`${a.name}: 滞在が変わっています(stayChange にない)`);
  }

  if (readback) {
    for (const s of day.spots) {
      const reps = spec.memo[s.id] ?? [];
      for (const [, to] of reps) if (!(s.memo ?? "").includes(to)) throw new Error(`${s.name}: 新しい文が見つかりません: ${to}`);
    }
    console.log("読み戻し: 並び・時刻・滞在・区間・メモの新しい文" + (spec.description ? "・説明文" : "") + "は、JSON の after のとおりです。");
    for (const s of day.spots) console.log(`  ${hm(s.visitTime)} ${s.stayDurationMin}分 ${s.name} [${legStr(s.transitLegs)}]`);
    return;
  }

  console.log("\n[並び・時刻・区間] 前 → 後");
  const n = Math.max(spec.before.length, spec.after.length);
  for (let i = 0; i < n; i++) {
    const b = spec.before[i], a = spec.after[i];
    const bs = b ? `${b.time} ${b.name} [${specLegStr(b.legs)}]` : "(なし)";
    if (!a) { console.log(`  ${i + 1}. ${bs}  →  (なし)`); continue; }
    const sb = spec.before.find((x) => x.id === a.id)!.stay;
    console.log(`  ${i + 1}. ${bs}  →  ${a.time} ${a.name} [${specLegStr(a.legs)}] (${sb === a.stay ? `${a.stay}分` : `滞在 ${sb}→${a.stay}分`})`);
  }
  if (spec.description) console.log(`
[説明文]
  前: ${spec.description.before}
  後: ${spec.description.after}`);
  const newMemo: Record<string, string> = {};
  console.log("\n[メモ]");
  for (const s of day.spots) {
    const reps = spec.memo[s.id] ?? [];
    if (removeIds.has(s.id)) { if (reps.length) throw new Error(`${s.name}: 外すスポットのメモは直せません`); continue; }
    newMemo[s.id] = applyMemo(s.memo ?? "", reps, s.name);
    if (reps.length) {
      console.log(`\n■ ${s.name}`);
      for (const [from, to] of reps) console.log(`  前: ${from}\n  後: ${to}`);
    }
  }

  if (!commit) {
    console.log("\n前提の確認OK。--commit で書き込みます。");
    return;
  }
  await prisma.$transaction(
    async (tx) => {
      if (spec.description) await tx.itinerary.update({ where: { id: itin.id }, data: { description: spec.description.after } });
      for (const p of Object.values(spec.points ?? {}))
        if (p.pm) {
          await tx.placeMaster.update({
            where: { id: p.pm.id },
            data: { lat: p.after[0], lng: p.after[1], positionSource: p.pm.positionSource, ...(p.pm.category ? { category: p.pm.category.after } : {}) },
          });
          for (const a of p.pm.alsoSpots ?? []) await tx.spot.update({ where: { id: a.id }, data: { lat: p.after[0], lng: p.after[1] } });
        }
      await setDaySpotOrder(
        day.id,
        spec.after.map((a) => ({
          id: a.id,
          data: {
            visitTime: t(a.time),
            ...((spec.stayChange ?? []).includes(a.id) ? { stayDurationMin: a.stay } : {}),
            ...(spec.points?.[a.id] ? { lat: spec.points[a.id].after[0], lng: spec.points[a.id].after[1] } : {}),
            ...(spec.replace?.[a.id]
              ? {
                  name: spec.replace[a.id].after.name,
                  address: spec.replace[a.id].after.address,
                  lat: spec.replace[a.id].after.lat,
                  lng: spec.replace[a.id].after.lng,
                  ...(spec.replace[a.id].before.placeMasterId ? { placeMaster: { disconnect: true } } : {}),
                }
              : {}),
            memo: newMemo[a.id],
            transitLegs: {
              deleteMany: {},
              create: a.legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: l.line ?? null })),
            },
          },
        })),
        { tx, remove: [...removeIds] },
      );
    },
    { timeout: 60000 },
  );
  console.log("書き込みました。--readback で読み戻してください。");
}
main().finally(() => prisma.$disconnect());
