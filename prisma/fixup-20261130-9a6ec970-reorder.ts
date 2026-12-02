/**
 * 公開中「9a6ec970 千光寺と尾道本通り商店街、坂の町・尾道を歩く定番プラン」
 * 1日目の「行って戻る」並びの直し(企画運営2026-11-29指示。docs/specs/20261129-backtrack-fix.md)。
 *
 * 今の並び: 5光明寺(A)→6尾道本通り商店街(B)→7尾道商業会議所記念館(C)→8西國寺。AとC
 * (光明寺・商会記念館)は近く(257m)、間に遠い商店街(B、片道約870m)をはさんで行って戻る
 * 形になっていた。新しい並び: 5→7(C)→6(B)→8(AとCを隣にし、Bを8の直前に回す。
 * 行き先・滞在は変えない)。
 *
 * 区間はすべてmeasure-routeで測り直した(手段は距離と決まり(歩き25分まで)で決めた):
 *   5→7(光明寺→商会記念館・新規): 歩257m/3.4分→ceil4分
 *   7→6(商会記念館→商店街・新規): 歩872m/11.6分→ceil12分
 *   6→8(商店街→西國寺・新規): 歩1322m/17.7分→ceil18分(25分以内のため歩き)
 * どの区間もSpotTransitLegの行は、もとの到着スポットにつけたまま(spotIdの付け替えは
 * 不要。orderNoだけ6↔7を入れ替える。8→9は変わらない)。
 *
 * 時刻: 4持光寺11:53(変更なし)→5光明寺12:27(変更なし)→7商会記念館12:56→6商店街13:33→
 *   8西國寺14:36→9浄土寺15:36、滞在65分→16:41発。最後の出発は15:00〜17:00の枠内。
 * 滞在はすべて今の長さのまま。昼食(6商店街)の時刻の枠はもう無いため、並びの自然な
 * 結果として受け入れた。説明文(description)はこの並びを具体的に述べていないため
 * 変更していない。5(光明寺)の結び、6(商店街)・7(商会記念館)・8(西國寺)の書き出しと
 * 結びのつながりを新しい並びに合わせて直した(新しい事実は加えていない)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "9a6ec970-81e7-4b20-b2f4-352ac108befe";

const SPOT5_ID = "642cfc06-016f-40a4-b2ff-298d4e999ccf"; // 光明寺(orderNo・時刻は変わらない。memoの結びだけ直す)
const SPOT6_ID = "8e13fdb7-5dd3-4d2b-aaa5-439003f7e9c4"; // 尾道本通り商店街
const SPOT7_ID = "1885835f-9463-48f5-8a69-f88755d53869"; // 尾道商業会議所記念館
const SPOT8_ID = "7860041a-e7f5-4231-8362-d05959d978af"; // 西國寺
const SPOT9_ID = "cd5a76b5-98ba-4b2b-bbf8-85948dc60222"; // 浄土寺(orderNo変更なし。visitTimeのみ直す)

const LEG6_ID = "fecb2709-8e3c-4bbf-810d-4263c8992e69"; // もと5→6(A→B)
const LEG7_ID = "c1265455-33af-42fb-b180-0cf39faed6c4"; // もと6→7(B→C)
const LEG8_ID = "9db90abc-cd78-450e-a670-98743542e37c"; // もと7→8(C→8)

function timeUtc(h: number, m: number): Date {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const OLD_MEMO: Record<string, string> = {
  [SPOT5_ID]:
    "持光寺からは歩いておよそ4分です。光明寺は、木造千手観音立像(浪分観音)が国の重要文化財に指定されている古刹です。境内には、江戸時代から続く大相撲で第12代横綱をつとめた陣幕久五郎夫妻の墓や顕彰碑もあり、力士ゆかりの寺としても知られています。樹齢およそ400年と伝えられる尾道市天然記念物「蟠龍の松」や、樹齢およそ500年のシンパクなど、長い年月を経た木々も見どころです。静かに、敬意をもってお参りください。続いては、歩いておよそ9分の尾道本通り商店街へ向かいましょう。",
  [SPOT6_ID]:
    "光明寺からは歩いておよそ9分です。到着したら、このあたりで昼食をとりましょう。尾道本通り商店街は、江戸時代から港町として栄えた尾道の歴史とともに発展してきた商店街で、芙美子通り、土堂中通り、本町センター街、絵のまち通り、尾道通りの5つの通りからなり、全長はおよそ1.2kmにおよびます。近年は「猫の町」としても知られる尾道らしく、商店街のあちこちに猫をモチーフにした雑貨や土産物を扱う店も見られます。レトロな雰囲気漂うカフェや雑貨店をのぞきながら、坂の町・尾道ならではの散策を味わってみましょう。続いては、歩いておよそ9分の尾道商業会議所記念館へ向かいましょう。",
  [SPOT7_ID]:
    "尾道本通り商店街からは歩いておよそ9分です。尾道商業会議所記念館は、大正時代に建てられた、現存する商業会議所建築としては日本最古の鉄筋コンクリート造と伝えられる建物です。2階から3階にかけて吹き抜けとなった議場は、階段状の座席が今も残り、直線的なデザインが際立つ、大正モダニズムを代表する建築です。館内では、尾道の商業の歴史にまつわる資料を見ることができます。レトロな建物が点在する尾道らしい、大正時代の面影を感じてみましょう。続いては、歩いておよそ14分の西國寺へ向かいましょう。",
  [SPOT8_ID]:
    "尾道商業会議所記念館からは歩いておよそ14分です。西國寺は、天平年間(729〜749)、行基菩薩の開基と伝えられる、真言宗醍醐派の大本山です。参道の仁王門は広島県の重要文化財に指定されており、門の両脇には、健脚を願って奉納されたという、2mを超える大きな草鞋が掛けられています。石段を上った先の金堂は国の重要文化財に指定されており、足利6代将軍・義教が寄進したと伝えられる三重塔とあわせて、室町時代の趣を今に伝えています。108段の石段を上り下りしながら、尾道でも大きな寺として知られる風格を味わってみましょう。静かに、敬意をもってお参りください。続いては、歩いておよそ10分の浄土寺へ向かいましょう。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT5_ID]:
    "持光寺からは歩いておよそ4分です。光明寺は、木造千手観音立像(浪分観音)が国の重要文化財に指定されている古刹です。境内には、江戸時代から続く大相撲で第12代横綱をつとめた陣幕久五郎夫妻の墓や顕彰碑もあり、力士ゆかりの寺としても知られています。樹齢およそ400年と伝えられる尾道市天然記念物「蟠龍の松」や、樹齢およそ500年のシンパクなど、長い年月を経た木々も見どころです。静かに、敬意をもってお参りください。続いては、歩いておよそ4分の尾道商業会議所記念館へ向かいましょう。",
  [SPOT6_ID]:
    "尾道商業会議所記念館からは歩いておよそ12分です。到着したら、このあたりで昼食をとりましょう。尾道本通り商店街は、江戸時代から港町として栄えた尾道の歴史とともに発展してきた商店街で、芙美子通り、土堂中通り、本町センター街、絵のまち通り、尾道通りの5つの通りからなり、全長はおよそ1.2kmにおよびます。近年は「猫の町」としても知られる尾道らしく、商店街のあちこちに猫をモチーフにした雑貨や土産物を扱う店も見られます。レトロな雰囲気漂うカフェや雑貨店をのぞきながら、坂の町・尾道ならではの散策を味わってみましょう。続いては、歩いておよそ18分の西國寺へ向かいましょう。",
  [SPOT7_ID]:
    "光明寺からは歩いておよそ4分です。尾道商業会議所記念館は、大正時代に建てられた、現存する商業会議所建築としては日本最古の鉄筋コンクリート造と伝えられる建物です。2階から3階にかけて吹き抜けとなった議場は、階段状の座席が今も残り、直線的なデザインが際立つ、大正モダニズムを代表する建築です。館内では、尾道の商業の歴史にまつわる資料を見ることができます。レトロな建物が点在する尾道らしい、大正時代の面影を感じてみましょう。続いては、歩いておよそ12分の尾道本通り商店街へ向かいましょう。",
  [SPOT8_ID]:
    "尾道本通り商店街からは歩いておよそ18分です。西國寺は、天平年間(729〜749)、行基菩薩の開基と伝えられる、真言宗醍醐派の大本山です。参道の仁王門は広島県の重要文化財に指定されており、門の両脇には、健脚を願って奉納されたという、2mを超える大きな草鞋が掛けられています。石段を上った先の金堂は国の重要文化財に指定されており、足利6代将軍・義教が寄進したと伝えられる三重塔とあわせて、室町時代の趣を今に伝えています。108段の石段を上り下りしながら、尾道でも大きな寺として知られる風格を味わってみましょう。静かに、敬意をもってお参りください。続いては、歩いておよそ10分の浄土寺へ向かいましょう。",
};

const PLAN: { spotId: string; orderNo: number; visitTime: Date; stay: number; oldOrderNo: number; oldVisitTime: [number, number]; legId: string | null; legMin: number | null }[] = [
  { spotId: SPOT7_ID, orderNo: 6, visitTime: timeUtc(12, 56), stay: 25, oldOrderNo: 7, oldVisitTime: [13, 55], legId: LEG7_ID, legMin: 4 },
  { spotId: SPOT6_ID, orderNo: 7, visitTime: timeUtc(13, 33), stay: 45, oldOrderNo: 6, oldVisitTime: [13, 1], legId: LEG6_ID, legMin: 12 },
  { spotId: SPOT8_ID, orderNo: 8, visitTime: timeUtc(14, 36), stay: 50, oldOrderNo: 8, oldVisitTime: [14, 34], legId: LEG8_ID, legMin: 18 },
  { spotId: SPOT9_ID, orderNo: 9, visitTime: timeUtc(15, 36), stay: 65, oldOrderNo: 9, oldVisitTime: [15, 34], legId: null, legMin: null },
];

async function main() {
  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT5_ID, ...PLAN.map((p) => p.spotId)] } } });
  if (spots.length !== 5) throw new Error(`想定と違います(スポット数): ${spots.length}`);
  const byId = new Map(spots.map((s) => [s.id, s]));

  const spot5 = byId.get(SPOT5_ID)!;
  if (spot5.memo !== OLD_MEMO[SPOT5_ID]) throw new Error("想定と違います(memo, 光明寺)");

  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    if (!s) throw new Error(`想定と違います(見つからず): ${p.spotId}`);
    if (s.orderNo !== p.oldOrderNo) throw new Error(`想定と違います(orderNo, ${s.name}): ${s.orderNo}`);
    if (s.stayDurationMin !== p.stay) throw new Error(`想定と違います(stay, ${s.name}): ${s.stayDurationMin}`);
    const [oh, om] = p.oldVisitTime;
    if (s.visitTime?.getUTCHours() !== oh || s.visitTime?.getUTCMinutes() !== om) throw new Error(`想定と違います(visitTime, ${s.name})`);
    if (p.spotId in OLD_MEMO && s.memo !== OLD_MEMO[p.spotId]) throw new Error(`想定と違います(memo, ${s.name})`);
  }

  console.log("[確認]");
  console.log(`  5. ${spot5.name}: orderNo変更なし、memoの結びのみ直す`);
  for (const p of PLAN) {
    const s = byId.get(p.spotId)!;
    console.log(
      `  ${p.orderNo}. ${s.name}: orderNo ${s.orderNo}→${p.orderNo}, 到着 ${p.oldVisitTime[0]}:${String(p.oldVisitTime[1]).padStart(2, "0")}→${p.visitTime.getUTCHours()}:${String(p.visitTime.getUTCMinutes()).padStart(2, "0")}, 滞在${p.stay}分(変更なし)`,
    );
    console.log(p.legId ? `     区間: walk ${p.legMin}分` : `     区間: 変更なし`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: SPOT5_ID }, data: { memo: NEW_MEMO[SPOT5_ID] } });

    for (const p of PLAN) {
      await tx.spot.update({ where: { id: p.spotId }, data: { orderNo: p.orderNo + 100 } });
    }
    for (const p of PLAN) {
      await tx.spot.update({
        where: { id: p.spotId },
        data: {
          orderNo: p.orderNo,
          visitTime: p.visitTime,
          ...(p.spotId in NEW_MEMO ? { memo: NEW_MEMO[p.spotId] } : {}),
        },
      });
      if (p.legId) {
        await tx.spotTransitLeg.update({ where: { id: p.legId }, data: { transitDurationMin: p.legMin! } });
      }
    }

    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: "千光寺と尾道本通り商店街、坂の町・尾道を歩く定番プラン",
          note: "企画運営指示(2026-11-29、行って戻る並びの直し)により、1日目5(光明寺)-6(商店街)-7(商会記念館)の並びを5-7-6に変更した(光明寺と商会記念館が近い(257m)のに、間に遠い商店街(片道約870m)をはさんで行って戻る並びだったため)。5→7(新規)は歩4分、7→6(新規)は歩12分、6→8(新規)は歩18分(25分以内のため歩き)。時刻は4持光寺11:53(変更なし)→5光明寺12:27(変更なし)→7商会記念館12:56→6商店街13:33→8西國寺14:36→9浄土寺15:36、滞在65分→16:41発。最後の出発は15:00〜17:00の枠内。滞在はすべて変更なし。説明文はこの並びを具体的に述べていないため変更なし。5(光明寺)の結び、6・7・8の書き出しと結びのつながりを新しい並びに合わせて直した(新しい事実は加えていない)。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
