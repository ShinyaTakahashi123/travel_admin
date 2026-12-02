/**
 * 別件の直し(docs/specs/20261202-followup-fix.md、しおりえ(制作補助)担当)。
 * 対象: 7f972333「依水園と般若寺」1日目、若草山のメモ。
 *
 * 若草山のメモに「3月の第3土曜日から12月の第2日曜日まで」という曜日の記載があり、
 * 曜日を書かない決まりに当たっていた。期間の長さの事実は変えず、曜日を外して
 * 「公式で確かめましょう」の形にした。
 *
 * 内容確認2 12/2指摘: 同じしおりの東大寺のメモに「大仏殿の拝観は8時から17時までなので」
 * という開館・閉館の時刻の記載があり、こちらも決まりに当たるため、仕様書8(同じしおりの
 * 別の件はまとめて1回で)によりあわせて直した。「大仏殿の拝観の時間は、公式の案内で
 * 確かめましょう。」の形にした。並び・時刻・区間は変更しない。
 *
 * もう1件(奈良阪へのバスの朝の便を奈良交通の公式で確かめる件): 奈良交通の公式サイト
 * (nara-kotsu.co.jp)はDNSで名前解決できず、道具(web-fetch)で読めなかった。メモの文には
 * もともと具体の時刻を書いていない(「バスでおよそ15分」のみ、「バスの時刻は公式で
 * 確かめましょう」も既にある)ため、この直しでは文を変更しない。読めなかったことは
 * 企画運営に報告済み。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-followup-7f972333.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "7f972333";
const WAKAKUSA = "0c8f7a4a-23d9-48c5-b762-d9abaaffa0cd";
const TODAIJI = "a7b55c23-d7ae-4fa7-b245-ca73f4ce326e";

const EDITS: { id: string; name: string; from: string; to: string }[] = [
  {
    id: WAKAKUSA,
    name: "若草山",
    from: "山に入れるのは、3月の第3土曜日から12月の第2日曜日までなので、入山の期間と時間は公式で確かめましょう。",
    to: "山に入れる期間が決まっているので、入山できる期間と時間は公式で確かめましょう。",
  },
  {
    id: TODAIJI,
    name: "東大寺",
    from: "大仏殿の拝観は8時から17時までなので、時間に気をつけましょう。",
    to: "大仏殿の拝観の時間は、公式の案内で確かめましょう。",
  },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);

  for (const e of EDITS) {
    const spot = await prisma.spot.findUniqueOrThrow({ where: { id: e.id } });
    if (spot.name !== e.name) throw new Error(`想定と違うスポットです: ${spot.name}`);
    const memo = spot.memo ?? "";
    if (!memo.includes(e.from)) throw new Error(`${e.name}: もとの文がメモの中に見つかりません(本番がすでに変わっている可能性があります)`);

    const newMemo = memo.replace(e.from, e.to);
    console.log(`=== ${e.name} もとのメモ ===`);
    console.log(memo);
    console.log(`\n=== ${e.name} 直したメモ ===`);
    console.log(newMemo);

    for (const w of ["ください", "おすすめ", "よいでしょう"]) {
      if (newMemo.includes(w)) console.log(`⚠ ${e.name}: 「${w}」があります`);
    }
    console.log();

    if (COMMIT) {
      await prisma.spot.update({ where: { id: e.id }, data: { memo: newMemo } });
    }
  }

  if (!COMMIT) {
    console.log("確認モードです。--commit で書き込みます。");
    return;
  }
  console.log("書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
