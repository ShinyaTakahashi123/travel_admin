/**
 * 公開中「9254ab1d 竹原町並み保存地区と西方寺・普明閣、安芸の小京都をめぐる日帰りプラン」
 * 1日目「竹原町並み保存地区（昼食）」のメモに、出典のある店を入れる
 * (企画運営2026-12-02指示。docs/specs/20261202-followup-fix.md。もとの指摘は法務2026-12-01、
 * docs/content/20261128-detour-followup.md)。
 *
 * 【出典】竹原市観光協会の公式サイト(takeharakankou.jp)で、保存地区の中にあると書かれている
 * 食事処を2件確認した(休みの日が重ならない)。本文には店の種類だけを書き、店名・料理名・
 * 値段は書かない(itinerary-rules.md 398〜400行)。
 *   1. 台湾料理の店: https://www.takeharakankou.jp/takeharatenkei/22730/
 *      「「たけはら町並み保存地区」の北側に佇む、台湾カフェ「café根古屋（ねこや）」」
 *      定休日: 月・火。営業時間10:00〜17:00
 *   2. お好み焼きの店: https://www.takeharakankou.jp/spot/7648/
 *      「町並み保存地区にある「お好み焼 ほり川」」、保存地区まで60m
 *      定休日: 水（祝日は営業）。営業時間11:00〜14:00、17:00〜19:30
 * 到着11:04・滞在55分はどちらの店の営業時間にも収まる。並び・時刻・区間・滞在・点・
 * ほかのスポットのメモ・説明文は変更しない。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "9254ab1d-e6e5-47c9-8ab3-c3d5331c59fc";
const SPOT_ID = "2303c0d1-9f72-4661-aa58-f964e660e612"; // 竹原町並み保存地区（昼食）

const OLD_MEMO = "竹原町並み保存地区には、食事ができるお店が集まっています。ここで昼食をとりましょう。";

const NEW_MEMO =
  "竹原町並み保存地区の中には、台湾料理の店やお好み焼きの店などがあります。ここで昼食をとりましょう。店ごとに休みの日や営業の時間がちがうので、出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。";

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
          note: "企画運営指示(2026-12-02、別件の直し)により、1日目「竹原町並み保存地区（昼食）」のメモに出典のある店を入れた。竹原市観光協会の公式サイトで保存地区の中にあると確認した台湾料理の店(https://www.takeharakankou.jp/takeharatenkei/22730/、定休日月・火)とお好み焼きの店(https://www.takeharakankou.jp/spot/7648/、保存地区まで60m、定休日水)の2件(休みの日は重ならない)。本文には店の種類のみ記載し、店名・料理名・値段は書いていない。到着11:04・滞在55分はどちらの営業時間にも収まる。並び・時刻・区間・滞在・点・ほかのメモ・説明文は変更なし。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
