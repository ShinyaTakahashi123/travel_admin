/**
 * 公開中「3ebf1220 日向見薬師堂と奥四万湖、四万温泉から中之条町をめぐる1泊2日」
 * のmemoから曜日の表記を外す(企画運営2026-12-02指示。docs/specs/20261202-followup-fix.md。
 * 20本・28か所の曜日表記の一覧のうち本件分)。
 *
 * 決まり: 開館・閉館の時刻、営業時間、曜日、電話番号を書かない。同じ文にある開館の時刻も
 * 一緒に外す。並び・時刻・区間・滞在・ほかのメモ・説明文は変更しない。
 *
 * 2か所: 2日目7(水澤観世音、平日/土日祝の拝観時間)、2日目8(渋川市美術館、企画展示室の
 * 火曜休み)。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "3ebf1220-f175-435c-a823-bb58775d8364";

const SPOT_SUIZAWA_ID = "93b86915-15ab-4710-976d-fd0f7eff4c00"; // 水澤観世音
const SPOT_BIJUTSUKAN_ID = "6c73d9c5-b448-4b86-bd9f-4630905f33ea"; // 渋川市美術館・桑原巨守彫刻美術館

const OLD_MEMO: Record<string, string> = {
  [SPOT_SUIZAWA_ID]:
    "ミュゼから、歩いておよそ6分、車のところまで戻り、車でおよそ35分、水澤観世音へ向かいましょう(あわせて約41分)。五徳山水澤寺の通称で、およそ1300年前の開基と伝わる古寺です。境内の六角堂には、回して供養する六地蔵尊が祀られています。拝観時間は平日9:00〜16:00、土日祝8:00〜17:00です。時間は変わることがあるので、出かける前に公式の案内で確かめましょう。静かに、敬意をもってお参りしましょう。この後は、車でおよそ20分、渋川市美術館・桑原巨守彫刻美術館へ向かいましょう。",
  [SPOT_BIJUTSUKAN_ID]:
    "水澤観世音から、車でおよそ20分、渋川市美術館・桑原巨守彫刻美術館へ向かいましょう。令和6年(2024)に渋川市役所第二庁舎の1階に移転し、リニューアルした美術館です。半屋外の常設展示室では、沼田市出身の彫刻家・桑原巨守の作品を、四季を通しての光の移ろいの中で鑑賞できます。企画展示室では、幅広いジャンルの展示が行われています(企画展示室は火曜日が休み)。見学を終えたら、車でおよそ7分の駅のまわりのレンタカー店へ戻り、レンタカーを返しましょう。そこから渋川駅までは徒歩およそ9分です。",
};

const NEW_MEMO: Record<string, string> = {
  [SPOT_SUIZAWA_ID]:
    "ミュゼから、歩いておよそ6分、車のところまで戻り、車でおよそ35分、水澤観世音へ向かいましょう(あわせて約41分)。五徳山水澤寺の通称で、およそ1300年前の開基と伝わる古寺です。境内の六角堂には、回して供養する六地蔵尊が祀られています。拝観できる時間は、出かける前に公式の案内で確かめましょう。静かに、敬意をもってお参りしましょう。この後は、車でおよそ20分、渋川市美術館・桑原巨守彫刻美術館へ向かいましょう。",
  [SPOT_BIJUTSUKAN_ID]:
    "水澤観世音から、車でおよそ20分、渋川市美術館・桑原巨守彫刻美術館へ向かいましょう。令和6年(2024)に渋川市役所第二庁舎の1階に移転し、リニューアルした美術館です。半屋外の常設展示室では、沼田市出身の彫刻家・桑原巨守の作品を、四季を通しての光の移ろいの中で鑑賞できます。企画展示室では、幅広いジャンルの展示が行われています。企画展示室が開いている日は、公式の案内で確かめましょう。見学を終えたら、車でおよそ7分の駅のまわりのレンタカー店へ戻り、レンタカーを返しましょう。そこから渋川駅までは徒歩およそ9分です。",
};

async function main() {
  const it = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { id: true, title: true, status: true } });
  if (!it) throw new Error("しおりが見つかりません");
  if (it.status !== "published") throw new Error(`想定外の状態です: ${it.status}`);

  const spots = await prisma.spot.findMany({ where: { id: { in: [SPOT_SUIZAWA_ID, SPOT_BIJUTSUKAN_ID] } }, select: { id: true, name: true, memo: true } });
  for (const s of spots) {
    if (s.memo !== OLD_MEMO[s.id]) throw new Error(`想定と違います(memo, ${s.name})`);
  }

  console.log("[確認]");
  for (const s of spots) {
    console.log(`  ${s.name}`);
    console.log(`  旧: ${OLD_MEMO[s.id]}`);
    console.log(`  新: ${NEW_MEMO[s.id]}`);
  }

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    for (const id of [SPOT_SUIZAWA_ID, SPOT_BIJUTSUKAN_ID]) {
      await tx.spot.update({ where: { id }, data: { memo: NEW_MEMO[id] } });
    }
    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: it.title,
          note: "企画運営指示(2026-12-02、別件の直し)により、曜日・平日土日祝の表記と同じ文にあった開館・拝観の時刻をmemoから外し、「公式の案内で確かめましょう」の形にした。並び・時刻・区間・滞在・ほかのメモ・説明文は変更なし。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
