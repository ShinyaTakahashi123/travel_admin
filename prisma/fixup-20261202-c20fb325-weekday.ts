/**
 * 公開中「c20fb325 旭・銚子 刑部岬展望館・大原幽学記念館・犬吠埼灯台」
 * のmemoと説明文から曜日の表記を外す(企画運営2026-12-02指示。docs/specs/20261202-followup-fix.md。
 * 20本・28か所の曜日表記の一覧のうち本件分。企画運営追加指示: 説明文の曜日も対象)。
 *
 * 決まり: 開館・閉館の時刻、営業時間、曜日、電話番号を書かない。並び・時刻・区間・滞在・
 * ほかのメモは変更しない。
 */
import { prisma } from "../src/lib/prisma";
import { ensureSystemCaOrRespawn } from "./lib/ensure-system-ca";

ensureSystemCaOrRespawn();

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "c20fb325-be4f-4a71-b451-85034bff3d76";
const SPOT_ID = "78582dfc-1819-4ec3-8a5b-5b04c8785203"; // 大原幽学記念館

const OLD_DESCRIPTION =
  "旭と銚子を車で巡る1泊2日。干拓の地の社と大原幽学の記念館、桜の公園と展望室を回り、犬吠に泊まります。2日目は犬吠埼灯台から刑部岬、古社と九十九里浜、防災資料館を経て藤の寺へ。月曜は休みの施設が多いので、出かける日に気をつけましょう。";
const NEW_DESCRIPTION =
  "旭と銚子を車で巡る1泊2日。干拓の地の社と大原幽学の記念館、桜の公園と展望室を回り、犬吠に泊まります。2日目は犬吠埼灯台から刑部岬、古社と九十九里浜、防災資料館を経て藤の寺へ。";

const OLD_MEMO =
  "旭駅のあたりから車でおよそ16分で、大原幽学記念館に着きます。この地で農村の暮らし全体の改善を説いた大原幽学を紹介する記念館です。幽学は、協同組合の始まりともいわれる「先祖株組合」をつくり、耕地の整理など、村をよくする取り組みを進めました。幽学にかかわる407点の資料は国の重要文化財で、記念館で展示替えをしながら公開されています。となりの史跡公園は昭和27年（1952）に国の史跡になった所で、幽学が住んだ家や、茅葺き屋根の旧林家住宅（千葉県の文化財）が残っています。記念館と史跡公園を合わせて回ると、90分から120分ほどが目安です。公園には約3,000本の椿があり、例年2月下旬から4月初旬に花が咲きます。月曜などの休館日は、公式の案内で確かめましょう。この後は、車でおよそ14分で袋公園へ向かいましょう。";
const NEW_MEMO =
  "旭駅のあたりから車でおよそ16分で、大原幽学記念館に着きます。この地で農村の暮らし全体の改善を説いた大原幽学を紹介する記念館です。幽学は、協同組合の始まりともいわれる「先祖株組合」をつくり、耕地の整理など、村をよくする取り組みを進めました。幽学にかかわる407点の資料は国の重要文化財で、記念館で展示替えをしながら公開されています。となりの史跡公園は昭和27年（1952）に国の史跡になった所で、幽学が住んだ家や、茅葺き屋根の旧林家住宅（千葉県の文化財）が残っています。記念館と史跡公園を合わせて回ると、90分から120分ほどが目安です。公園には約3,000本の椿があり、例年2月下旬から4月初旬に花が咲きます。休館日は、公式の案内で確かめましょう。この後は、車でおよそ14分で袋公園へ向かいましょう。";

async function main() {
  const it = await prisma.itinerary.findUnique({ where: { id: ITINERARY_ID }, select: { id: true, title: true, status: true, description: true } });
  if (!it) throw new Error("しおりが見つかりません");
  if (it.status !== "published") throw new Error(`想定外の状態です: ${it.status}`);
  if (it.description !== OLD_DESCRIPTION) throw new Error("想定と違います(description)");

  const spot = await prisma.spot.findUnique({ where: { id: SPOT_ID }, select: { id: true, name: true, memo: true } });
  if (!spot || spot.memo !== OLD_MEMO) throw new Error("想定と違います(memo)");

  console.log("[確認]");
  console.log(`  説明文`);
  console.log(`  旧: ${OLD_DESCRIPTION}`);
  console.log(`  新: ${NEW_DESCRIPTION}`);
  console.log(`  ${spot.name}`);
  console.log(`  旧: ${OLD_MEMO}`);
  console.log(`  新: ${NEW_MEMO}`);

  if (!COMMIT) return console.log("\n確認モードです。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESCRIPTION } });
    await tx.spot.update({ where: { id: SPOT_ID }, data: { memo: NEW_MEMO } });
    await tx.adminAuditLog.create({
      data: {
        adminId: "9d49b865-1e5c-4e79-b602-c9909feba46a",
        action: "fixup",
        targetType: "itinerary",
        targetId: ITINERARY_ID,
        detail: {
          title: it.title,
          note: "企画運営指示(2026-12-02、別件の直し)により、曜日の表記(月曜)を説明文とmemoから外した。説明文は「月曜は休みの施設が多いので、出かける日に気をつけましょう。」の一文を削除。memoは「月曜などの」を外し「休館日は、公式の案内で確かめましょう」に直した。並び・時刻・区間・滞在・ほかのメモは変更なし。",
        },
      },
    });
  });

  console.log("  COMMITTED");
}
main().finally(() => prisma.$disconnect());
