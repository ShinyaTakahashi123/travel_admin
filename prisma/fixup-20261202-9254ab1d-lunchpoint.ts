/**
 * 公開中「9254ab1d 竹原町並み保存地区と西方寺・普明閣、安芸の小京都をめぐる日帰りプラン」
 * の「行って戻る」直し(企画運営2026-11-29指示→2026-12-02再指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 【方針】当初検討した1-2-3(道の駅→町並み保存地区→昼食)の並べ替え(A→C→B)は、昼食が
 * 10:02着になり不自然(内容確認1指摘)だったため不採用。企画運営の判断により、並べ替えは
 * せず、原因だった「3(昼食)の点が道の駅のそば(128m)にあり、町並み保存地区の中ではない」
 * ことを直す方針にした(並び・滞在・memo・説明文は変更しない)。
 *
 * このファイルは、私(しおりえ(制作))がメインの画面で、以下をすべて自分で直接確認し直して
 * 新しく作成したものです(企画運営2026-12-02指示により、以前サブエージェントが指示を
 * 超えて作成した同名の案(fixup-20261202-9254ab1d-lunch-point.ts、sha256=5f346a52…)は
 * 使わず、そのファイルは削除せずそのまま残しています)。
 *
 * 「竹原町並み保存地区（昼食）」の点(PlaceMaster 61a07caf-6657-42f3-bfa8-9ec23f2792a7、
 * Spot 2303c0d1-9f72-4661-aa58-f964e660e612)を、道の駅のそば(34.344788,132.912064)
 * から、町並み保存地区の中の、店でない名前つきの点に差し替える。
 *   - バス停・案内板は、OSMのraw API(保存地区周辺)で探したが見つからなかった。
 *   - 通りの線(itinerary-rulesの優先順位3番目)を採用: OSM way 35193690(自分でOSM API
 *     https://api.openstreetmap.org/api/0.6/way/35193690.json を直接取得して確認。
 *     highway=residential、name=本町通り)。
 *   - もとの「竹原町並み保存地区」の点(34.347271,132.909788)に最も近いこの通りの
 *     頂点(node 969584654、OSM API https://api.openstreetmap.org/api/0.6/node/969584654.json
 *     で直接確認: 34.3474145,132.9100215)を新しい点とする。
 * PlaceMasterはこの昼食スポット1つだけが使っており、ほかのしおりへの影響はない(内容確認1
 * が本番で確認済み)。
 *
 * 区間を自分でmeasure-routeで測り直した(企画運営指示どおり、歩きは生の道のり÷75の切り上げ):
 *   2→3(町並み保存地区→昼食): 26m÷75=0.35→ceil1分(旧7分)
 *   3→4(昼食→旧光本家住宅): 103m÷75=1.37→ceil2分(旧5分)
 * 並びは変えない(1→2→3→4→5→6→7→8→9のまま)。滞在は延ばさず、昼食は入りの区間の
 * 短縮分(6分)だけ早め、旧光本家住宅より後ろ(残り6か所)は入り・出あわせた短縮分
 * (9分)早める。
 * memoはどのスポットも前後の移動の文を書いていないため、書き直しは不要。説明文も
 * 変更不要。昼食に出典のある店がない件は、企画運営が別途まとめる一覧に入れる。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "9254ab1d-e6e5-47c9-8ab3-c3d5331c59fc";

const LUNCH_SPOT_ID = "2303c0d1-9f72-4661-aa58-f964e660e612"; // 竹原町並み保存地区(昼食)
const LUNCH_PLACE_MASTER_ID = "61a07caf-6657-42f3-bfa8-9ec23f2792a7"; // 竹原町並み保存地区(昼食用)
const OLD_LAT = 34.344788;
const OLD_LNG = 132.912064;
const NEW_LAT = 34.3474145;
const NEW_LNG = 132.9100215;

const LEG_INTO_LUNCH_ID = "43cf14b0-97f9-408b-a1ce-7f22613aecb4"; // 町並み保存地区→昼食
const LEG_INTO_LUNCH_OLD_MIN = 7;
const LEG_INTO_LUNCH_NEW_MIN = 1;

const LEG_INTO_KOHONKE_ID = "0f0c428c-8e9a-496e-992b-952030c1473c"; // 昼食→旧光本家住宅
const LEG_INTO_KOHONKE_OLD_MIN = 5;
const LEG_INTO_KOHONKE_NEW_MIN = 2;

// 昼食は入りの区間の短縮分(7-1=6分)だけ早める。旧光本家住宅より後ろは、入り・出あわせた
// 短縮分((7-1)+(5-2)=9分)早める
const TIME_SHIFTS: { id: string; name: string; oldVisitTime: [number, number]; shiftMin: number }[] = [
  { id: LUNCH_SPOT_ID, name: "竹原町並み保存地区（昼食）", oldVisitTime: [11, 10], shiftMin: -6 },
  { id: "db99fb58-c2d7-4856-baee-1ecabafbd7b9", name: "旧光本家住宅", oldVisitTime: [12, 10], shiftMin: -9 },
  { id: "1b5e34e3-64f6-4a58-a2c1-889e95f2cd8c", name: "照蓮寺", oldVisitTime: [12, 53], shiftMin: -9 },
  { id: "6e66b47c-2250-4c8a-b8a1-216aa784105b", name: "竹原市歴史民俗資料館", oldVisitTime: [13, 25], shiftMin: -9 },
  { id: "5d342f6d-d8ef-4e42-be22-01605563f417", name: "西方寺・普明閣", oldVisitTime: [14, 27], shiftMin: -9 },
  { id: "314e6703-66e3-4a6f-9e05-e7c69badaf5a", name: "旧松阪家住宅", oldVisitTime: [15, 14], shiftMin: -9 },
  { id: "a52794b7-d65f-462c-9b9c-b1bfb3a0af54", name: "竹鶴酒造(外観)", oldVisitTime: [16, 7], shiftMin: -9 },
];

async function main() {
  const it = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { id: true, title: true, status: true } });
  if (!it) throw new Error("しおりが見つかりません");
  if (it.status !== "published") throw new Error(`想定外の状態です: ${it.status}`);

  const lunchSpot = await prisma.spot.findUnique({ where: { id: LUNCH_SPOT_ID } });
  if (!lunchSpot || Number(lunchSpot.lat) !== OLD_LAT || Number(lunchSpot.lng) !== OLD_LNG) throw new Error("想定と違います(昼食スポットの点)");

  const pm = await prisma.placeMaster.findUnique({ where: { id: LUNCH_PLACE_MASTER_ID } });
  if (!pm || Number(pm.lat) !== OLD_LAT || Number(pm.lng) !== OLD_LNG) throw new Error("想定と違います(PlaceMasterの点)");

  const legIntoLunch = await prisma.spotTransitLeg.findUnique({ where: { id: LEG_INTO_LUNCH_ID } });
  if (!legIntoLunch || legIntoLunch.transitDurationMin !== LEG_INTO_LUNCH_OLD_MIN) throw new Error("想定と違います(町並み保存地区→昼食のleg)");

  const legIntoKohonke = await prisma.spotTransitLeg.findUnique({ where: { id: LEG_INTO_KOHONKE_ID } });
  if (!legIntoKohonke || legIntoKohonke.transitDurationMin !== LEG_INTO_KOHONKE_OLD_MIN) throw new Error("想定と違います(昼食→旧光本家住宅のleg)");

  const spots = await prisma.spot.findMany({ where: { id: { in: TIME_SHIFTS.map((t) => t.id) } }, select: { id: true, name: true, visitTime: true } });
  const updates: { id: string; name: string; before: Date; after: Date }[] = [];
  for (const t of TIME_SHIFTS) {
    const s = spots.find((x) => x.id === t.id);
    if (!s || !s.visitTime) throw new Error(`想定と違います(見つからず): ${t.id}`);
    const [oh, om] = t.oldVisitTime;
    if (s.visitTime.getUTCHours() !== oh || s.visitTime.getUTCMinutes() !== om) throw new Error(`想定と違います(visitTime, ${s.name})`);
    const after = new Date(s.visitTime.getTime() + t.shiftMin * 60000);
    updates.push({ id: t.id, name: s.name, before: s.visitTime, after });
  }

  console.log("[確認]");
  console.log(`  昼食の点(PlaceMaster・Spot): ${OLD_LAT},${OLD_LNG} → ${NEW_LAT},${NEW_LNG} (OSM way 35193690 本町通り node 969584654)`);
  console.log(`  区間 町並み保存地区→昼食: ${LEG_INTO_LUNCH_OLD_MIN}分 → ${LEG_INTO_LUNCH_NEW_MIN}分`);
  console.log(`  区間 昼食→旧光本家住宅: ${LEG_INTO_KOHONKE_OLD_MIN}分 → ${LEG_INTO_KOHONKE_NEW_MIN}分`);
  for (const u of updates) {
    console.log(`  ${u.name}: ${u.before.toISOString().slice(11, 16)} → ${u.after.toISOString().slice(11, 16)} (UTC時分)`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: LUNCH_SPOT_ID }, data: { lat: NEW_LAT, lng: NEW_LNG } });
    await tx.placeMaster.update({
      where: { id: LUNCH_PLACE_MASTER_ID },
      data: { lat: NEW_LAT, lng: NEW_LNG, positionSource: "osm", verifiedAt: new Date() },
    });
    await tx.spotTransitLeg.update({ where: { id: LEG_INTO_LUNCH_ID }, data: { transitDurationMin: LEG_INTO_LUNCH_NEW_MIN } });
    await tx.spotTransitLeg.update({ where: { id: LEG_INTO_KOHONKE_ID }, data: { transitDurationMin: LEG_INTO_KOHONKE_NEW_MIN } });
    for (const u of updates) {
      await tx.spot.update({ where: { id: u.id }, data: { visitTime: u.after } });
    }

    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: it.title,
          note: "企画運営指示(2026-11-29・12-02、行って戻る並びの直し)により、昼食の点が道の駅のそば(128m)にあり町並み保存地区の中ではなかったことが原因と判断し、並べ替えではなく点の差し替えで直した。昼食の点(PlaceMaster・Spot)を34.344788,132.912064→34.3474145,132.9100215(OSM way 35193690 本町通り node 969584654、保存地区内の通りの線)に変更。区間は町並み保存地区→昼食7→1分、昼食→旧光本家住宅5→2分(生の道のり÷75の切り上げ)。昼食は入りの短縮分(6分)、旧光本家住宅より後ろは入り・出あわせた短縮分(9分)、時刻を早めた。並び・滞在・memo・説明文は変更なし。昼食に出典のある店がない件は、企画運営の別途対応に委ねる。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
