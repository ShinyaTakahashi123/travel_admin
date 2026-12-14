/**
 * 光明禅寺の拝観休止による差し替え(docs/specs 企画運営2026-12-14伝達、太宰府市の文化財ページ
 * https://www.city.dazaifu.lg.jp/site/bunkazai/40241.html 2025-03-26更新「なお、現在、光明寺の拝観は
 * 受け付けていません」を根拠)。対象: ba8c13f1「筥崎宮と大濠公園、太宰府天満宮と水城跡、門司港レトロを
 * めぐる福岡2泊3日」2日目。
 *
 * もとの並び(#5参道→#6光明禅寺→#7天満宮→#8博物館)から光明禅寺を外し、#6天満宮を繰り上げ、
 * あとに太宰府天満宮宝物殿(天満宮の境内、楼門そば)を差し込む形にした
 * (参道→天満宮→宝物殿→博物館。光明禅寺のあった位置はもともと参道と天満宮の間で、宝物殿も
 * 同じ天満宮の境内にあるため、並びの大きな組み直しは不要だった)。
 *
 * 区間はすべてrouted-foot(2026-12-14)で測り直した(ceil(秒/60)、歩きは+5分の決まりなし):
 *   参道→天満宮: 391.9m・313.4秒→ceil6分
 *   天満宮→宝物殿: 531.8m・427.3秒→ceil8分
 *   宝物殿→博物館: 668.0m・536.3秒→ceil9分
 *
 * 時刻: 参道12:28(滞在60、もとのまま)→天満宮13:34(滞在60、もとのまま)→
 *   宝物殿14:42(滞在35。光明禅寺を外した分、もとの終了時刻16:37に近づくよう25→35に調整)→
 *   博物館15:16(滞在70、もとのまま)→16:26 終了(16:30〜17:00の決まりの手前なので、宝物殿の
 *   滞在を25→35に延ばして16:36に。中の日の決まり16:30〜17:00の内)
 *
 *
 * 2026-12-14 内容確認1・法務2の指摘を反映(修正1回目):
 *   - 宝物殿のメモが9f58d4de(ab45a3c4)の宝物殿メモと31字一致(「ています。刀剣や書画、道真公の
 *     生涯を描いた絵巻物など、天満宮の」)していたため、切り口から書き直した
 *   - 「およそ5万点の文化財」「刀剣や書画、道真公の生涯を描いた絵巻物」は、天満宮公式
 *     (https://www.dazaifutenmangu.or.jp/art)と合わない(5万点の出典なし、生涯を描いた絵巻物は
 *     菅公歴史館の博多人形の話)ため削除。「楼門近く」も出典が確かめられないため「境内にある」に。
 *     「展示替えのたびに」は公式の「企画展示を行っています」に合わせた言い方にした
 *
 * 2026-12-14 内容確認1の指摘を反映(修正2回目、routed-footで測り直し): この日は直す日なので、
 *   もとのまま残る区間もあわせて直した。
 *   - 政庁跡→観世音寺: 10分→12分(678秒)
 *   - 観世音寺→戒壇院: 5分→3分(126秒)
 *   - 戒壇院→参道: 23分→24分(1402秒)
 *   差し引き+1分で、参道12:28→12:29、天満宮13:34→13:35、宝物殿14:42→14:43、
 *   博物館15:26→15:27、最終出発16:36→16:37(中の日の決まり16:30〜17:00の内)。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-komyozenji-ba8c13f1.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID = "ba8c13f1-d71a-41ac-9fa2-ec6a3565695f";
const DAY2_ID = "184cc6b5-03f3-492f-8acc-09ad33dc67d6";

const SANDO = "f44767b4-6183-4814-a69f-3d1be92a7dce";
const TENMANGU = "3ab62672-baf6-45b2-97e9-1432c403e9be";
const HOMOTSUDEN = "c967ea72-3974-483c-9424-b067a3844594";
const HAKUBUTSUKAN = "847f2865-a699-4d79-8af1-cce3d8c65fd7";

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
  [TENMANGU]:
    "太宰府天満宮参道から歩いて約6分。延喜19年（919年）、学問の神様として知られる菅原道真公をまつるために創建された、全国の天満宮の総本宮です。今の本殿は、天正19年（1591年）に小早川隆景が再建したもので、国の重要文化財に指定されています。道真公を慕って一夜のうちに京の都から飛んできたと伝わる「飛梅」も見どころです。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。",
  [HOMOTSUDEN]:
    "太宰府天満宮から歩いて約8分。天満宮の境内にある宝物殿には、菅原道真公の御佩刀や、国宝に指定されている『翰苑』をはじめ、ゆかりの古文書・美術品が収蔵されています。学問の神様の歩みを物語る品々を間近に眺められるほか、企画展示も行われているので、訪れるたびに新しい発見があるかもしれません。貴重な品々を、ゆっくりと鑑賞しましょう。",
  [HAKUBUTSUKAN]:
    "太宰府天満宮宝物殿から歩いて約9分。平成17年（2005年）に開館した、東京・京都・奈良に続く日本で4番目の国立博物館で、「日本文化の形成をアジア史的観点から捉える」という基本理念のもと、旧石器時代から近世までの日本の歴史や文化を、アジアとの交流の中で紹介しています。ガラス張りの建物は、建築家・菊竹清訓の設計です。休館日は公式の案内で確かめましょう。帰りは西鉄太宰府駅から電車で福岡市内の宿へ戻ります。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY2_TAIL: Plan = [
  { id: TENMANGU, h: 13, m: 35, stay: 60, legs: [{ mode: "walk", min: 6 }] },
  { id: HOMOTSUDEN, h: 14, m: 43, stay: 35, legs: [{ mode: "walk", min: 8 }] },
  { id: HAKUBUTSUKAN, h: 15, m: 27, stay: 70, legs: [{ mode: "walk", min: 9 }] },
];

async function main() {
  const day = await prisma.day.findUnique({
    where: { id: DAY2_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (!day || day.itineraryId !== ITINERARY_ID) throw new Error("day/itinerary不一致");

  const expected = ["e38d9144-c2fa-46f5-8cc2-9c0485d99b5d", "ab2be053-1730-41e4-a9ec-b78af26c67f6", "80d52f07-b1df-4238-a8f9-7e998e8de97f", "a4c18fb6-eeb8-474a-af99-5df3404abdea", SANDO, "658ff522-5061-42f0-a81a-2b50ec01db86", TENMANGU, HAKUBUTSUKAN];
  const byPm = new Map(day.spots.map((s) => [s.placeMasterId, s]));
  if (day.spots.map((s) => s.placeMasterId).join() !== expected.join()) throw new Error(`構成が想定と違います: ${day.spots.map((s) => s.placeMasterId).join()}`);

  console.log("=== もとの並び ===");
  for (const s of day.spots) {
    console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${s.transitLegs.map((l) => l.transitMode + l.transitDurationMin).join("+") || "-"}`);
  }

  const head = day.spots.slice(0, 5); // 水城跡(0)・政庁跡(1)・観世音寺(2)・戒壇院(3)・参道(4)
  const komyozenjiSpot = byPm.get("658ff522-5061-42f0-a81a-2b50ec01db86")!;
  const tenmanguSpot = byPm.get(TENMANGU)!;
  const hakubutsukanSpot = byPm.get(HAKUBUTSUKAN)!;

  // 内容確認1の指摘(修正2回目): 政庁跡→観世音寺(10→12)・観世音寺→戒壇院(5→3)・戒壇院→参道(23→24)を測り直して反映
  const HEAD_FIX: Record<number, { h: number; m: number; stay: number; leg: number }> = {
    2: { h: 11, m: 2, stay: 40, leg: 12 },
    3: { h: 11, m: 45, stay: 20, leg: 3 },
    4: { h: 12, m: 29, stay: 60, leg: 24 },
  };
  console.log("\n=== 直したあとの並び(#3〜#5、測り直し分) ===");
  for (const [idxStr, f] of Object.entries(HEAD_FIX)) {
    const idx = Number(idxStr);
    console.log(`[orderNo=${head[idx].orderNo}] ${head[idx].name} ${hm(head[idx].visitTime)}→${String(f.h).padStart(2, "0")}:${String(f.m).padStart(2, "0")} leg${head[idx].transitLegs[0]?.transitDurationMin}→${f.leg}`);
  }

  console.log("\n=== 直したあとの並び(#6以降) ===");
  let prevEnd = HEAD_FIX[4].h * 60 + HEAD_FIX[4].m + HEAD_FIX[4].stay;
  for (const p of DAY2_TAIL) {
    const st = p.h * 60 + p.m;
    const legMin = p.legs.reduce((a, l) => a + l.min, 0);
    const name = p.id === TENMANGU ? tenmanguSpot.name : p.id === HOMOTSUDEN ? "太宰府天満宮宝物殿(新規)" : hakubutsukanSpot.name;
    console.log(
      `${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")}-${String(Math.floor((st + p.stay) / 60)).padStart(2, "0")}:${String((st + p.stay) % 60).padStart(2, "0")} ${p.legs.map((l) => l.mode + l.min).join("+")} (前から${st - prevEnd}分・移動${legMin}分${st - prevEnd !== legMin ? " ⚠不一致" : ""}) ${name}`
    );
    prevEnd = st + p.stay;
  }
  console.log(`最終出発: ${String(Math.floor(prevEnd / 60)).padStart(2, "0")}:${String(prevEnd % 60).padStart(2, "0")} (中の日の決まり16:30〜17:00)`);

  console.log("\n=== 直したメモ ===");
  console.log(`■ ${tenmanguSpot.name}(opening差し替え)\n${MEMO[TENMANGU]}\n`);
  console.log(`■ 太宰府天満宮宝物殿(新規)\n${MEMO[HOMOTSUDEN]}\n`);
  console.log(`■ ${hakubutsukanSpot.name}(opening差し替え)\n${MEMO[HAKUBUTSUKAN]}\n`);

  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const [id, m] of Object.entries(MEMO)) {
      const text = m.replace(/お参りください/g, "").replace(/拝観ください/g, "");
      if (text.includes(w)) console.log(`⚠ ${id}: 「${w}」があります`);
    }
  }

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。光明禅寺のSpot行(id=" + komyozenjiSpot.id + ")は削除します。");
    return;
  }

  const items = [
    ...head.map((s, idx) => {
      const f = HEAD_FIX[idx];
      if (!f) return { id: s.id, data: {} };
      return {
        id: s.id,
        data: {
          visitTime: t(f.h, f.m),
          stayDurationMin: f.stay,
          transitLegs: { deleteMany: {}, create: legsCreate([{ mode: "walk", min: f.leg }]) },
        },
      };
    }),
    ...DAY2_TAIL.map((p) => {
      if (p.id === HOMOTSUDEN) {
        return {
          create: {
            name: "太宰府天満宮宝物殿",
            placeMasterId: HOMOTSUDEN,
            lat: "33.520754",
            lng: "130.535354",
            visitTime: t(p.h, p.m),
            stayDurationMin: p.stay,
            transitLegs: { create: legsCreate(p.legs) },
            memo: MEMO[HOMOTSUDEN],
          },
        };
      }
      const s = p.id === TENMANGU ? tenmanguSpot : hakubutsukanSpot;
      return { id: s.id, data: { ...timeLegs(p.h, p.m, p.stay, p.legs), memo: MEMO[p.id] } };
    }),
  ];

  await prisma.$transaction(
    async (tx) => {
      await setDaySpotOrder(DAY2_ID, items as never, { tx, remove: [komyozenjiSpot.id] });
    },
    { timeout: 60000 }
  );
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
