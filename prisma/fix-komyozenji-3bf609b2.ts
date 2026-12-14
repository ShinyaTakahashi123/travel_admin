/**
 * 光明禅寺の拝観休止による差し替え(docs/specs 企画運営2026-12-14伝達、太宰府市の文化財ページ
 * https://www.city.dazaifu.lg.jp/site/bunkazai/40241.html 2025-03-26更新「なお、現在、光明寺の拝観は
 * 受け付けていません」を根拠)。対象: 3bf609b2「竈門神社と光明禅寺、太宰府の縁結びと史跡を巡るプラン」
 * (日帰り)1日目。タイトルに「光明禅寺」が入っているため、タイトル・説明文も直す対象。
 *
 * もとの光明禅寺(#4)のメモは、そこへ向かう道すがら梅ヶ枝餅の店が並ぶことを理由にこの日の唯一の
 * 昼食を割り当てていた。候補の宝物殿・菅公歴史館・天開稲荷社はいずれも天満宮の境内(鳥居の内側)で
 * 食事処がないため、そのまま差し替えると昼食の場所がなくなってしまう。そこで、光明禅寺とほぼ同じ
 * 位置(150mほどの違い)にある太宰府天満宮参道に差し替え、昼食の一文もそのまま参道の実際の店に
 * 結びつけた。
 *
 * 区間はrouted-foot/routed-car(2026-12-14)で測り直した:
 *   九州国立博物館→太宰府天満宮参道(歩き): 668.1m・534.6秒→ceil9分
 *   太宰府天満宮参道→坂本八幡宮(車。歩きは2129秒=36分近くかかるため車のまま):
 *     3068.2m・422.9秒→ceil8分、OSRMは駐車・信号を含まないためceil8+5(駐車)=13分
 *
 * 時刻: #3博物館(11:40,stay90,もとのまま)→#4参道13:19(leg9,stay60)→#5坂本八幡宮14:32(leg13,
 *   stay25,もとのまま)→以降#6〜#8はleg・stayもとのまま、時刻だけ+2分(14:30→14:32の差分を
 *   そのまま伝播)。最終出発16:45(日帰りの決まり16:30〜17:00の内)。
 *
 * タイトル・説明文: 「光明禅寺」を外し、差し替えた参道にふれる形にした。
 *
 * 2026-12-14 内容確認1・法務2・企画運営の指摘を反映(修正1回目):
 *   - 参道のメモが既存の参道メモ(5e60c093・4b895db6・5d99295d)と22字一致(「餅を梅の枝に刺して
 *     差し入れたという言い伝えが」)していたため、言い回しを変えた。由来自体は天満宮公式
 *     (https://www.dazaifutenmangu.or.jp/about/tenjinsama-ume)で確かめた
 *   - 「近所の老婆」→「近くに住むおばあさん」、「ここ参道の店で」→「参道の店で」
 *   - 「食べ歩きをしながら」はitinerary-rules.md「食べ歩きを勧めない」に当たるため
 *     「買い物や食事を楽しみながら」に変更
 *   - タイトルの「縁結び」は、タイトル・タグで使わない決まり(2026-10-12決定)に当たるため
 *     「祈り」に差し替え、新題名の「参道グルメ」も宣伝調のため「天満宮参道」に変更。
 *     説明文の新しい一文も「名物の梅ヶ枝餅で賑わう」→「梅ヶ枝餅を焼く店が並ぶ」に(宣伝調を弱める)。
 *     もとからある説明文の「縁結びで人気の竈門神社」は、今回の変更対象外のため触れていない
 *     (削るかどうかは企画運営・法務に確認依頼中)
 *   - 坂本八幡宮の祈りの一文を、今の決まりの形「今も祈りが続く場所ですので、静かに、敬意を
 *     もってお参りしましょう。」にそろえた(企画運営の指示、触るメモだけ)
 *
 * 2026-12-14 企画運営の判断: 説明文の「縁結びで人気の竈門神社」は、題名ではなく説明文なので
 *   「縁結び」は残してよいが、「人気の」は評価の言い方のため、#1竈門神社のメモで使っている
 *   出典に沿った言い方「縁結びの神様として知られる竈門神社」に差し替えた。
 *
 * 2026-12-14 内容確認1の指摘を反映(修正2回目、routed-car/routed-footで測り直し): この日は
 *   直す日なので、もとのまま残る区間もあわせて直した。
 *   - 坂本八幡宮→政庁跡: 8分→6分(321秒)
 *   - 政庁跡→戒壇院: 7分→11分(631秒)
 *   結果、政庁跡15:03(もとのまま)→戒壇院15:44(+4分)→観世音寺16:07(+4分)→16:47終了
 *   (日帰りの決まり16:30〜17:00の内)。
 *
 * 2026-12-14 内容確認1の「できれば」の指摘を反映: 坂本八幡宮メモで「静か」が2回続いていたため、
 *   前の一文を「氏神様として親しまれる神社です。」に変えてつながりをよくした。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-komyozenji-3bf609b2.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID = "3bf609b2-ae6f-44ac-8c77-801dc4c56157";
const DAY1_ID = "b50c4d75-979b-4ce0-a3cb-61e2c6d2e2d1";
const KOMYOZENJI_PM = "658ff522-5061-42f0-a81a-2b50ec01db86";
const SANDO_PM = "f44767b4-6183-4814-a69f-3d1be92a7dce";

const OLD_TITLE = "竈門神社と光明禅寺、太宰府の縁結びと史跡を巡るプラン";
const NEW_TITLE = "竈門神社と天満宮参道、太宰府の祈りと史跡を巡るプラン";
const OLD_DESC =
  "定番の天満宮参拝に加えて、縁結びで人気の竈門神社や、苔むした庭が美しい光明禅寺など、静かな太宰府の魅力を発見する日帰りプランです。九州国立博物館や、大宰府政庁跡・戒壇院・観世音寺など、古代大宰府の史跡もあわせてめぐります。";
const NEW_DESC =
  "定番の天満宮参拝に加えて、縁結びの神様として知られる竈門神社や、梅ヶ枝餅を焼く店が並ぶ天満宮参道など、太宰府ならではの魅力を巡る日帰りプランです。九州国立博物館や、大宰府政庁跡・戒壇院・観世音寺など、古代大宰府の史跡もあわせてめぐります。";

const SANDO_MEMO =
  "九州国立博物館からは徒歩9分ほどです。太宰府天満宮の表参道には、名物の梅ヶ枝餅を扱う店をはじめ、土産物店や飲食店が軒を連ねています。左遷された道真公を気の毒に思った近くに住むおばあさんが、好物の餅を梅の枝につけて差し入れたことに由来すると伝えられており、梅ヶ枝餅の名の由来のひとつとして知られています。参道の店で昼食をとりましょう。買い物や食事を楽しみながら、太宰府らしい賑わいを味わいましょう。";
const SAKAMOTO_MEMO_OPEN = "太宰府天満宮参道からは車でおよそ13分です。";
const SAKAMOTO_PRAYER_OLD = "今も地域の氏神様として親しまれる、静かな神社です。静かに、敬意をもってお参りしましょう。";
const SAKAMOTO_PRAYER_NEW = "今も地域の氏神様として親しまれる神社です。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。";

async function main() {
  const itin = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { title: true, description: true } });
  if (itin?.title !== OLD_TITLE) throw new Error(`title不一致: ${itin?.title}`);
  if (itin?.description !== OLD_DESC) throw new Error(`description不一致: ${itin?.description}`);

  const day = await prisma.day.findUnique({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (!day || day.itineraryId !== ITINERARY_ID) throw new Error("day/itinerary不一致");
  const expectedPm = [
    "ef62ec1d-bb48-4210-b7c8-a656ce97194c",
    "3ab62672-baf6-45b2-97e9-1432c403e9be",
    "847f2865-a699-4d79-8af1-cce3d8c65fd7",
    KOMYOZENJI_PM,
    "5c2968a1-6a43-47c9-b004-58ffbc5fdbdb",
    "ab2be053-1730-41e4-a9ec-b78af26c67f6",
    "a4c18fb6-eeb8-474a-af99-5df3404abdea",
    "80d52f07-b1df-4238-a8f9-7e998e8de97f",
  ];
  if (day.spots.map((s) => s.placeMasterId).join() !== expectedPm.join()) throw new Error(`構成が想定と違います: ${day.spots.map((s) => s.placeMasterId).join()}`);

  console.log("=== もとの並び ===");
  for (const s of day.spots) console.log(`[orderNo=${s.orderNo}] ${s.name} id=${s.id} visitTime=${s.visitTime?.toISOString().slice(11, 16)} stay=${s.stayDurationMin}`);

  const komyozenjiSpot = day.spots[3];
  const sakamotoSpot = day.spots[4];
  const after = day.spots.slice(5); // #6政庁跡・#7戒壇院・#8観世音寺

  const sakamotoOld = sakamotoSpot.visitTime!; // 14:30
  const sakamotoNew = new Date(Date.UTC(1970, 0, 1, 14, 32));
  console.log(`\n坂本八幡宮: ${sakamotoOld.toISOString().slice(11, 16)} → ${sakamotoNew.toISOString().slice(11, 16)}`);

  const sakamotoFullMemoOld = sakamotoSpot.memo ?? "";
  if (!sakamotoFullMemoOld.startsWith("光明禅寺からは車で移動します。")) throw new Error("坂本八幡宮memoの書き出しが想定と違います: " + sakamotoFullMemoOld.slice(0, 30));
  if (!sakamotoFullMemoOld.includes(SAKAMOTO_PRAYER_OLD)) throw new Error("坂本八幡宮memoの祈りの一文が想定と違います");
  const sakamotoBody = sakamotoFullMemoOld.slice("光明禅寺からは車で移動します。".length).replace(SAKAMOTO_PRAYER_OLD, SAKAMOTO_PRAYER_NEW);
  const sakamotoFullMemoNew = SAKAMOTO_MEMO_OPEN + sakamotoBody;

  // 内容確認1の指摘(修正2回目): 坂本八幡宮→政庁跡8→6分、政庁跡→戒壇院7→11分で測り直し
  const seichoatoSpot = after[0];
  const kaidaninSpot = after[1];
  const kanzeonjiSpot = after[2];
  const seichoatoNew = new Date(Date.UTC(1970, 0, 1, 15, 3));
  const kaidaninNew = new Date(Date.UTC(1970, 0, 1, 15, 44));
  const kanzeonjiNew = new Date(Date.UTC(1970, 0, 1, 16, 7));
  const SEICHOATO_LEG_OLD = "坂本八幡宮からは徒歩8分ほどです。";
  const SEICHOATO_LEG_NEW = "坂本八幡宮からは徒歩6分ほどです。";
  const KAIDANIN_LEG_OLD = "大宰府政庁跡からは徒歩7分ほどです。";
  const KAIDANIN_LEG_NEW = "大宰府政庁跡からは徒歩11分ほどです。";
  const seichoatoMemoOld = seichoatoSpot.memo ?? "";
  const kaidaninMemoOld = kaidaninSpot.memo ?? "";
  if (!seichoatoMemoOld.startsWith(SEICHOATO_LEG_OLD)) throw new Error("政庁跡memoの書き出しが想定と違います: " + seichoatoMemoOld.slice(0, 30));
  if (!kaidaninMemoOld.startsWith(KAIDANIN_LEG_OLD)) throw new Error("戒壇院memoの書き出しが想定と違います: " + kaidaninMemoOld.slice(0, 30));
  const seichoatoMemoNew = SEICHOATO_LEG_NEW + seichoatoMemoOld.slice(SEICHOATO_LEG_OLD.length);
  const kaidaninMemoNew = KAIDANIN_LEG_NEW + kaidaninMemoOld.slice(KAIDANIN_LEG_OLD.length);
  console.log("検算(#6以降):");
  console.log(`  ${seichoatoSpot.name}: ${seichoatoSpot.visitTime?.toISOString().slice(11, 16)} → 15:03 (leg8→6)`);
  console.log(`  ${kaidaninSpot.name}: ${kaidaninSpot.visitTime?.toISOString().slice(11, 16)} → 15:44 (leg7→11)`);
  console.log(`  ${kanzeonjiSpot.name}: ${kanzeonjiSpot.visitTime?.toISOString().slice(11, 16)} → 16:07`);
  const lastEnd = 16 * 60 + 7 + kanzeonjiSpot.stayDurationMin!;
  console.log(`最終出発: ${String(Math.floor(lastEnd / 60)).padStart(2, "0")}:${String(lastEnd % 60).padStart(2, "0")} (日帰りの決まり16:30〜17:00)`);

  console.log("\n=== 直したメモ ===");
  console.log(`■ 太宰府天満宮参道(新規)\n${SANDO_MEMO}\n`);
  console.log(`■ 坂本八幡宮(opening差し替え・祈りの一文を決まりの形に)\n${sakamotoFullMemoNew}\n`);
  console.log(`■ ${seichoatoSpot.name}(leg8→6の一文だけ差し替え)\n${seichoatoMemoNew}\n`);
  console.log(`■ ${kaidaninSpot.name}(leg7→11の一文だけ差し替え)\n${kaidaninMemoNew}\n`);
  console.log(`■ title\n${NEW_TITLE}\n`);
  console.log(`■ description\n${NEW_DESC}\n`);

  for (const w of ["おすすめ", "よいでしょう", "食べ歩き"]) {
    if (SANDO_MEMO.includes(w)) console.log(`⚠ 「${w}」があります(参道)`);
  }
  if (SANDO_MEMO.includes("ください")) console.log("⚠ 「ください」があります(参道)");
  if (sakamotoFullMemoNew.replace(/お参りしましょう/g, "").includes("ください")) console.log("⚠ 「ください」があります(坂本八幡宮)");

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。光明禅寺のSpot行(id=" + komyozenjiSpot.id + ")は削除します。");
    return;
  }

  await prisma.$transaction(
    async (tx) => {
      await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { title: NEW_TITLE, description: NEW_DESC } });
      await setDaySpotOrder(
        DAY1_ID,
        [
          ...day.spots.slice(0, 3).map((s) => ({ id: s.id, data: {} })),
          {
            create: {
              name: "太宰府天満宮参道",
              placeMasterId: SANDO_PM,
              lat: "33.519539",
              lng: "130.533487",
              visitTime: new Date(Date.UTC(1970, 0, 1, 13, 19)),
              stayDurationMin: 60,
              memo: SANDO_MEMO,
              transitLegs: { create: [{ orderNo: 1, transitMode: "walk", transitDurationMin: 9, transitLine: null }] },
            },
          },
          {
            id: sakamotoSpot.id,
            data: {
              visitTime: sakamotoNew,
              memo: sakamotoFullMemoNew,
              transitLegs: { deleteMany: {}, create: [{ orderNo: 1, transitMode: "car", transitDurationMin: 13, transitLine: null }] },
            },
          },
          {
            id: seichoatoSpot.id,
            data: { visitTime: seichoatoNew, memo: seichoatoMemoNew, transitLegs: { deleteMany: {}, create: [{ orderNo: 1, transitMode: "walk", transitDurationMin: 6, transitLine: null }] } },
          },
          {
            id: kaidaninSpot.id,
            data: { visitTime: kaidaninNew, memo: kaidaninMemoNew, transitLegs: { deleteMany: {}, create: [{ orderNo: 1, transitMode: "walk", transitDurationMin: 11, transitLine: null }] } },
          },
          { id: kanzeonjiSpot.id, data: { visitTime: kanzeonjiNew } },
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
