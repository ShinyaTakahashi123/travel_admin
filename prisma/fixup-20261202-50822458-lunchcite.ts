/**
 * 公開中「50822458 宇和島市営闘牛場、勇壮な「牛の突きあい」の伝統文化に触れるプラン」
 * 1日目「宇和島駅前（昼食）」のメモに、出典のある店を入れる
 * (企画運営2026-12-02指示。docs/specs/20261202-followup-fix.md。もとの指摘は法務2026-11-29、
 * docs/content/20261128-detour-followup.md)。並び自体は2026-11-29に直し済み(docs/content/
 * 20261129-backtrack-fix-制作.md)で、本件は昼食の文だけを直す。
 *
 * 【出典】宇和島市観光物産協会の公式サイト(uwajima.org)で確認。
 *   - 郷土料理店2件(海鮮割烹 一心・うわじまの料理や 有明、https://www.uwajima.org/
 *     restaurant/kyodoryori.html)は、どちらも営業時間「11:30〜14:00」で、この昼食スポットの
 *     到着10:48・滞在50分(11:38発)には間に合わない(11:30開店では8分しかない)ため、出典として
 *     使わなかった。
 *   - 採用: お食事処 むらさめ(食事処、本町追手2-8-12、営業時間「9:00〜13:30」、定休水曜。
 *     https://www.uwajima.org/restaurant/restaurant.html 内)。10:48〜11:38はすべて営業時間
 *     内。公式ページに駅からの徒歩分数の記載はないため、距離は言い切らず「駅から歩いて行ける」
 *     とした(OSM(Nominatim)で本町追手二丁目の中心(33.2195,132.5696)が駅前の点(33.225812,
 *     132.567512)からおよそ700mと確認。本文には店名・料理名は書いていない)。
 *   【2026-12-02 法務・内容確認1指摘で修正】最初は「郷土の味を出す食事処」としたが、むらさめの
 *   公式ページの紹介はいなり寿司の説明と「地元では懐かしい味わいと人気」で、店の宣伝の言い回し
 *   (itinerary-rules.md 398行で禁止)であり、「郷土の味」は出典で確かめられる事実ではない。
 *   ページから事実として言えるのは「食事処」までのため、「食事処があります」に直した。
 * 並び・時刻・区間・滞在・ほかのスポットのメモ・説明文は変更しない。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "50822458-9f50-4ab3-809d-f846108c75f8";
const SPOT_ID = "b13eea4e-68a5-4de3-8756-cc9bc89013e5"; // 宇和島駅前（昼食）

const OLD_MEMO = "和霊神社から車で約8分、駅のまわりで昼食にしましょう。";

const NEW_MEMO =
  "和霊神社から車で約8分、宇和島駅前で昼食にしましょう。駅から歩いて行ける本町追手には、食事処があります。店ごとに休みの日や昼の時間がちがうので、出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。";

async function main() {
  const it = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { id: true, title: true, status: true } });
  if (!it) throw new Error("しおりが見つかりません");
  if (it.status !== "published") throw new Error(`想定外の状態です: ${it.status}`);

  const spot = await prisma.spot.findUnique({ where: { id: SPOT_ID }, select: { id: true, name: true, memo: true, visitTime: true, stayDurationMin: true } });
  if (!spot || spot.memo !== OLD_MEMO) throw new Error("想定と違います(memo)");

  console.log("[確認]");
  console.log(`  ${spot.name} 到着${spot.visitTime?.getUTCHours()}:${String(spot.visitTime?.getUTCMinutes()).padStart(2, "0")} 滞在${spot.stayDurationMin}分`);
  console.log(`  旧: ${OLD_MEMO}`);
  console.log(`  新: ${NEW_MEMO}`);

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: SPOT_ID }, data: { memo: NEW_MEMO } });
    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: it.title,
          note: "企画運営指示(2026-12-02、別件の直し)により、1日目「宇和島駅前（昼食）」のメモに出典のある店を入れた。宇和島市観光物産協会の公式サイト(uwajima.org)で確認した食事処(本町追手、営業9:00〜13:30、定休水曜。URL: uwajima.org/restaurant/restaurant.html)を出典にした。郷土料理店2件(11:30開店)は到着10:48・滞在50分(11:38発)に間に合わないため使わなかった。当初「郷土の味を出す食事処」としたが、公式ページの紹介は宣伝の言い回しで「郷土の味」は事実でないと法務・内容確認1に指摘され、「食事処があります」に直した。本文には店名・料理名は書いていない。並び・時刻・区間・滞在・ほかのメモ・説明文は変更なし。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
