/**
 * 公開中「d66711cc しまなみ海道サイクリング、来島海峡から大三島を渡る1泊2日」
 * のmemoから曜日の表記を外す(企画運営2026-12-02指示。docs/specs/20261202-followup-fix.md。
 * 20本・28か所の曜日表記の一覧のうち本件分)。
 *
 * 決まり: 開館・閉館の時刻、営業時間、曜日、電話番号を書かない。同じ文にある開館の時刻も
 * 一緒に外す。並び・時刻・区間・滞在・ほかのメモ・説明文は変更しない。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "d66711cc-25fd-406e-b98d-3155df878f5c";
const SPOT_ID = "55b56c8e-53e8-4287-8fbe-715ad0478cec"; // 上浦歴史民俗資料館（村上三島記念館）

const OLD_MEMO =
  "道の駅から歩いて約6分。上浦の歴史や民俗の資料を紹介する資料館で、村上三島の作品も展示している記念館です。月曜日（祝日の場合は翌日）と年末年始は休館なので、公式の案内で確かめましょう。この後は、歩いて約9分、多々羅大橋のたもとへ向かいましょう。";

const NEW_MEMO =
  "道の駅から歩いて約6分。上浦の歴史や民俗の資料を紹介する資料館で、村上三島の作品も展示している記念館です。休館日は、公式の案内で確かめましょう。この後は、歩いて約9分、多々羅大橋のたもとへ向かいましょう。";

async function main() {
  const it = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { id: true, title: true, status: true } });
  if (!it) throw new Error("しおりが見つかりません");
  if (it.status !== "published") throw new Error(`想定外の状態です: ${it.status}`);

  const spot = await prisma.spot.findUnique({ where: { id: SPOT_ID }, select: { id: true, name: true, memo: true } });
  if (!spot || spot.memo !== OLD_MEMO) throw new Error("想定と違います(memo)");

  console.log("[確認]");
  console.log(`  ${spot.name}`);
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
          note: "企画運営指示(2026-12-02、別件の直し)により、曜日の表記(月曜日)をmemoから外し、「休館日は、公式の案内で確かめましょう」に直した。並び・時刻・区間・滞在・ほかのメモ・説明文は変更なし。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
