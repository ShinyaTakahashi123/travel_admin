import { prisma } from "../src/lib/prisma";

const ID_PREFIX = process.argv[2];

function hm(d: Date) {
  return `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
}

async function main() {
  const rows = await prisma.$queryRawUnsafe<{ id: string }[]>(
    `SELECT id FROM itinerary WHERE id::text LIKE $1 LIMIT 2`,
    `${ID_PREFIX}%`
  );
  if (rows.length !== 1) throw new Error(`matched ${rows.length} itineraries for prefix ${ID_PREFIX}`);
  const ITINERARY_ID = rows[0].id;
  const itinerary = await prisma.itinerary.findFirstOrThrow({ where: { id: ITINERARY_ID } });
  console.log("=== Itinerary ===");
  console.log("id:", itinerary.id);
  console.log("title:", itinerary.title);
  console.log("description:", itinerary.description);
  console.log("status:", itinerary.status);

  const days = await prisma.day.findMany({
    where: { itineraryId: ITINERARY_ID },
    orderBy: { dayNumber: "asc" },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { photos: true } } },
  });

  for (const d of days) {
    console.log(`\n=== Day ${d.dayNumber} (dayId=${d.id}) ===`);
    for (const s of d.spots) {
      console.log(
        `\n[orderNo=${s.orderNo}] ${s.name} (id=${s.id})\n  visitTime=${s.visitTime ? hm(s.visitTime) : null} stayDurationMin=${s.stayDurationMin}\n  memo=${s.memo}\n  photos=${JSON.stringify(s.photos.map((p) => ({ url: p.url, caption: p.caption })))}`
      );
    }
  }
}
main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
