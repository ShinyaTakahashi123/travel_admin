/**
 * 光明禅寺の拝観休止による差し替え(docs/specs 企画運営2026-12-14伝達、太宰府市の文化財ページ
 * https://www.city.dazaifu.lg.jp/site/bunkazai/40241.html 2025-03-26更新「なお、現在、光明寺の拝観は
 * 受け付けていません」を根拠)。対象: 9f58d4de「天満宮と九州国立博物館、太宰府の歴史と文化を巡る旅」1日目。
 *
 * この旅はすでに太宰府天満宮宝物殿(#2)・菅公歴史館(#3)・天開稲荷社(#7)を使っているため、
 * 企画運営の指示どおり光明禅寺(#5)は差し替えずに削り、前後(参道・博物館)の滞在を延ばした。
 *
 * 区間はrouted-foot(2026-12-14)で測り直した:
 *   参道→博物館(直接): 668.1m・534.6秒→ceil9分
 *
 * 時刻: 光明禅寺(leg3+滞在30+leg7=40分)を削った分、参道→博物館の直接区間(9分)との差31分を、
 *   参道の滞在(+20、60→80)と博物館の滞在(+11、60→71)に分けて足し、天開稲荷社の時刻・区間は
 *   もとのまま(到着15:56・滞在34・最終出発16:30、初日の決まり16:30〜17:00の内)に保った。
 *
 * 説明文: 「光明禅寺を巡り」の一節を外した。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-komyozenji-9f58d4de.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID = "9f58d4de-de1f-4ee2-9719-0aeadfc7fd0f";
const DAY1_ID = "8131749f-57e6-4cdf-a2ba-3d0eb2f9928c";
const KOMYOZENJI_PM = "658ff522-5061-42f0-a81a-2b50ec01db86";

const SANDO = "f5c797ff-33c3-4094-97b8-64e6d82316ac"; // spot id
const HAKUBUTSUKAN = "4a7689e5-bdf2-486b-88a0-c28b3db3c86b"; // spot id

const OLD_DESC =
  "1日目は九州国立博物館から天開稲荷社、学問の神様・太宰府天満宮とその参道、光明禅寺を巡り、2日目は観世音寺や戒壇院、大宰府政庁跡、坂本八幡宮、竈門神社へ。太宰府の歴史と信仰を深く味わう1泊2日です。";
const NEW_DESC =
  "1日目は九州国立博物館から天開稲荷社、学問の神様・太宰府天満宮とその参道を巡り、2日目は観世音寺や戒壇院、大宰府政庁跡、坂本八幡宮、竈門神社へ。太宰府の歴史と信仰を深く味わう1泊2日です。";

const SANDO_MEMO =
  "菅公歴史館からは歩いておよそ5分です。太宰府天満宮参道は、西鉄太宰府駅から天満宮の入り口まで続く、およそ400mの表参道です。名物の梅ヶ枝餅を焼く香ばしい匂いが漂う店をはじめ、和菓子店や伝統工芸品店、モダンなカフェまでが軒を連ね、多くの参拝客でにぎわいます。このあたりの飲食店で昼食にしましょう。食べ歩きや買い物を楽しみながら、太宰府らしい門前町の賑わいを味わってみましょう。続いては、歩いておよそ9分の九州国立博物館へ向かいましょう。";
const HAKUBUTSUKAN_MEMO =
  "太宰府天満宮参道からは歩いておよそ9分です。九州国立博物館は、東京・京都・奈良に次ぐ、国内4番目の国立博物館として平成17年(2005)に開館しました。「日本文化の形成をアジア史的観点から捉える」をコンセプトに、遣唐使や元寇など、アジア諸国との交流を通じて育まれてきた日本の歴史と文化を紹介しています。観世音寺に伝わっていた国宝の梵鐘をはじめ、貴重な文化財の数々を間近に見ることができます。太宰府天満宮とはアクセストンネルで結ばれており、参拝とあわせて気軽に立ち寄れます。広々とした展示室で、アジアの中の日本の歴史をじっくりとたどってみましょう。続いては、歩いておよそ12分の天開稲荷社へ向かいましょう。";

async function main() {
  const itin = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { description: true } });
  if (itin?.description !== OLD_DESC) throw new Error(`description不一致: ${itin?.description}`);

  const day = await prisma.day.findUnique({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (!day || day.itineraryId !== ITINERARY_ID) throw new Error("day/itinerary不一致");
  const expectedPm = ["3ab62672-baf6-45b2-97e9-1432c403e9be", "c967ea72-3974-483c-9424-b067a3844594", "c4bd370f-54e6-456b-bc08-eb34bc818a0a", "f44767b4-6183-4814-a69f-3d1be92a7dce", KOMYOZENJI_PM, "847f2865-a699-4d79-8af1-cce3d8c65fd7", "2ee87d99-e0b5-403d-b66e-de7c38871302"];
  if (day.spots.map((s) => s.placeMasterId).join() !== expectedPm.join()) throw new Error(`構成が想定と違います: ${day.spots.map((s) => s.placeMasterId).join()}`);

  console.log("=== もとの並び ===");
  for (const s of day.spots) console.log(`[orderNo=${s.orderNo}] ${s.name} id=${s.id}`);

  const sandoSpot = day.spots.find((s) => s.id === SANDO)!;
  const hakubutsukanSpot = day.spots.find((s) => s.id === HAKUBUTSUKAN)!;
  const komyozenjiSpot = day.spots.find((s) => s.placeMasterId === KOMYOZENJI_PM)!;
  const tenkaiSpot = day.spots.find((s) => s.name === "天開稲荷社")!;
  const before = day.spots.filter((s) => s.id !== SANDO && s.id !== HAKUBUTSUKAN && s.id !== komyozenjiSpot.id && s.id !== tenkaiSpot.id);

  console.log("\n直す内容: 光明禅寺(id=" + komyozenjiSpot.id + ")を削除。参道stay 60→80。博物館stay 60→71、leg(参道→博物館)=walk9。天開稲荷社は不変。");
  const hm2 = (h: number, m: number) => `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
  const sandoEnd = 13 * 60 + 4 + 80;
  const hakuArr = sandoEnd + 9;
  const hakuEnd = hakuArr + 71;
  const tenkaiArr = hakuEnd + 12;
  console.log(
    `検算: 参道13:04(stay80)→${hm2(Math.floor(sandoEnd / 60), sandoEnd % 60)} →walk9→ 博物館${hm2(Math.floor(hakuArr / 60), hakuArr % 60)}(stay71)→${hm2(Math.floor(hakuEnd / 60), hakuEnd % 60)} →walk12→ 天開稲荷社${hm2(Math.floor(tenkaiArr / 60), tenkaiArr % 60)}(もとの到着15:56と一致=${tenkaiArr === 15 * 60 + 56})`
  );
  console.log("\n=== 直したメモ ===");
  console.log(`■ ${sandoSpot.name}\n${SANDO_MEMO}\n`);
  console.log(`■ ${hakubutsukanSpot.name}\n${HAKUBUTSUKAN_MEMO}\n`);
  console.log(`■ description\n${NEW_DESC}\n`);

  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const m of [SANDO_MEMO, HAKUBUTSUKAN_MEMO]) if (m.includes(w)) console.log(`⚠ 「${w}」があります: ${m.slice(0, 30)}...`);
  }

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。");
    return;
  }

  await prisma.$transaction(
    async (tx) => {
      await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESC } });
      await setDaySpotOrder(
        DAY1_ID,
        [
          ...before.map((s) => ({ id: s.id, data: {} })),
          {
            id: sandoSpot.id,
            data: {
              stayDurationMin: 80,
              memo: SANDO_MEMO,
            },
          },
          {
            id: hakubutsukanSpot.id,
            data: {
              visitTime: new Date(Date.UTC(1970, 0, 1, 14, 33)),
              stayDurationMin: 71,
              memo: HAKUBUTSUKAN_MEMO,
              transitLegs: { deleteMany: {}, create: [{ orderNo: 1, transitMode: "walk", transitDurationMin: 9, transitLine: null }] },
            },
          },
          { id: tenkaiSpot.id, data: {} },
        ] as never,
        { tx, remove: [komyozenjiSpot.id] }
      );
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
