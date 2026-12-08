/**
 * No67(7b5c9cec、高田城址公園と春日山城跡 1泊2日)の公開。
 * 11/25 09:00の「この11本を公開して」の対象だったが、公開前点検で榊神社の座標に⚠(DMS?疑い)が
 * 出たため、publish-20261125-eleven.tsでは対象から外していた。下書き(query・title・addressCode追記、
 * sha256 d2aefe3a9e45b57446394ee26273eaf569d5d1403da26f9fe5c54e27bb3654f0)を法務・あら探し2・内容確認1
 * の3人が再OK済み(企画運営2026-11-25 09:3x連絡)のため、同じユーザー指示のまま公開する。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/publish-20261125-no67.ts
 *   本登録     : npm run prod -- npx tsx prisma/publish-20261125-no67.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ADMIN_ID = "9d49b865-1e5c-4e79-b602-c9909feba46a";
const ITINERARY_ID = "7b5c9cec-5b5d-4a97-80e3-4f239bd2b611";

function hm(d: Date) {
  return `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
}
function minutesOf(d: Date) {
  return d.getUTCHours() * 60 + d.getUTCMinutes();
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUnique({
    where: { id: ITINERARY_ID },
    select: { id: true, title: true, status: true, isCopy: true, plannerAccount: { select: { isOfficial: true } } },
  });
  if (!it) throw new Error("見つかりません。公開を止めます");
  if (it.status !== "pending") throw new Error(`statusが承認待ちではありません(今は${it.status})。公開を止めます`);
  if (it.isCopy) throw new Error("コピーしたしおりのため公開できません");
  if (!it.plannerAccount.isOfficial) throw new Error("公式アカウントではありません");
  console.log(`[OK] ${it.id} -> ${it.title}`);

  const spot = await prisma.spot.findFirst({ where: { name: "榊神社", day: { itineraryId: ITINERARY_ID } }, select: { lat: true, lng: true, placeMasterId: true } });
  console.log("[確認] 榊神社の座標:", spot?.lat, spot?.lng);
  if (Number(spot?.lat) !== 37.107944 || Number(spot?.lng) !== 138.249832) throw new Error("榊神社の座標が想定と違います。公開を止めます");

  const days = await prisma.day.findMany({
    where: { itineraryId: ITINERARY_ID },
    orderBy: { dayNumber: "asc" },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  let mismatches = 0;
  for (const d of days) {
    let prevDepartMin: number | null = null;
    for (const s of d.spots) {
      const legSum = s.transitLegs.reduce((sum, l) => sum + (l.transitDurationMin ?? 0), 0);
      const arriveMin = s.visitTime ? minutesOf(s.visitTime) : null;
      if (prevDepartMin !== null && s.transitLegs.length > 0 && arriveMin !== null) {
        const expected: number = prevDepartMin + legSum;
        if (expected !== arriveMin) {
          console.log(`  [ずれ] Day${d.dayNumber} ${s.name}: 期待=${String(Math.floor(expected / 60)).padStart(2, "0")}:${String(expected % 60).padStart(2, "0")} 実際=${hm(s.visitTime!)}`);
          mismatches++;
        }
      }
      prevDepartMin = arriveMin !== null && s.stayDurationMin !== null ? arriveMin + s.stayDurationMin : null;
    }
  }
  console.log(`[audit] ずれ: ${mismatches}件`);
  if (mismatches > 0) throw new Error("時刻のずれがあります。公開を止めます");

  if (!COMMIT) return console.log("\n確認モードです。対象1本・承認待ち・公式アカウント・座標OK・時刻ずれなしです。--commit で公開します。");

  await prisma.$transaction(async (tx) => {
    await tx.itinerary.update({
      where: { id: ITINERARY_ID },
      data: { status: "published", reviewedAt: new Date(), reviewedByAdminId: ADMIN_ID, rejectionReason: null },
    });
    await tx.adminAuditLog.create({
      data: {
        adminId: ADMIN_ID,
        action: "approve",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: { title: it.title, note: "ユーザー指示(企画運営relay 2026-11-25 09:00ごろJST、「この11本を公開して」)。榊神社座標⚠のため保留していたが、3人の再OK後(2026-11-25 09:3x)に公開" },
      },
    });
  });
  console.log("\n公開しました。");
}
main().finally(() => prisma.$disconnect());
