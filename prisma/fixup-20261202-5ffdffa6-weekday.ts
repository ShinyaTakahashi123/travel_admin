/**
 * 公開中「5ffdffa6 東大寺と奈良公園の鹿に会える、大仏さまめぐりプラン」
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
const ITINERARY_ID = "5ffdffa6-b3e8-4424-bb83-55350a5e6331";
const SPOT_ID = "0fe88c0e-ddf6-4ad1-a054-42aeed8fe081"; // 奈良国立博物館

const OLD_MEMO =
  "奈良公園から歩いておよそ9分、奈良国立博物館に着きます。明治28年(1895)に開館した、仏教美術を中心に収蔵する博物館です(月曜休館、開館は9:30から)。奈良や日本各地の寺社に伝わる仏像・絵画・工芸品などを鑑賞できます。なら仏像館では、飛鳥時代から鎌倉時代にかけての仏像が、間近でじっくり見られるよう工夫された空間に展示されています。毎年秋には、正倉院に伝わる宝物を公開する「正倉院展」が開催されることでも知られています。この後は、歩いておよそ11分、東大寺へ向かいましょう。";

const NEW_MEMO =
  "奈良公園から歩いておよそ9分、奈良国立博物館に着きます。明治28年(1895)に開館した、仏教美術を中心に収蔵する博物館です。開館の時間や休館日は、公式の案内で確かめましょう。奈良や日本各地の寺社に伝わる仏像・絵画・工芸品などを鑑賞できます。なら仏像館では、飛鳥時代から鎌倉時代にかけての仏像が、間近でじっくり見られるよう工夫された空間に展示されています。毎年秋には、正倉院に伝わる宝物を公開する「正倉院展」が開催されることでも知られています。この後は、歩いておよそ11分、東大寺へ向かいましょう。";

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
          note: "企画運営指示(2026-12-02、別件の直し)により、曜日の表記(月曜休館)と同じ文にあった開館の時刻をmemoから外し、「開館の時間や休館日は、公式の案内で確かめましょう」に直した。並び・時刻・区間・滞在・ほかのメモ・説明文は変更なし。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
