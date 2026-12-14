/**
 * 光明禅寺の拝観休止による差し替え(docs/specs 企画運営2026-12-14伝達、太宰府市の文化財ページ
 * https://www.city.dazaifu.lg.jp/site/bunkazai/40241.html 2025-03-26更新「なお、現在、光明寺の拝観は
 * 受け付けていません」を根拠)。対象: 0c357818「梅ヶ枝餅片手に、学問の神様・太宰府天満宮を巡るプラン」
 * (日帰り)1日目。光明禅寺は1日目の1か所目(旅の始まり)だったため、新しい1か所目の大宰府展示館に
 * 「1日目は、〜からです。」の書き出しを移した。
 *
 * 大宰府政庁跡のすぐそばにある大宰府展示館に差し替えた。
 *
 * 2026-12-14 内容確認1の指摘を反映(修正1回目): もとの案(展示館→観世音寺→戒壇院→政庁跡→参道)は、
 * 展示館(政庁跡のすぐ隣)から観世音寺・戒壇院へ行ったあと、また政庁跡の隣まで戻る行ったり来たりに
 * なっていた。並びを展示館→政庁跡→戒壇院→観世音寺→(バス)→参道…に組み直し、展示館と政庁跡を
 * 連続させた。9f58d4de の2日目も政庁跡→展示館の順で隣接させている。
 *
 * 法務2の指摘(修正1回目): 展示館のメモ「政庁跡から出土した品々」「政庁の建物を復元した模型」が
 * 出典(古都大宰府保存協会 https://www.kotodazaifu.net/pavilion )と合わない。同ページの実際の内容
 * 「大宰府史跡の発掘調査によって検出された遺構(溝)の一部を保存公開し、出土遺物や模型などで大宰府の
 * 歴史と文化をご紹介」「政庁を中心として広がっていた古代大宰府の街並みをイメージしたジオラマ」に
 * 合わせて書き直した。「西の都」は同ページの日本遺産「西の都」の記載があるためそのまま。
 *
 * 企画運営の指示(2026-12-14): 書き直す観世音寺のメモは、祈りの一文を今の決まりの形
 * 「今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。」にそろえる(触るメモだけ)。
 *
 * 区間はrouted-foot(2026-12-14)で測り直した(ceil(秒/60)):
 *   大宰府展示館→大宰府政庁跡: 213.8m・170.9秒→ceil3分
 *   大宰府政庁跡→戒壇院: 788.7m・630.9秒→ceil11分(もとの戒壇院→政庁跡11分と同じ値)
 *   戒壇院→観世音寺: 139.0m・128.2秒→ceil3分
 *
 * 2026-12-14 内容確認1の指摘を反映(修正2回目、routed-foot/routed-carで測り直し):
 *   - 観世音寺→参道は、バスの比率からの見積り(12分、時刻表で確かめた値ではない)ではなく、
 *     405行目の決まりどおり歩き(1335秒→23分、25分以内)にした。結果、参道の到着はもとの
 *     12:14と同じになった(観世音寺終了11:51+23分)。
 *   - 天満宮→博物館(#6以降、この日なので直す区間)は、もとの値6分のままだったが測ると
 *     724秒(13分)だったため直した(408行目「短すぎる区間は必ず直す」)。
 *   結果、天満宮13:10(もとのまま)→博物館14:23(+7分)→竈門神社15:48(+7分)→16:50終了
 *   (日帰りの決まり16:30〜17:00の内)。
 *
 * 説明文: 書き出しを「苔の庭が美しい光明禅寺から」→「大宰府の歴史を伝える大宰府展示館から」に変更。
 * 法務2の指摘(修正2回目): 並びが展示館→政庁跡→戒壇院→観世音寺に変わったのに、説明文の順番が
 * 「観世音寺、戒壇院」のままで逆だったため、「戒壇院、観世音寺」に直した(政庁跡は説明文にもとから
 * 出てこない)。
 *
 * 2026-12-14 内容確認1の指摘を反映(修正3回目):
 *   - 説明文の「縁結びで人気の竈門神社」を、3bf609b2で企画運営が決めた形に合わせて
 *     「縁結びの神様として知られる竈門神社」に直した
 *   - 参道のメモ(今回書き換えるメモ)の本文が、公開しおり3bc5f590の参道メモと139字一致していた
 *     (もとからの重なりだが、今回書き換えて書き込むため、企画運営の指示であわせて書き直した)。
 *     「近所の老婆」も「近くに暮らす年配の女性」に。言い回しを変え、ほかの新しい参道メモ
 *     (9f58d4de・3bf609b2、同じく今回書き込み対象)との重なりも19字以下にした
 *
 * 2026-12-14 企画運営の判断(修正5回目): 説明文の終わりの「太宰府の歴史と参道グルメを1日で楽しむ
 *   プランです」の「参道グルメ」は、3bf609b2で題名から外したのとそろえ、「太宰府の歴史と参道の
 *   町歩きを1日で楽しむプランです」に直した。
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
const NEW_DESC = "大宰府の歴史を伝える大宰府展示館から、戒壇院、観世音寺、名物の梅ヶ枝餅が並ぶ太宰府天満宮参道、縁結びの神様として知られる竈門神社まで。太宰府の歴史と参道の町歩きを1日で楽しむプランです。";

const TENJIKAN_MEMO =
  "1日目は、大宰府の歴史を今に伝える大宰府展示館からです。大宰府史跡の発掘調査で出土した品々をはじめ、かつて「西の都」として栄えた大宰府の歴史と文化を紹介する資料館で、古代の街並みをイメージしたジオラマを通じて、往時の姿を具体的に思い描くことができます。古代大宰府の歴史に触れながら、旅の一日を始めましょう。続いては、歩いておよそ3分、大宰府政庁跡へ向かいましょう。";
const SEICHOATO_MEMO =
  "大宰府展示館から歩いておよそ3分、大宰府政庁跡に着きます。7世紀後半から12世紀後半にかけて、九州全体を統括した地方行政機関・大宰府の中心施設があった場所です。西の都として、大陸との外交や防衛の最前線を担った重要な拠点でもありました。今は礎石が残るのみですが、広々とした史跡公園として整備されており、古代の壮大な役所の規模をしのぶことができます。続いては、歩いておよそ11分、戒壇院へ向かいましょう。";
const KAIDANIN_MEMO =
  "大宰府政庁跡から歩いておよそ11分、戒壇院に着きます。天平勝宝6年(754)に来日した鑑真の進言により、天平宝字5年(761)に観世音寺の一角に設けられた、僧が戒律を受けるための施設です。奈良の東大寺、栃木の下野薬師寺とあわせて「天下三戒壇」の一つに数えられ、九州における仏教の中心地としての役割を担いました。静かに、敬意をもってお参りください。続いては、歩いておよそ3分、観世音寺へ向かいましょう。";
const KANZEONJI_MEMO =
  "戒壇院から歩いておよそ3分、観世音寺に着きます。天智天皇が母・斉明天皇の追善のために発願し、奈良時代に完成したと伝えられる古刹です。日本最古とされる梵鐘は国宝に指定されており、現在は九州国立博物館に寄託されています。かつては九州を代表する大寺院として栄え、今もその礎石などから当時の壮大さをしのぶことができます。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。続いては、歩いておよそ23分、太宰府天満宮参道へ向かいましょう。";
const SANDO_MEMO =
  "観世音寺からは歩いておよそ23分です。表参道には、梅ヶ枝餅を扱う店のほか土産物店や飲食店が立ち並び、多くの参拝客でにぎわいます。参道で売られる梅ヶ枝餅には、都からこの地に移された道真公をいたわり、近隣に暮らす年配の女性が梅の枝の先に餅をつけて届けたという逸話が残っています。昼食はこの参道の店でとりましょう。品定めをしながら、太宰府らしいにぎわいを感じましょう。続いては、歩いておよそ6分、太宰府天満宮へ向かいましょう。";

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
  const kaidaninSpot = day.spots[2];
  const seichoatoSpot = day.spots[3];
  const sandoSpot = day.spots[4];
  const afterSando = day.spots.slice(5); // 天満宮(5)・博物館(6)・竈門神社(7)
  const tenmanguSpot2 = afterSando[0];
  const hakubutsukanSpot2 = afterSando[1];
  const TENMANGU_LEG_OLD = "続いては、歩いておよそ6分、九州国立博物館へ向かいましょう。";
  const TENMANGU_LEG_NEW = "続いては、歩いておよそ13分、九州国立博物館へ向かいましょう。";
  const HAKU_LEG_OLD = "太宰府天満宮から歩いておよそ6分、九州国立博物館に着きます。";
  const HAKU_LEG_NEW = "太宰府天満宮から歩いておよそ13分、九州国立博物館に着きます。";
  const tenmanguMemoOld = tenmanguSpot2.memo ?? "";
  const hakubutsukanMemoOld = hakubutsukanSpot2.memo ?? "";
  if (!tenmanguMemoOld.includes(TENMANGU_LEG_OLD)) throw new Error("天満宮メモの一致確認に失敗(leg6分の一文がありません)");
  if (!hakubutsukanMemoOld.includes(HAKU_LEG_OLD)) throw new Error("博物館メモの一致確認に失敗(leg6分の一文がありません)");
  const tenmanguMemoNew = tenmanguMemoOld.replace(TENMANGU_LEG_OLD, TENMANGU_LEG_NEW);
  const hakubutsukanMemoNew = hakubutsukanMemoOld.replace(HAKU_LEG_OLD, HAKU_LEG_NEW);

  type Plan = { name: string; id?: string; h: number; m: number; stay: number; legMin: number; memo?: string };
  const PLAN: Plan[] = [
    { name: "大宰府展示館(新規)", h: 9, m: 21, stay: 30, legMin: 0, memo: TENJIKAN_MEMO },
    { name: seichoatoSpot.name, id: seichoatoSpot.id, h: 9, m: 54, stay: 35, legMin: 3, memo: SEICHOATO_MEMO },
    { name: kaidaninSpot.name, id: kaidaninSpot.id, h: 10, m: 40, stay: 28, legMin: 11, memo: KAIDANIN_MEMO },
    { name: kanzeonjiSpot.name, id: kanzeonjiSpot.id, h: 11, m: 11, stay: 40, legMin: 3, memo: KANZEONJI_MEMO },
    { name: sandoSpot.name, id: sandoSpot.id, h: 12, m: 14, stay: 50, legMin: 23, memo: SANDO_MEMO },
  ];

  console.log("\n=== 直したあとの並び(#1〜#5) ===");
  let prevEnd = -1;
  for (const p of PLAN) {
    const st = p.h * 60 + p.m;
    console.log(
      `${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")}-${String(Math.floor((st + p.stay) / 60)).padStart(2, "0")}:${String((st + p.stay) % 60).padStart(2, "0")} legMin=${p.legMin}${prevEnd < 0 ? "" : ` (前から${st - prevEnd}分${st - prevEnd !== p.legMin ? " ⚠不一致" : ""})`} ${p.name}`
    );
    prevEnd = st + p.stay;
  }
  // #6以降(天満宮・博物館・竈門神社)。参道の終了(prevEnd)がもとの終了(12:14+50=13:04)と同じかを
  // 検算したうえで、天満宮→博物館のleg(内容確認1の指摘で6→13分に修正、修正2回目)の分を
  // 博物館以降に追加で加える
  const delta = prevEnd - (13 * 60 + 4);
  console.log(`参道終了: ${String(Math.floor(prevEnd / 60)).padStart(2, "0")}:${String(prevEnd % 60).padStart(2, "0")} (もとの参道終了13:04との差=${delta}分。#6以降のvisitTimeに同じだけ加える)`);
  const shiftMin = (d: Date, min: number) => {
    const total = d.getUTCHours() * 60 + d.getUTCMinutes() + min;
    return new Date(Date.UTC(1970, 0, 1, Math.floor(total / 60), total % 60));
  };
  // afterSando[0]=天満宮(delta分のみ), [1]=博物館([delta+7]分、leg6→13), [2]=竈門神社([delta+7]分、leg不変)
  const EXTRA_SHIFT = [0, 7, 7];
  const afterSandoShifted = afterSando.map((s, i) => ({ id: s.id, name: s.name, newTime: shiftMin(s.visitTime!, delta + EXTRA_SHIFT[i]) }));
  console.log("検算(#6以降):");
  for (const s of afterSandoShifted) {
    const orig = afterSando.find((o) => o.id === s.id)!;
    console.log(`  ${s.name}: ${orig.visitTime?.toISOString().slice(11, 16)} → ${s.newTime.toISOString().slice(11, 16)}`);
  }
  const lastShifted = afterSandoShifted[afterSandoShifted.length - 1];
  const lastOrig = afterSando[afterSando.length - 1];
  const lastDepartureMin = lastShifted.newTime.getUTCHours() * 60 + lastShifted.newTime.getUTCMinutes() + lastOrig.stayDurationMin!;
  console.log(`最終出発: ${String(Math.floor(lastDepartureMin / 60)).padStart(2, "0")}:${String(lastDepartureMin % 60).padStart(2, "0")} (日帰りの決まり16:30〜17:00)`);

  console.log("\n=== 直したメモ ===");
  for (const p of PLAN) console.log(`■ ${p.name}\n${p.memo}\n`);
  console.log(`■ ${tenmanguSpot2.name}(leg6→13の一文だけ差し替え)\n${tenmanguMemoNew}\n`);
  console.log(`■ ${hakubutsukanSpot2.name}(leg6→13の一文だけ差し替え)\n${hakubutsukanMemoNew}\n`);
  console.log(`■ description\n${NEW_DESC}\n`);

  for (const w of ["おすすめ", "よいでしょう"]) {
    for (const p of PLAN) if (p.memo!.includes(w)) console.log(`⚠ 「${w}」があります(${p.name})`);
  }
  for (const p of PLAN) {
    const stripped = p.memo!.replace(/お参りください/g, "").replace(/お参りしましょう/g, "");
    if (stripped.includes("ください")) console.log(`⚠ 「ください」があります(${p.name})`);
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
            id: seichoatoSpot.id,
            data: {
              visitTime: new Date(Date.UTC(1970, 0, 1, 9, 54)),
              memo: SEICHOATO_MEMO,
              transitLegs: { deleteMany: {}, create: [{ orderNo: 1, transitMode: "walk", transitDurationMin: 3, transitLine: null }] },
            },
          },
          {
            id: kaidaninSpot.id,
            data: {
              visitTime: new Date(Date.UTC(1970, 0, 1, 10, 40)),
              memo: KAIDANIN_MEMO,
              transitLegs: { deleteMany: {}, create: [{ orderNo: 1, transitMode: "walk", transitDurationMin: 11, transitLine: null }] },
            },
          },
          {
            id: kanzeonjiSpot.id,
            data: {
              visitTime: new Date(Date.UTC(1970, 0, 1, 11, 11)),
              memo: KANZEONJI_MEMO,
              transitLegs: { deleteMany: {}, create: [{ orderNo: 1, transitMode: "walk", transitDurationMin: 3, transitLine: null }] },
            },
          },
          {
            id: sandoSpot.id,
            data: {
              visitTime: new Date(Date.UTC(1970, 0, 1, 12, 14)),
              memo: SANDO_MEMO,
              transitLegs: { deleteMany: {}, create: [{ orderNo: 1, transitMode: "walk", transitDurationMin: 23, transitLine: null }] },
            },
          },
          ...afterSandoShifted.map((s, i) => {
            if (i === 0) return { id: s.id, data: { visitTime: s.newTime, memo: tenmanguMemoNew } };
            if (i === 1) return { id: s.id, data: { visitTime: s.newTime, memo: hakubutsukanMemoNew, transitLegs: { deleteMany: {}, create: [{ orderNo: 1, transitMode: "walk", transitDurationMin: 13, transitLine: null }] } } };
            return { id: s.id, data: { visitTime: s.newTime } };
          }),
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
