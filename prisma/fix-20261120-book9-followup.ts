/**
 * シリーズ9(724f4699)、fix-20261120-book9-review.ts書き込み後に見つかった直し。
 *
 * 1. 本山寺のvisitTimeを08:44に直し忘れていた(09:00のまま残っていた)。宿からの一文(メモ)は
 *    正しく追加されていたが、時刻のフィールドを一緒に直していなかった。itinerary-audit.tsで
 *    「弥谷寺 [ずれ] 期待=10:24 実際=10:08」として見つかった(弥谷寺のvisitTime 10:08は、
 *    本山寺08:44+60分+24分の計算で正しい値だったが、本山寺自身が09:00のままだったためずれた)。
 * 2. 雲辺寺のmemo、内容確認1の指摘(2026-11-20 17:5x)by2点:
 *    ①「全長2,594m」に「約」が抜けていた→「全長約2,594m」。
 *    ②「お参りのあとは、歩いて山頂駅へ戻り、ロープウェイで山麓駅へ下りましょう。」を独立の文に
 *      せず、「この後は」の文として、次の行き先(昼食)への移動までまとめる。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261120-book9-followup.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261120-book9-followup.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const HONZANJI_ID = "42b67470-56f4-4ef4-9c39-b86620d88100";
const UNPENJI_ID = "aca28c72-c786-4dbd-a6db-53fd20765eed";

const UNPENJI_BEFORE =
  "観音寺駅に10:30ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約25分で雲辺寺ロープウェイの山麓駅に着きます。ロープウェイは20分ごとの運行(0分・20分・40分発)で、次の便を待って約7分で山頂駅まで上がり、そこから徒歩約10分で雲辺寺に着きます。運行時刻は変わることがあるので、最新の時刻は公式の案内で確かめましょう。四国霊場の第66番、標高およそ911mと、四国霊場のなかでもっとも高い場所に立つとされる札所です。住所は徳島県三好市ですが、参拝には香川県観音寺市側から出る「雲辺寺ロープウェイ」を使うのが一般的で、山麓駅から山頂駅までは、全長2,594m・高低差657mのロープウェイで結ばれています。延暦8年(789)、16歳の弘法大師がこの地を訪れて開創し、弘仁9年(818)、45歳のときに霊場に定めたと伝わります。天正年間(1573〜92)には、四国統一を目指した長宗我部元親がこの地を訪れ、当時の住職に諫められたという逸話も残ります。境内には、表情豊かな約500体の羅漢像「五百羅漢」が並び、高さ10mの毘沙門天像を安置する展望館からは瀬戸内海を一望できます。あじさいや紅葉の名所としても知られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。お参りのあとは、歩いて山頂駅へ戻り、ロープウェイで山麓駅へ下りましょう。";
const UNPENJI_AFTER =
  "観音寺駅に10:30ごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約25分で雲辺寺ロープウェイの山麓駅に着きます。ロープウェイは20分ごとの運行(0分・20分・40分発)で、次の便を待って約7分で山頂駅まで上がり、そこから徒歩約10分で雲辺寺に着きます。運行時刻は変わることがあるので、最新の時刻は公式の案内で確かめましょう。四国霊場の第66番、標高およそ911mと、四国霊場のなかでもっとも高い場所に立つとされる札所です。住所は徳島県三好市ですが、参拝には香川県観音寺市側から出る「雲辺寺ロープウェイ」を使うのが一般的で、山麓駅から山頂駅までは、全長約2,594m・高低差657mのロープウェイで結ばれています。延暦8年(789)、16歳の弘法大師がこの地を訪れて開創し、弘仁9年(818)、45歳のときに霊場に定めたと伝わります。天正年間(1573〜92)には、四国統一を目指した長宗我部元親がこの地を訪れ、当時の住職に諫められたという逸話も残ります。境内には、表情豊かな約500体の羅漢像「五百羅漢」が並び、高さ10mの毘沙門天像を安置する展望館からは瀬戸内海を一望できます。あじさいや紅葉の名所としても知られています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。この後は、歩いて山頂駅へ戻り、ロープウェイで山麓駅へ下りて、車で昼食へ向かいましょう。";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const honzanji = await prisma.spot.findUniqueOrThrow({ where: { id: HONZANJI_ID }, select: { visitTime: true } });
  const vt = new Date(honzanji.visitTime!);
  console.log(`[今の値] 本山寺 visitTime(UTC時刻)=${vt.getUTCHours()}:${vt.getUTCMinutes()}`);
  if (vt.getUTCHours() !== 9 || vt.getUTCMinutes() !== 0) throw new Error("本山寺のvisitTimeが想定(09:00)と違います。書き込みを止めます");

  const unpenji = await prisma.spot.findUniqueOrThrow({ where: { id: UNPENJI_ID }, select: { memo: true } });
  if (unpenji.memo !== UNPENJI_BEFORE) {
    console.log("\n[ずれ] 雲辺寺 今のmemo:\n", unpenji.memo);
    throw new Error("雲辺寺のmemoが想定と違います。書き込みを止めます");
  }
  console.log("[OK] 直す前の値はすべて想定どおりです");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: HONZANJI_ID }, data: { visitTime: dt(8, 44) } });
    await tx.spot.update({ where: { id: UNPENJI_ID }, data: { memo: UNPENJI_AFTER } });
  });

  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
