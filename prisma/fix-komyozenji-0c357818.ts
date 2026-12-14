/**
 * 光明禅寺の拝観休止による差し替え(docs/specs 企画運営2026-12-14伝達、太宰府市の文化財ページ
 * https://www.city.dazaifu.lg.jp/site/bunkazai/40241.html 2025-03-26更新「なお、現在、光明寺の拝観は
 * 受け付けていません」を根拠)。対象: 0c357818「梅ヶ枝餅片手に、学問の神様・太宰府天満宮を巡るプラン」
 * (日帰り)1日目。光明禅寺は1日目の1か所目(旅の始まり)だったため、新しい1か所目の大宰府展示館に
 * 「1日目は、〜からです。」の書き出しを移した。
 *
 * 大宰府政庁跡に近い大宰府展示館に差し替えた(観世音寺に向かう途中、政庁跡クラスターに近い点のほうが、
 * もとの光明禅寺(天満宮の近く、観世音寺まで22分)より地理的に自然なため)。
 *
 * 区間はrouted-foot(2026-12-14)で測り直した:
 *   大宰府展示館→観世音寺: 627.1m・505.4秒→ceil9分
 *
 * 時刻: 光明禅寺(stay38+leg22=60分)→展示館(stay30+leg9=39分)で21分短くなる。1か所目の開始を
 *   09:00→09:21(日帰りの決まり8:30〜9:30の内)に21分遅らせることで、#2(観世音寺)の到着が
 *   もとと同じ10:00にそろうため、#2以降の時刻・区間・滞在は一切変えずに済む
 *   (最終出発16:43、日帰りの決まり16:30〜17:00の内、もとのまま)。
 *
 * 説明文: 書き出しを「苔の庭が美しい光明禅寺から」→「大宰府の歴史を伝える大宰府展示館から」に変更。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-komyozenji-0c357818.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID = "0c357818-63ed-4bb0-9248-29f2516925b8";
const DAY1_ID = "5c58bb90-9646-47d0-97de-925040a0d00a";
const KOMYOZENJI_PM = "658ff522-5061-42f0-a81a-2b50ec01db86";
const TENJIKAN_PM = "9866af01-9f61-4c51-96b3-e8ec5f508e41";

const OLD_DESC = "苔の庭が美しい光明禅寺から、観世音寺、戒壇院、名物の梅ヶ枝餅が並ぶ太宰府天満宮参道、縁結びで人気の竈門神社まで。太宰府の歴史と参道グルメを1日で楽しむプランです。";
const NEW_DESC = "大宰府の歴史を伝える大宰府展示館から、観世音寺、戒壇院、名物の梅ヶ枝餅が並ぶ太宰府天満宮参道、縁結びで人気の竈門神社まで。太宰府の歴史と参道グルメを1日で楽しむプランです。";

const TENJIKAN_MEMO =
  "1日目は、大宰府の歴史を今に伝える大宰府展示館からです。大宰府政庁跡から出土した品々をはじめ、かつて西の都として栄えた大宰府の歴史と文化を紹介する資料館で、政庁の建物を復元した模型を通じて、往時の姿を具体的に思い描くことができます。古代大宰府の歴史に触れながら、旅の一日を始めましょう。続いては、歩いておよそ9分、観世音寺へ向かいましょう。";
const KANZEONJI_MEMO =
  "大宰府展示館から歩いておよそ9分、観世音寺に着きます。天智天皇が母・斉明天皇の追善のために発願し、奈良時代に完成したと伝えられる古刹です。日本最古とされる梵鐘は国宝に指定されており、現在は九州国立博物館に寄託されています。かつては九州を代表する大寺院として栄え、今もその礎石などから当時の壮大さをしのぶことができます。静かに、敬意をもって拝観しましょう。続いては、歩いておよそ5分、戒壇院へ向かいましょう。";

async function main() {
  const itin = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { description: true } });
  if (itin?.description !== OLD_DESC) throw new Error(`description不一致: ${itin?.description}`);

  const day = await prisma.day.findUnique({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (!day || day.itineraryId !== ITINERARY_ID) throw new Error("day/itinerary不一致");
  const expectedPm = [KOMYOZENJI_PM, "80d52f07-b1df-4238-a8f9-7e998e8de97f", "a4c18fb6-eeb8-474a-af99-5df3404abdea", "ab2be053-1730-41e4-a9ec-b78af26c67f6", "f44767b4-6183-4814-a69f-3d1be92a7dce", "3ab62672-baf6-45b2-97e9-1432c403e9be", "847f2865-a699-4d79-8af1-cce3d8c65fd7", "ef62ec1d-bb48-4210-b7c8-a656ce97194c"];
  if (day.spots.map((s) => s.placeMasterId).join() !== expectedPm.join()) throw new Error(`構成が想定と違います: ${day.spots.map((s) => s.placeMasterId).join()}`);

  console.log("=== もとの並び ===");
  for (const s of day.spots) console.log(`[orderNo=${s.orderNo}] ${s.name} id=${s.id} visitTime=${s.visitTime?.toISOString().slice(11, 16)} stay=${s.stayDurationMin}`);

  const komyozenjiSpot = day.spots[0];
  const kanzeonjiSpot = day.spots[1];
  const rest = day.spots.slice(2); // #3以降は不変

  // 開始09:21+stay30+leg9=10:00で、もとの#2到着10:00と完全に一致するため、#3以降は無変更でよい
  const restUnchanged = rest.map((s) => ({ id: s.id, data: {} }));
  console.log("\n検算: 展示館09:21(stay30)→09:51 →walk9→ 観世音寺10:00(もとの到着10:00と一致)。以降#3〜#8は完全に不変。");

  console.log("\n=== 直したメモ ===");
  console.log(`■ 大宰府展示館(新規・1日目の書き出し)\n${TENJIKAN_MEMO}\n`);
  console.log(`■ ${kanzeonjiSpot.name}\n${KANZEONJI_MEMO}\n`);
  console.log(`■ description\n${NEW_DESC}\n`);

  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const m of [TENJIKAN_MEMO, KANZEONJI_MEMO]) if (m.includes(w)) console.log(`⚠ 「${w}」があります`);
  }

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。光明禅寺のSpot行(id=" + komyozenjiSpot.id + ")は削除します。");
    return;
  }

  await prisma.$transaction(
    async (tx) => {
      await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESC } });
      await setDaySpotOrder(
        DAY1_ID,
        [
          {
            create: {
              name: "大宰府展示館",
              placeMasterId: TENJIKAN_PM,
              lat: "33.513716",
              lng: "130.516167",
              visitTime: new Date(Date.UTC(1970, 0, 1, 9, 21)),
              stayDurationMin: 30,
              memo: TENJIKAN_MEMO,
            },
          },
          {
            id: kanzeonjiSpot.id,
            data: {
              visitTime: new Date(Date.UTC(1970, 0, 1, 10, 0)),
              memo: KANZEONJI_MEMO,
              transitLegs: { deleteMany: {}, create: [{ orderNo: 1, transitMode: "walk", transitDurationMin: 9, transitLine: null }] },
            },
          },
          ...restUnchanged,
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
