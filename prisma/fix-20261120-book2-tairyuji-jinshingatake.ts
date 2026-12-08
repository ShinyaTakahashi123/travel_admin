/**
 * 四国八十八か所シリーズ2(b4254f5c)、太龍寺の本文の1文を直す(法務2指摘、2026-11-20)。
 * 「本堂近くの『舎心ヶ嶽』という岩場で」は公式(88shikokuhenro.jp/21tairyuji/)と違う。
 * 公式: 「この深奥の境内から南西約600メートルの『舎心嶽』という岩上で」「境内から徒歩十五分ぐらい」。
 * fix-20261120-ohenro-book2-daytime.ts の書き込み後に見つかった、本文だけの直し(時刻・点は変更なし)。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-book2-tairyuji-jinshingatake.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-book2-tairyuji-jinshingatake.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const TAIRYU_ID = "36c7a23d-1cd9-413c-a4a3-426cdab0f697";

const BEFORE =
  "延暦12年(793)、桓武天皇の勅願により開かれたと伝わる山岳霊場です。弘法大師が19歳のころ、本堂近くの「舎心ヶ嶽」という岩場で、記憶力を高める修行とされる「虚空蔵求聞持法」を100日にわたり行ったと、大師自身の著作にも記されています。壮大な伽藍から「西の高野」とも呼ばれます。麓の鷲の里駅から、全長2,775mのロープウェイに乗り、山頂駅から歩いて約3分で境内へ向かいましょう。運行時間は公式の案内で確かめましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。見学を終えたら、山頂駅まで歩いて約3分、ロープウェイで鷲の里駅まで戻りましょう(約11分)。最終便の時刻は、公式の案内で確かめましょう。鷲の里駅からは、車で徳島駅へ戻り(約52分)、車を返しましょう。";
const AFTER =
  "延暦12年(793)、桓武天皇の勅願により開かれたと伝わる山岳霊場です。弘法大師が19歳のころ、境内から南西に600mほど離れた「舎心ヶ嶽」という岩場で、記憶力を高める修行とされる「虚空蔵求聞持法」を100日にわたり行ったと、大師自身の著作にも記されています。壮大な伽藍から「西の高野」とも呼ばれます。麓の鷲の里駅から、全長2,775mのロープウェイに乗り、山頂駅から歩いて約3分で境内へ向かいましょう。運行時間は公式の案内で確かめましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。見学を終えたら、山頂駅まで歩いて約3分、ロープウェイで鷲の里駅まで戻りましょう(約11分)。最終便の時刻は、公式の案内で確かめましょう。鷲の里駅からは、車で徳島駅へ戻り(約52分)、車を返しましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const s = await prisma.spot.findUniqueOrThrow({ where: { id: TAIRYU_ID }, select: { memo: true } });
  if (s.memo !== BEFORE) {
    console.log("\n[ずれ] 今のmemo:\n", s.memo);
    throw new Error("太龍寺のmemoが想定と違います。書き込みを止めます");
  }
  console.log("[OK] 直す前のmemoは想定どおりです");
  console.log("\n[直した後]\n", AFTER);

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.spot.update({ where: { id: TAIRYU_ID }, data: { memo: AFTER } });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
