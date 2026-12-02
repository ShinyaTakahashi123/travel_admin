/**
 * 「行って戻る」並び直し(docs/specs/20261129-backtrack-fix.md、しおりえ(制作補助)担当)。
 * 対象: cbce1d33「米沢・かみのやま温泉・赤湯 上杉神社・熊野大社・烏帽子山公園」1日目 2-3-4
 * (上杉神社→上杉神社のあたりで昼食→松が岬公園)。
 *
 * 上杉神社(A)と松が岬公園(C)はどちらも米沢城跡・伝国の杜の一帯にあり、次の米沢市上杉博物館も
 * 同じ一帯にあるが、間に昼食の場所(B、バス停そば、少し離れた場所)をはさんで戻る並びになっていた。
 * B・Cを入れ替え、上杉神社→松が岬公園→昼食→米沢市上杉博物館の順にした(行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-route(foot)で測り直した(2026-12-02、OSRM、PC全体のロック・控え経由。
 * 歩きは+5の補いなし):
 *   上杉神社→松が岬公園: 423m・5.7分→ceil6分
 *   松が岬公園→昼食(上杉神社前のバス停のそば): 631m・8.4分→ceil9分(もとの「昼食→松が岬公園」
 *   9分と同じ区間)
 *   昼食→米沢市上杉博物館: 134m・1.8分→ceil2分
 *
 * 移動の合計(前の上杉神社・次の博物館を含む): もとの並び(5+9+9=23分、321+631+627=1579m)→
 * 直した並び(6+9+2=17分、423+631+134=1188m、6分・391m縮む)
 *
 * 時刻: 上杉神社11:54(滞在30、もとのまま)→松が岬公園12:30(滞在45)→昼食13:24(滞在45)→
 *   米沢市上杉博物館14:11(滞在90)→笹野観音15:51(滞在40、出発16:31は1日目で、決まりの
 *   15:00〜17:00の内)。1番目(上杉神社まで)と5〜6番目(博物館・笹野観音)は区間・時刻とも
 *   変更なし。昼食の時刻の枠はもう無いため確かめていない。
 *
 * メモの書き出し・結びだけを新しい並びに合わせて直す。上杉神社の結び「歩いておよそ5分で、昼食に
 * しましょう。」→「歩いておよそ6分で、松が岬公園へ向かいましょう。」。松が岬公園の書き出し
 * 「昼食のあと、歩いておよそ9分で」→「上杉神社から歩いておよそ6分で」、結び「歩いておよそ9分で、
 * 米沢市上杉博物館へ」→「歩いておよそ9分で、昼食にしましょう」(上杉神社の結びと同じ言い方)。昼食の
 * 書き出し「上杉神社から歩いておよそ5分で」→「松が岬公園から歩いておよそ9分で」、結び「歩いておよそ
 * 9分で、松が岬公園へ」→「歩いておよそ2分で、米沢市上杉博物館へ」。米沢市上杉博物館の書き出し
 * 「松が岬公園から歩いておよそ9分で」→「昼食のあと、歩いておよそ2分で」(松が岬公園のもとの書き出し
 * と同じ言い方)。本文の中身(事実の説明)は変えない。説明文には1日目の内部の順番の記載がないため
 * 変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-backtrack-cbce1d33.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "cbce1d33";
const DAY1_ID = "c49b0588-2e0c-4ecc-a9e7-453f6ffb276b";
const MIYASAKA = "78c48a99-6b60-45c7-ab4e-305a862cbe78";
const UESUGI_SHRINE = "755a6e72-062e-43cc-8cc6-e0e81ea151f7";
const LUNCH = "f40a88c0-dabc-4b00-9859-f5eb54042487";
const MATSUGASAKI = "9e886901-9e9c-4ca0-9fac-bee55ba6593d";
const MUSEUM = "c2b4eb3a-0902-485f-b189-fdf32d323013";
const SASANO = "7b208962-20f4-4f34-ab6c-e1e631906033";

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
  [UESUGI_SHRINE]:
    "宮坂考古館から、あわせておよそ14分（車で約9分、駐車場から歩いて約5分）で、上杉神社に着きます。米沢城の本丸の跡に、明治9年（1876年）に建てられた神社で、上杉謙信と上杉鷹山を祭神としてまつりました。社殿は、米沢生まれの建築家の伊東忠太が設計しています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。参拝の時間は、公式の案内で確かめましょう。この後は、歩いておよそ6分で、松が岬公園へ向かいましょう。",
  [MATSUGASAKI]:
    "上杉神社から歩いておよそ6分で、松が岬公園に着きます。米沢城の跡の公園で、水をたたえたお堀が、城のあったころのおもかげを伝えています。お堀沿いに200本の桜が植えられ、水に映る花や、お堀にかかる赤い橋と桜の取り合わせが見どころです。このしおりは、桜のころの旅として組んでいます。桜の見ごろは、例年4月中旬から下旬ごろで、年によって早くなったり遅くなったりするので、公式の案内で確かめましょう。公園には、伊達政宗が生まれた地を示す石碑もあります。お堀に近づきすぎないよう、足もとに気をつけましょう。この後は、歩いておよそ9分で、昼食にしましょう。",
  [LUNCH]:
    "松が岬公園から歩いておよそ9分で、上杉神社前のバス停のそばに着きます。ここで昼食にしましょう。バス停の近くに、食事処があります。休みの日が決まっているので、出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。この後は、歩いておよそ2分で、米沢市上杉博物館へ向かいましょう。",
  [MUSEUM]:
    "昼食のあと、歩いておよそ2分で、米沢市上杉博物館に着きます。公園のとなりに建つ博物館で、上杉家ゆかりの数千の品々と国宝を収めています。企画展示室では、置賜の歴史や上杉の文化、郷土ゆかりの作家と作品などを取り上げた展示を開いています。展示は入れ替わるので、見られるものは公式の案内で確かめましょう。入館の締め切りの時間と休館日も、公式の案内で確かめましょう。この後は、駐車場から車でおよそ10分で、笹野観音へ向かいましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: MIYASAKA, h: 10, m: 55, stay: 45, legs: [] },
  { id: UESUGI_SHRINE, h: 11, m: 54, stay: 30, legs: [{ mode: "car", min: 9 }, { mode: "walk", min: 5 }] },
  { id: MATSUGASAKI, h: 12, m: 30, stay: 45, legs: [{ mode: "walk", min: 6 }] },
  { id: LUNCH, h: 13, m: 24, stay: 45, legs: [{ mode: "walk", min: 9 }] },
  { id: MUSEUM, h: 14, m: 11, stay: 90, legs: [{ mode: "walk", min: 2 }] },
  { id: SASANO, h: 15, m: 51, stay: 40, legs: [{ mode: "car", min: 10 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [MIYASAKA, UESUGI_SHRINE, LUNCH, MATSUGASAKI, MUSEUM, SASANO];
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
