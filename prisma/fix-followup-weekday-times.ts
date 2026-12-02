/**
 * 別件の直し(docs/specs/20261202-followup-fix.md、しおりえ(制作補助)担当)。
 * 対象: メモの曜日・時刻の記載(itinerary-rules.md「曜日を書かない」「開館・閉館の時刻…を
 * 書かない」に当たる)。6本・8か所。51cda3beの富良野市博物館は、企画運営12/2指摘により
 * この直しに合わせて足した(docs/specs本文の5本には入っていないが、51cda3be自体の割り当て内)。
 *
 * メモの同じ文にある開館・閉館の時刻も、曜日とあわせて外した(企画運営の仕様どおり)。
 * 休館になる事実そのもの(「休館日がある」)は残し、具体の曜日・時刻だけを外して
 * 「公式の案内で確かめましょう」の形にした。新しい事実は足していない。並び・時刻・区間・
 * ほかのメモは変更しない。
 *
 * 内容確認2・法務2 12/2指摘により、書き方をそろえるため3か所を追加(計11か所):
 *   b2fee0b1 旧奈良家住宅「休館日は本館と同じです。」→ 本館(秋田県立博物館)の休館日の文を
 *   外すと何を指すか分からなくなるため、同じ形に。
 *   b2fee0b1 秋田市民俗芸能伝承館「休館日は年末年始です。」→ 同じ形(企画運営12/2指摘)。
 *   c77a7701 秋田城跡歴史資料館と政庁跡「年末年始は休館です。」→ 同じ形(企画運営12/2指摘)。
 *   いずれも曜日は書かれていないが、休館日の中身を具体に書いている点をそろえた。
 *   (7f972333の東大寺「大仏殿の拝観は8時から17時まで」は、別のfix-followup-7f972333.tsで
 *   12/2に本番へ書き込み済み)
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-followup-weekday-times.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");

const EDITS: { itineraryPrefix: string; id: string; name: string; from: string; to: string }[] = [
  {
    itineraryPrefix: "b81511f9",
    id: "a092ee80-3290-4c84-b22e-081870087bda",
    name: "北谷町立博物館",
    from: "月曜日・祝日・毎月第4木曜日のほか、慰霊の日(6月23日)や年末年始も休館で、臨時の休館日もあるので、公式の案内で確かめましょう。",
    to: "休館日が多いので、公式の案内で確かめましょう。",
  },
  {
    itineraryPrefix: "b2fee0b1",
    id: "73bfa171-71c5-483b-aa0d-42f8f173238f",
    name: "秋田県立博物館",
    from: "開館は4月から10月が9:30〜16:30、11月から3月が9:30〜16:00で、月曜日(休日の場合はその次の平日)と年末年始は休館です。",
    to: "開館時間・休館日は公式の案内で確かめましょう。",
  },
  {
    itineraryPrefix: "b2fee0b1",
    id: "03ef2bd2-bfad-4774-b1fe-7562b66c4459",
    name: "旧松倉家住宅",
    from: "利用時間は9:00〜16:30で、火曜日(休日の場合は翌日)と年末年始は休館です。",
    to: "利用時間・休館日は公式の案内で確かめましょう。",
  },
  {
    itineraryPrefix: "b2fee0b1",
    id: "5ff16127-370d-4063-aab8-019f7590d764",
    name: "秋田市文化創造館",
    from: "開館は9:00〜21:00で、火曜日(休日の場合は翌平日)と年末年始は休館です。",
    to: "開館時間・休館日は公式の案内で確かめましょう。",
  },
  {
    itineraryPrefix: "206f3ee6",
    id: "6c9bba32-8f3c-4d82-a232-f5c86f6b2068",
    name: "宇和民具館",
    from: "月曜日は休館なので、開館日と時間を公式の案内で確かめましょう。",
    to: "休館日があるので、開館日と時間を公式の案内で確かめましょう。",
  },
  {
    itineraryPrefix: "c77a7701",
    id: "81d1d228-e823-4557-9133-2e7638d326dd",
    name: "土崎みなと歴史伝承館",
    from: "火曜日(休日の場合は翌日)と年末年始は休館です。",
    to: "休館日は公式の案内で確かめましょう。",
  },
  {
    itineraryPrefix: "03330540",
    id: "8f79ea52-5cff-4d73-ab29-8d7ee9dcc0e0",
    name: "富良野市博物館",
    from: "開館は17時までで、毎週月曜日と年末年始は休館です。",
    to: "開館時間・休館日は公式の案内で確かめましょう。",
  },
  {
    itineraryPrefix: "51cda3be",
    id: "2f1bfca4-fea6-4aab-b75e-97a9e626a271",
    name: "富良野市博物館",
    from: "毎週月曜日と年末年始は休館です。",
    to: "休館日は公式の案内で確かめましょう。",
  },
  {
    itineraryPrefix: "b2fee0b1",
    id: "6f9eec87-af4e-4f69-92fb-c5363028e910",
    name: "旧奈良家住宅",
    from: "休館日は本館と同じです。",
    to: "休館日は公式の案内で確かめましょう。",
  },
  {
    itineraryPrefix: "b2fee0b1",
    id: "65523682-1bc5-4218-b924-a0114505b76d",
    name: "秋田市民俗芸能伝承館",
    from: "休館日は年末年始です。",
    to: "休館日は公式の案内で確かめましょう。",
  },
  {
    itineraryPrefix: "c77a7701",
    id: "eb7714aa-e6e6-42fe-86b6-06bf529ae4fc",
    name: "秋田城跡歴史資料館と政庁跡",
    from: "年末年始は休館です。",
    to: "休館日は公式の案内で確かめましょう。",
  },
];

async function main() {
  const spots: { id: string; name: string; from: string; to: string; memo: string }[] = [];

  for (const e of EDITS) {
    const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${e.itineraryPrefix + "%"}`;
    if (matches.length !== 1) throw new Error(`${e.itineraryPrefix}: 該当${matches.length}件`);

    const spot = await prisma.spot.findUniqueOrThrow({ where: { id: e.id } });
    if (spot.name !== e.name) throw new Error(`${e.itineraryPrefix}: 想定と違うスポットです: ${spot.name}`);
    const memo = spot.memo ?? "";
    if (!memo.includes(e.from)) throw new Error(`${e.itineraryPrefix} ${e.name}: もとの文がメモの中に見つかりません(本番がすでに変わっている可能性があります)`);

    spots.push({ id: e.id, name: `${e.itineraryPrefix} ${e.name}`, from: e.from, to: e.to, memo });
  }

  for (const s of spots) {
    const newMemo = s.memo.replace(s.from, s.to);
    console.log(`=== ${s.name} もとのメモ ===`);
    console.log(s.memo);
    console.log(`\n=== ${s.name} 直したメモ ===`);
    console.log(newMemo);
    for (const w of ["ください", "おすすめ", "よいでしょう"]) {
      if (newMemo.includes(w)) console.log(`⚠ ${s.name}: 「${w}」があります`);
    }
    console.log();
  }

  if (!COMMIT) {
    console.log("確認モードです。--commit で書き込みます。");
    return;
  }

  await prisma.$transaction(
    spots.map((s) => prisma.spot.update({ where: { id: s.id }, data: { memo: s.memo.replace(s.from, s.to) } })),
  );
  console.log("書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
