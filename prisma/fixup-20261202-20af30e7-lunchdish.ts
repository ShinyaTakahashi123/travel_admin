/**
 * 公開中「20af30e7 花巻温泉郷と江刺 新渡戸記念館・花巻温泉バラ園・えさし藤原の郷」
 * 2日目「江刺の町で昼食」のメモから、料理の名前（あんかけうどん）を外す
 * (企画運営2026-12-02指示。docs/specs/20261202-followup-fix.md。もとの指摘は法務2026-11-29、
 * docs/content/20261128-detour-followup.md)。
 *
 * 決まり: 「本文に店・商品の名前は書かない」(itinerary-rules.md 398行)。江刺で昭和の初めごろ
 * から食べられてきた郷土料理という事実は残し、具体的な料理名(あんかけうどん)だけを外した。
 * 並び・時刻・区間・滞在・ほかのスポットのメモ・説明文は変更しない。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "20af30e7-1013-4d6e-90bb-28d40f7b2e9b";
const SPOT_ID = "2177cf1e-15ba-4ccd-84cd-397bdacc36bc"; // 江刺の町で昼食

const OLD_MEMO =
  "えさし藤原の郷から、タクシーでおよそ9分で、江刺の町に着きます。江刺では、昭和の初めごろから冬のごちそうとして、あんかけうどんが食べられてきました。タクシーを降りたところから歩いて約3分と約10分のところに、あんかけうどんを出す店があります。店ごとに休みの日や昼の時間がちがうので、出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。この後は、歩いておよそ13分の江刺の蔵まちへ向かいましょう。";

const NEW_MEMO =
  "えさし藤原の郷から、タクシーでおよそ9分で、江刺の町に着きます。江刺では、昭和の初めごろから、冬に食べられてきた郷土料理があります。タクシーを降りたところから歩いて約3分と約10分のところに、その郷土料理を出す店があります。店ごとに休みの日や昼の時間がちがうので、出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。この後は、歩いておよそ13分の江刺の蔵まちへ向かいましょう。";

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
          note: "企画運営指示(2026-12-02、別件の直し)により、2日目「江刺の町で昼食」のメモから、料理の名前(あんかけうどん)を外した。昭和の初めごろから冬に食べられてきた郷土料理という事実は残し、具体名だけ外した。並び・時刻・区間・滞在・ほかのスポットのメモ・説明文は変更なし。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
