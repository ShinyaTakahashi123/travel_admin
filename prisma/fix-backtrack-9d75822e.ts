/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: 9d75822e「碓氷峠と安中 碓氷峠鉄道文化むら・めがね橋・熊野皇大神社」1日目 2-3-4
 * (碓氷関所跡→坂本宿→横川駅のあたりで昼食)。
 *
 * 碓氷関所跡(A)と横川駅のあたり(C、昼食)は直線約630mで近いが、間に坂本宿(B、Aから約1.6km)を
 * はさんで戻る並びになっていた。BとCを入れ替え、碓氷関所跡→横川駅のあたり(昼食)→坂本宿→
 * めがね橋の順にした(行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-route(car・foot)で測り直した(2026-11-29、OSRM、PC全体のロック・控え経由):
 *   碓氷関所跡→横川駅のあたり: 630.1m・503.8秒(foot)→ceil9分(歩き、+5の補いは車のみ)
 *   坂本宿→めがね橋(新しい組み合わせ): 2932.7m・331.9秒(car)→ceil6分+5=11分
 *   (碓氷峠鉄道文化むら→碓氷関所跡の徒歩3分と、めがね橋→熊野皇大神社の車31分は、組み合わせが
 *   変わらないため測り直し不要)
 *
 * 車の置き場所の訂正(法務2指摘2026-11-29): 車は碓氷峠鉄道文化むらに置いたまま(もとのまま)なので、
 * 横川駅のあたり(昼食)から坂本宿へは、歩いて鉄道文化むらへ戻り、そこから車で向かう形にした。
 *   横川駅のあたり→碓氷峠鉄道文化むら: 434m・5.8分(foot)→ceil6分
 *   碓氷峠鉄道文化むら→坂本宿: 2962m・352.7秒(car)→ceil6分+5=11分
 *
 * 差(km)の確認(前後の碓氷峠鉄道文化むら・めがね橋を含む5点で): もとの並び8.57km→直した並び
 * 4.91km(3.66km縮む。車の置き場所の訂正後も、関所跡→昼食→鉄道文化むらの経路はほぼ重なるため、
 * 直線距離の縮みはほぼ変わらない)
 *
 * 時刻: 碓氷峠鉄道文化むら9:30(滞在65、もとのまま)→碓氷関所跡10:38(滞在25)→
 *   横川駅のあたり(昼食)11:12(滞在40)→坂本宿12:09(滞在35)→めがね橋12:55(滞在20)→
 *   熊野皇大神社13:46(滞在45)→旧碓氷郡役所15:32(滞在25)→新島襄旧宅16:07(滞在25、
 *   出発16:32は日帰りの15:00〜17:00の内)。昼食の時刻の枠はもう無いため確かめていない。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。本文の中身(事実の説明)は変えない。
 * 説明文の「めがね橋・坂本宿」の順も、新しい並びに合わせ「坂本宿の町並み・めがね橋」に直した
 * (事実は増やしていない)。題は変えない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-9d75822e.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const DESCRIPTION_FROM = "高崎駅からレンタカーで碓氷峠鉄道文化むら・碓氷関所跡・めがね橋・坂本宿の町並みをめぐり、旧碓氷峠の熊野皇大神社・見晴台や安中市内の新島襄旧宅・旧碓氷郡役所にも立ち寄る、歴史と鉄道をめぐる日帰りプランです。";
const DESCRIPTION_TO = "高崎駅からレンタカーで碓氷峠鉄道文化むら・碓氷関所跡・坂本宿の町並み・めがね橋をめぐり、旧碓氷峠の熊野皇大神社・見晴台や安中市内の新島襄旧宅・旧碓氷郡役所にも立ち寄る、歴史と鉄道をめぐる日帰りプランです。";

const ITINERARY_ID_PREFIX = "9d75822e";
const DAY1_ID = "24154c79-e701-4e42-9280-7efe1987fc78";
const TETSUDOMURA = "def064de-265c-498f-984f-bb48f8164034";
const SEKISHO = "77721902-5404-42ca-96b5-32fab1f219a3";
const SAKAMOTO = "dd4df3b3-99e1-49c9-a1e6-eeda54157a28";
const LUNCH = "dd0c9316-255c-4e36-825b-ee12bf7e202d";
const MEGANEBASHI = "d17697ab-d6d8-4e1f-b391-99c9a7b2b147";
const KUMANO = "c0486455-159a-4e23-9aca-cfa7fe21a0a0";
const GUNYAKUSHO = "0b26d430-cbee-40dc-b135-d0330697e037";
const NIIJIMA = "3c63718b-8a94-4be6-85f6-ab04c2bf8994";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk" | "car"; min: number };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: null as string | null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [SEKISHO]:
    "碓氷峠鉄道文化むらから歩いて約3分、碓氷関所跡に着きます。碓氷関所が置かれたのは1623年のことで、中山道を通る人や荷物を取り締まる、関東出入国の関門だったといいます。西側の門を幕府が、東側の門を安中藩が守っていたとされ、その東門が昭和35年にこの場所に復元されました。史料の展示は、少し離れた麻苧茶屋に移っています。開いている日は、公式の案内で確かめましょう。この後は、歩いて約9分、横川駅のあたりで昼食にします。",
  [LUNCH]:
    "碓氷関所跡から歩いて約9分、横川駅のあたりに着き、昼食にしましょう。お店の開いている日や時間は、公式の案内で確かめましょう。この後は、歩いて約6分、車を置いた碓氷峠鉄道文化むらへ戻り、車で約11分、坂本宿へ向かいます。",
  [SAKAMOTO]:
    "横川駅のあたりから、車を置いた碓氷峠鉄道文化むらまで歩いて約6分、車で約11分、坂本宿に着きます。坂本宿は慶長年間(1596年〜1615年)にできた宿場で、宿並の長さは700mほど。ほかの宿場と違い、用水路が中央を流れる整然とした街並みが特徴でした。この先に碓氷峠越えや碓氷関所を控えていたことから、旅人の多くがここで旅装を整え、旅籠屋は40軒を数えたといいます。この後は、車で約11分、めがね橋へ向かいます。",
  [MEGANEBASHI]:
    "坂本宿から車で約11分、めがね橋に着きます。正式には碓氷第三橋梁という、明治25年に建設されたレンガのアーチ橋で、川底からの高さは31mあり、国内最大級のレンガ橋とされています。いつでも見学できます。専用の駐車場があります。この後は、車で約31分、旧碓氷峠の熊野皇大神社へ向かいます。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: TETSUDOMURA, h: 9, m: 30, stay: 65, legs: [] },
  { id: SEKISHO, h: 10, m: 38, stay: 25, legs: [{ mode: "walk", min: 3 }] },
  { id: LUNCH, h: 11, m: 12, stay: 40, legs: [{ mode: "walk", min: 9 }] },
  { id: SAKAMOTO, h: 12, m: 9, stay: 35, legs: [{ mode: "walk", min: 6 }, { mode: "car", min: 11 }] },
  { id: MEGANEBASHI, h: 12, m: 55, stay: 20, legs: [{ mode: "car", min: 11 }] },
  { id: KUMANO, h: 13, m: 46, stay: 45, legs: [{ mode: "car", min: 31 }] },
  { id: GUNYAKUSHO, h: 15, m: 32, stay: 25, legs: [{ mode: "car", min: 61 }] },
  { id: NIIJIMA, h: 16, m: 7, stay: 25, legs: [{ mode: "car", min: 10 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;
  const itinerary = await prisma.itinerary.findUniqueOrThrow({ where: { id: itineraryId }, select: { description: true } });
  if (itinerary.description !== DESCRIPTION_FROM) throw new Error(`説明文がもとの想定と違います: ${itinerary.description}`);

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [TETSUDOMURA, SEKISHO, SAKAMOTO, LUNCH, MEGANEBASHI, KUMANO, GUNYAKUSHO, NIIJIMA];
  if (day.spots.map((s) => s.id).join() !== expectedIds.join()) throw new Error(`1日目の構成が想定と違います: ${day.spots.map((s) => s.id).join()}`);

  const byId = new Map(day.spots.map((s) => [s.id, s]));
  console.log("=== もとの並び ===");
  for (const s of day.spots) {
    console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${s.transitLegs.map((l) => l.transitMode + l.transitDurationMin).join("+") || "-"}`);
  }

  console.log("\n=== 直したあとの並び ===");
  let prevEnd = -1;
  for (const p of DAY1) {
    const s = byId.get(p.id)!;
    const st = p.h * 60 + p.m;
    const legMin = p.legs.reduce((a, l) => a + l.min, 0);
    console.log(
      `${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")}-${String(Math.floor((st + p.stay) / 60)).padStart(2, "0")}:${String((st + p.stay) % 60).padStart(2, "0")} ${p.legs.map((l) => l.mode + l.min).join("+") || "-"}${prevEnd < 0 ? "" : ` (前から${st - prevEnd}分・移動${legMin}分${st - prevEnd !== legMin ? " ⚠不一致" : ""})`} ${s.name}（もと orderNo=${s.orderNo} ${hm(s.visitTime)} 滞在${s.stayDurationMin}）${s.stayDurationMin !== p.stay ? " ⚠滞在が変わっている" : ""}`
    );
    prevEnd = st + p.stay;
  }

  console.log("\n=== 説明文 ===");
  console.log(`もと: ${itinerary.description}`);
  console.log(`直後: ${DESCRIPTION_TO}`);

  console.log("\n=== 直したメモ ===");
  for (const [id, m] of Object.entries(MEMO)) console.log(`■ ${byId.get(id)!.name}\n${m}\n`);

  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const [id, m] of Object.entries(MEMO)) if (m.includes(w)) console.log(`⚠ ${byId.get(id)!.name}: 「${w}」があります`);
  }

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。");
    return;
  }

  const items = DAY1.map((p) => ({
    id: p.id,
    data: { ...timeLegs(p.h, p.m, p.stay, p.legs), ...(MEMO[p.id] !== undefined ? { memo: MEMO[p.id] } : {}) },
  }));
  await prisma.$transaction(async (tx) => {
    await tx.itinerary.update({ where: { id: itineraryId }, data: { description: DESCRIPTION_TO } });
    await setDaySpotOrder(DAY1_ID, items as never, { tx });
  });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
