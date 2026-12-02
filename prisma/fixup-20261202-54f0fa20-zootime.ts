/**
 * 公開中「54f0fa20 姫路城と書写山圓教寺。国宝の天守と西の比叡山をめぐる1泊2日」
 * 1日目「姫路市立動物園」のメモを直す(企画運営2026-12-02指示。docs/specs/20261202-followup-fix.md。
 * もとの指摘は内容確認1 2026-12-02、docs/content/20261128-detour-followup.md)。
 *
 * 【問題】到着16:09・滞在45分で、memoに「ふれあい広場での小動物との触れ合いまで楽しめます」
 * とあるが、公式(姫路市公式サイト city.himeji.lg.jp/dobutuen/0000007461.html、2025-03-15更新)
 * によると、ふれあいタイムは「午前10時30分から午前11時30分」「午後1時30分から午後2時30分」の
 * 1日2回のみ(開園9:00〜17:00、入園16:30まで)。16:09着ではどちらの回にも当たらない。
 *
 * 【直し方(2026-12-02 法務・内容確認1指摘で修正)】最初に作った「ふれあいの時間は公式の
 * 案内で確かめましょう」は、16:09着でもその場で確かめればふれあえるように読めてしまう
 * (法務・内容確認1指摘)。ふれあいは昼の決まった時間だけで16:09には終わっていることを
 * はっきりさせるため、「ふれあいは昼の決まった時間だけなので、この時間は動物たちの観察を
 * 楽しみましょう。」に直した。「動物にさわったあとは手を洗い」はふれあわない前提と合わない
 * ため外し、「ふれあい広場では係の人の案内に従いましょう。」に直した。並び・時刻・区間・滞在・
 * ほかのスポットのメモ・説明文は変更しない。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "54f0fa20-3251-433c-ad53-d1ff6831d4e9";
const SPOT_ID = "0b57c505-6c4f-4475-a66b-235ff1e1c783"; // 姫路市立動物園

const OLD_MEMO =
  "姫路文学館から歩いておよそ20分、姫路城の三の丸広場に隣接する姫路市立動物園に着きます。昭和26年(1951)に開園した歴史ある動物園で、世界遺産・姫路城の天守を間近に望みながら動物たちを観察できる、全国的にも珍しいロケーションが魅力です。キリンやライオンといった定番の動物から、ふれあい広場での小動物との触れ合いまで楽しめます。動物にさわったあとは手を洗い、係の人の案内に従いましょう。今夜は姫路駅周辺の宿に泊まりましょう。";

const NEW_MEMO =
  "姫路文学館から歩いておよそ20分、姫路城の三の丸広場に隣接する姫路市立動物園に着きます。昭和26年(1951)に開園した歴史ある動物園で、世界遺産・姫路城の天守を間近に望みながら動物たちを観察できる、全国的にも珍しいロケーションが魅力です。キリンやライオンといった定番の動物に加え、モルモットなどと触れ合えるふれあい広場もあります。ふれあいは昼の決まった時間だけなので、この時間は動物たちの観察を楽しみましょう。ふれあい広場では係の人の案内に従いましょう。今夜は姫路駅周辺の宿に泊まりましょう。";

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
          note: "企画運営指示(2026-12-02、別件の直し)により、1日目「姫路市立動物園」のメモを直した。到着16:09・滞在45分では、公式(city.himeji.lg.jp/dobutuen/0000007461.html)のふれあいタイム(午前10:30〜11:30、午後13:30〜14:30の1日2回)のどちらにも当たらない。最初の「ふれあいの時間は公式の案内で確かめましょう」はこの時刻でもふれあえるように読めると法務・内容確認1に指摘され、「ふれあいは昼の決まった時間だけなので、この時間は動物たちの観察を楽しみましょう」に直し、手を洗う一文も「係の人の案内に従いましょう」に直した。並び・時刻・区間・滞在・ほかのメモ・説明文は変更なし。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
