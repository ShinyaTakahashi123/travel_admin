/**
 * 水澤寺(水澤観世音)のmemo直し(内容確認1 2026-11-19発見、法務・内容確認1 両OK)。
 *
 * 7f723012(spotId d4b00668)のみ文を直す。「六角堂の中には、回すとお経を読んだのと
 * 同じ功徳があるという『六地蔵尊』が安置され、本堂には十二支それぞれの守り本尊が
 * 祀られています」は、水澤寺公式の境内のご案内(https://mizusawakannon.or.jp/precincts)
 * に「お経の功徳」の話がなく、「十二支の守り本尊」も本堂とは別の境内案内の項目のため、
 * 「六角堂の中には、回して供養する『六地蔵尊』が安置され、境内には十二支の守り本尊も
 * 祀られています」に直す。
 *
 * 8e7d688e(spotId 5ce09b12)は六地蔵尊の話がもとからないため文の直しはなし。
 *
 * 「坂東三十三観音の第十六番(十六番)札所」は両方そのまま残す(坂東札所霊場会公式
 * https://www.bandou.gr.jp/ のトップに「第16番 五徳山 水澤寺(水澤観音)│群馬県」と
 * あるのを法務・内容確認1・制作で確認済み。出典はdocs/content/spot-memo-sources/
 * 群馬県.mdの情報源一覧に別途追記する。DBのSpotには出典を保存する欄がないため)。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-20261119-mizusawadera-memo.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";

const commit = process.argv.includes("--commit");
const SPOT_ID = "d4b00668-64db-4966-99f9-7eff687122fa";

const BEFORE =
  "水沢うどん街からは歩いておよそ3分です。水澤寺(水澤観音)は、飛鳥時代の創建と伝えられる、坂東三十三観音の第十六番札所です。六角堂の中には、回すとお経を読んだのと同じ功徳があるという「六地蔵尊」が安置され、本堂には十二支それぞれの守り本尊が祀られています。この地に伝わる伊香保姫の伝説にもゆかりがあり、参拝客をもてなすためにふるまわれたうどんが、のちの水沢うどんの起源になったとも伝えられています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。続いては、タクシーでおよそ11分、伊香保の温泉街のハワイ王国公使別邸へ向かいましょう。タクシーは、前もって予約しておくと安心です。";

const AFTER =
  "水沢うどん街からは歩いておよそ3分です。水澤寺(水澤観音)は、飛鳥時代の創建と伝えられる、坂東三十三観音の第十六番札所です。六角堂の中には、回して供養する「六地蔵尊」が安置され、境内には十二支の守り本尊も祀られています。この地に伝わる伊香保姫の伝説にもゆかりがあり、参拝客をもてなすためにふるまわれたうどんが、のちの水沢うどんの起源になったとも伝えられています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。続いては、タクシーでおよそ11分、伊香保の温泉街のハワイ王国公使別邸へ向かいましょう。タクシーは、前もって予約しておくと安心です。";

async function main() {
  const spot = await prisma.spot.findUnique({ where: { id: SPOT_ID }, select: { id: true, name: true, memo: true } });
  if (!spot) throw new Error("スポットが見つかりません: " + SPOT_ID);
  console.log(`■ spotId=${spot.id} name=${spot.name}`);
  if (spot.memo !== BEFORE) {
    console.log("現在のmemo:\n" + spot.memo);
    throw new Error("現在のmemoが想定(BEFORE)と一致しません。直す前の文を確かめ直してください。");
  }
  console.log("直す前:\n" + BEFORE);
  console.log("\n直したあと:\n" + AFTER);

  if (!commit) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.spot.update({ where: { id: SPOT_ID }, data: { memo: AFTER } });
  console.log("\n書き込みました。");
}

main().finally(() => prisma.$disconnect());
