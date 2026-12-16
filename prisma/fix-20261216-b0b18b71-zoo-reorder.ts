/**
 * 公開中「秩父神社と長瀞ライン下り、定番の秩父を巡る日帰りプラン」(b0b18b71)の
 * まとめ直し案(企画運営2026-12-16判断。確認モードのみ。内容確認1・法務2のOKのあと、
 * 企画運営が確認して--commitする)。
 *
 * これまでの fix-20261216-b0b18b71-zoo-leg.ts(山頂→小動物公園の5→7分だけの案)は、
 * この案に含めて差し替える(そちらは--commitしていない。企画運営指示「5分→7分の直しだけを
 * 先に入れることはせず、まとめてください」)。
 *
 * 【1. 宝登山小動物公園の入園時刻の問題】公式(https://hodosan-ropeway.co.jp/zoo/)の
 * 営業時間10:00〜16:00、入園券発売は閉園30分前(15:30)まで。直す前の到着(15:58)では
 * 間に合わない。(a)順番を組み直し、宝登山神社→ロープウェイで先に小動物公園へ
 * (山頂駅から徒歩およそ7分。公式サイト「交通のご案内」に電車・車どちらの行き方でも
 * 「山頂駅から徒歩7分」と明記)→そのあと徒歩で宝登山山頂へ、の順にする。
 * 小動物公園の新しい到着は14:48で、15:30に間に合う。
 *
 * 【2. 秩父神社→秩父まつり会館】歩き493m→ceil(493/75)=7分(itinerary-rules.md 408行の
 * 決まり。もとの3分はこの区間の座標とは関係のない、もともとの食いちがい)。メモ2か所の
 * 「およそ3分」も7分に直す。
 *
 * 【3. 宝登山山頂→宝登山小動物公園(順番を変えたことにより、小動物公園→宝登山山頂)】
 * 454m→ceil(454/75)=7分(方向を変えても同じ距離)。
 *
 * 【4. 長瀞岩畳→長瀞ライン下り】OSRM car 548m・1.4分。1.4×1.5+5=7.1分の範囲を8分が
 * わずかに超えている。乗船の手続きに特有のゆとりを示す出典は見つからなかったため、
 * 決まり(道のりの時間+駐車5分=ceil(1.4)+5=7分)どおりに直す。
 *
 * 【5. 開いている時間・最終受付・決まった催しの確認(全スポット)】
 * - 秩父神社・宝登山神社: 境内は時間の定めなし
 * - 秩父まつり会館: 公式の開館10:00(12〜3月)〜17:00、最終入館16:30。新しい到着10:17は
 *   開館後で、最終入館より十分前(出典: 秩父まつり会館公式サイト等の複数観光サイトで確認)
 * - 羊山公園・ふれあい牧場: 入園自由・時間の定めなしとする情報が複数(一部に芝桜期間の
 *   有料時間の記載もあるが、ふれあい自体に時間の定めは見当たらない)
 * - 長瀞岩畳: 屋外の名勝のため時間の定めなし
 * - 長瀞ライン下り: 受付9:00〜15:30頃、通常運航9:00〜16:00頃。新しい到着13:11は範囲内。
 *   【別途ご判断いただきたい点】通常の長瀞ライン下りは例年3月上旬〜12月上旬のみの運航で、
 *   冬季は定例運航がなく、別サービス「冬季限定ぽか�よりこたつ舟」に替わる
 *   (出典: 秩父鉄道公式サイト chichibu-railway.co.jp/nagatoro/shitsumon.html の
 *   「冬季限定こたつ舟に関する営業案内及びよくある質問は、こちらをご参照ください」の案内)。
 *   このしおりは季節タグが「通年」になっており、冬にこの区間がそのまま成立しない
 *   おそれがある。今回の指示(1〜5)の対象外のため、このスクリプトでは直していない
 * - 宝登山小動物公園: 上の1のとおり直す(新しい到着14:48は最終入園15:30の前)
 * - 宝登山山頂: 境内・遊歩道のため時間の定めなし。ロープウェイの最終便(季節により
 *   16:45〜17:00発山頂行き、17:00〜17:20発山麓行き)に対し、新しい終わり(16:50)からの
 *   下りの乗車は、最も早い冬季の最終下り(17:00)まで余裕が少ない(出典:
 *   秩父鉄道・宝登山ロープウェイ公式サイトの「ロープウェイ最終便のお知らせ」各回)。
 *   一日の終わりの決まり(15:00〜17:00)の範囲には入っている
 *
 * 【時刻の計算】
 *   1 秩父神社 09:30(滞在40) → walk7分
 *   2 秩父まつり会館 10:17(滞在35、旧10:13) → car7分(変更なし)
 *   3 羊山公園 10:59(滞在40、旧10:55) → car15分(変更なし)
 *   4 長瀞岩畳 11:54(滞在70、旧11:50) → car7分(旧8分)
 *   5 長瀞ライン下り 13:11(滞在50、旧13:08) → car5分(変更なし)
 *   6 宝登山神社 14:06(滞在30、旧14:03) → ropeway+徒歩12分(旧: 山頂への10分)
 *   7 宝登山小動物公園 14:48(滞在45、旧は8番目で15:58) → 徒歩7分
 *   8 宝登山山頂 15:40(滞在70、旧は7番目で14:43)
 *   終わり 16:50(旧16:43。日帰りの終わり15:00〜17:00の範囲内)
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261216-b0b18b71-zoo-reorder.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261216-b0b18b71-zoo-reorder.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "b0b18b71-d709-4122-a5ed-effd5296f6a3";

const SANCHO_SPOT_ID = "34a0faf8-6716-42ec-b0c3-3891ec8b9bc6"; // 宝登山山頂
const ZOO_SPOT_ID = "6433e0bd-e4bd-42ce-8ab1-257123c14c0c"; // 宝登山小動物公園
const SANCHO_LEG_ID = "fa10ba26-363d-4c17-9d5c-c8b3d98e4898";
const ZOO_LEG_ID = "c780b1ce-2099-4a07-a187-cf3ee338bbd6";
const CHICHIBU_MATSURI_LEG_ID = "20912969-761d-4ba9-86c7-c2ca4e70e2f2";
const LINE_KUDARI_LEG_ID = "1d4ec6ec-c2a2-4d23-90f2-fa2614205c46";

const T = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "null");

const MEMOS = [
  {
    spotId: "ebeefe69-2b1a-4aeb-acdb-7d14fd606820",
    name: "秩父神社",
    from: "この後は、歩いておよそ3分、秩父まつり会館へ向かいましょう。",
    to: "この後は、歩いておよそ7分、秩父まつり会館へ向かいましょう。",
  },
  {
    spotId: "6ef19b5f-06b7-4a26-95cd-826096f5655a",
    name: "秩父まつり会館",
    from: "秩父神社から歩いておよそ3分、秩父まつり会館に着きます。",
    to: "秩父神社から歩いておよそ7分、秩父まつり会館に着きます。",
  },
  {
    spotId: "575676e3-882c-450a-8d3b-f25687406526",
    name: "長瀞岩畳",
    from: "この後は、車でおよそ8分、長瀞ライン下りの乗船場へ向かいましょう。",
    to: "この後は、車でおよそ7分、長瀞ライン下りの乗船場へ向かいましょう。",
  },
  {
    spotId: "c3254dcb-16d1-43a5-b192-e29b4528eab6",
    name: "長瀞ライン下り",
    from: "長瀞岩畳から車でおよそ8分、長瀞ライン下りの乗船場に着きます。",
    to: "長瀞岩畳から車でおよそ7分、長瀞ライン下りの乗船場に着きます。",
  },
  {
    spotId: "01ca0e9e-59c5-449b-92d4-899db42bd160",
    name: "宝登山神社",
    from: "この後は、宝登山ロープウェイで山頂へ向かいましょう。",
    to: "この後は、宝登山ロープウェイに乗り、宝登山小動物公園へ向かいましょう。",
  },
  {
    spotId: ZOO_SPOT_ID,
    name: "宝登山小動物公園",
    from:
      "宝登山山頂から歩いてすぐ、宝登山小動物公園に着きます。ニホンザルやホンシュウジカを見ることができる動物公園で、ふれあい広場では、放し飼いにされているヒツジやヤギと間近にふれあえます。動物にふれるときは、やさしく接し、ふれたあとは手を洗いましょう。長瀞の旅はこれで終わりです。ロープウェイで下り、車を返して、帰りの電車に乗りましょう。",
    to:
      "宝登山神社のそばから、宝登山ロープウェイに乗り、歩いておよそ7分で宝登山小動物公園に着きます。ニホンザルやホンシュウジカを見ることができる動物公園で、ふれあい広場では、放し飼いにされているヒツジやヤギと間近にふれあえます。動物にふれるときは、やさしく接し、ふれたあとは手を洗いましょう。この後は、歩いておよそ7分、宝登山山頂へ向かいましょう。",
  },
  {
    spotId: SANCHO_SPOT_ID,
    name: "宝登山山頂",
    from:
      "宝登山神社のそばから、宝登山ロープウェイに乗って山頂へ上がります。山頂には、宝登山神社の奥宮や、梅園・ロウバイ園が広がります。晴れた日には、山頂から秩父の山々を見渡せます。奥宮にも、静かに、敬意をもってお参りしましょう。遊歩道は足元が整っていない場所もあるので、歩きやすい靴で気をつけて歩きましょう。この後は、歩いて宝登山小動物公園へ向かいましょう。",
    to:
      "宝登山小動物公園から歩いておよそ7分で、宝登山山頂に着きます。山頂には、宝登山神社の奥宮や、梅園・ロウバイ園が広がります。晴れた日には、山頂から秩父の山々を見渡せます。奥宮にも、静かに、敬意をもってお参りしましょう。遊歩道は足元が整っていない場所もあるので、歩きやすい靴で気をつけて歩きましょう。長瀞の旅はこれで終わりです。ロープウェイで下り、車を返して、帰りの電車に乗りましょう。",
  },
];

const TIMES = [
  { spotId: "6ef19b5f-06b7-4a26-95cd-826096f5655a", name: "秩父まつり会館", old: "10:13", neu: [10, 17] as [number, number] },
  { spotId: "c5ac3438-7b5f-4f9d-b658-ac85eea491fa", name: "羊山公園", old: "10:55", neu: [10, 59] as [number, number] },
  { spotId: "575676e3-882c-450a-8d3b-f25687406526", name: "長瀞岩畳", old: "11:50", neu: [11, 54] as [number, number] },
  { spotId: "c3254dcb-16d1-43a5-b192-e29b4528eab6", name: "長瀞ライン下り", old: "13:08", neu: [13, 11] as [number, number] },
  { spotId: "01ca0e9e-59c5-449b-92d4-899db42bd160", name: "宝登山神社", old: "14:03", neu: [14, 6] as [number, number] },
  { spotId: ZOO_SPOT_ID, name: "宝登山小動物公園", old: "15:58", neu: [14, 48] as [number, number] },
  { spotId: SANCHO_SPOT_ID, name: "宝登山山頂", old: "14:43", neu: [15, 40] as [number, number] },
];

async function show(label: string) {
  const days = await prisma.day.findMany({
    where: { itineraryId: ITINERARY_ID },
    orderBy: { dayNumber: "asc" },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  console.log(`  --- ${label}`);
  for (const d of days) {
    let prevEnd: number | null = null;
    for (const s of d.spots) {
      const legSum = s.transitLegs.reduce((a, l) => a + (l.transitDurationMin ?? 0), 0);
      const t = s.visitTime ? s.visitTime.getUTCHours() * 60 + s.visitTime.getUTCMinutes() : null;
      const ok = prevEnd === null || t === null ? "" : prevEnd + legSum === t ? " ✓" : ` ✗(前の終わり+移動=${Math.floor((prevEnd + legSum) / 60)}:${String((prevEnd + legSum) % 60).padStart(2, "0")})`;
      console.log(`  [${d.dayNumber}-${s.orderNo}] ${hm(s.visitTime)}${ok} 滞在${s.stayDurationMin} ${s.name} 移動=${JSON.stringify(s.transitLegs.map((l) => [l.transitMode, l.transitDurationMin]))}`);
      prevEnd = t === null ? null : t + (s.stayDurationMin ?? 0);
    }
    if (prevEnd !== null) console.log(`  終わり ${Math.floor(prevEnd / 60)}:${String(prevEnd % 60).padStart(2, "0")}`);
  }
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const sancho = await prisma.spot.findUniqueOrThrow({ where: { id: SANCHO_SPOT_ID } });
  const zoo = await prisma.spot.findUniqueOrThrow({ where: { id: ZOO_SPOT_ID } });
  if (sancho.orderNo !== 7 || zoo.orderNo !== 8) throw new Error(`順番が想定と違います(山頂=${sancho.orderNo}, 小動物公園=${zoo.orderNo})。書き込みを止めます`);
  if (hm(sancho.visitTime) !== "14:43" || hm(zoo.visitTime) !== "15:58") throw new Error("時刻が想定と違います。書き込みを止めます");

  const sanchoLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: SANCHO_LEG_ID } });
  const zooLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: ZOO_LEG_ID } });
  if (sanchoLeg.spotId !== SANCHO_SPOT_ID || sanchoLeg.transitMode !== "other" || sanchoLeg.transitDurationMin !== 10) throw new Error("山頂の移動が想定と違います");
  if (zooLeg.spotId !== ZOO_SPOT_ID || zooLeg.transitMode !== "walk" || zooLeg.transitDurationMin !== 5) throw new Error("小動物公園の移動が想定と違います");

  const chichibuLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: CHICHIBU_MATSURI_LEG_ID } });
  if (chichibuLeg.transitMode !== "walk" || chichibuLeg.transitDurationMin !== 3) throw new Error("秩父まつり会館の移動が想定と違います");
  const lineKudariLeg = await prisma.spotTransitLeg.findUniqueOrThrow({ where: { id: LINE_KUDARI_LEG_ID } });
  if (lineKudariLeg.transitMode !== "car" || lineKudariLeg.transitDurationMin !== 8) throw new Error("長瀞ライン下りの移動が想定と違います");

  for (const m of MEMOS) {
    const s = await prisma.spot.findUniqueOrThrow({ where: { id: m.spotId } });
    const n = (s.memo ?? "").split(m.from).length - 1;
    if (n !== 1) throw new Error(`${m.name} のメモに「${m.from.slice(0, 20)}...」が ${n} 回`);
  }
  for (const t of TIMES) {
    const s = await prisma.spot.findUniqueOrThrow({ where: { id: t.spotId } });
    if (hm(s.visitTime) !== t.old) throw new Error(`${t.name} の時刻が想定(${t.old})と違います: ${hm(s.visitTime)}`);
  }
  console.log("[OK] 想定どおりです\n");

  console.log("[予定している内容]");
  console.log("  順番: 宝登山小動物公園(7番目) → 宝登山山頂(8番目)に入れ替え");
  console.log("  移動 宝登山神社→宝登山小動物公園: other(ロープウェイ+徒歩) 12分(新規。もとの山頂への「ロープウェイ+徒歩10分」の替わり)");
  console.log("  移動 宝登山小動物公園→宝登山山頂: walk 7分(新規。もとの「walk 5分」の替わり)");
  console.log("  移動 秩父神社→秩父まつり会館: walk 3分→7分");
  console.log("  移動 長瀞岩畳→長瀞ライン下り: car 8分→7分");
  for (const t of TIMES) console.log(`  時刻 ${t.name}: ${t.old} → ${hm(T(...t.neu))}`);
  for (const m of MEMOS) console.log(`  メモ ${m.name}:\n    旧: ${m.from}\n    新: ${m.to}`);

  await show("直す前");

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    // 順番の入れ替え(一時値を経由して一意制約の衝突を避ける)
    const r0a = await tx.spot.updateMany({ where: { id: ZOO_SPOT_ID, orderNo: 8 }, data: { orderNo: 99 } });
    if (r0a.count !== 1) throw new Error("順番の入れ替え(一時値)に失敗");
    const r0b = await tx.spot.updateMany({ where: { id: SANCHO_SPOT_ID, orderNo: 7 }, data: { orderNo: 8 } });
    if (r0b.count !== 1) throw new Error("順番の入れ替え(山頂→8)に失敗");
    const r0c = await tx.spot.updateMany({ where: { id: ZOO_SPOT_ID, orderNo: 99 }, data: { orderNo: 7 } });
    if (r0c.count !== 1) throw new Error("順番の入れ替え(小動物公園→7)に失敗");

    const r1 = await tx.spotTransitLeg.updateMany({ where: { id: SANCHO_LEG_ID, transitMode: "other", transitDurationMin: 10 }, data: { transitMode: "walk", transitDurationMin: 7 } });
    if (r1.count !== 1) throw new Error("山頂の移動の更新に失敗");
    const r2 = await tx.spotTransitLeg.updateMany({ where: { id: ZOO_LEG_ID, transitMode: "walk", transitDurationMin: 5 }, data: { transitMode: "other", transitDurationMin: 12 } });
    if (r2.count !== 1) throw new Error("小動物公園の移動の更新に失敗");
    const r3 = await tx.spotTransitLeg.updateMany({ where: { id: CHICHIBU_MATSURI_LEG_ID, transitDurationMin: 3 }, data: { transitDurationMin: 7 } });
    if (r3.count !== 1) throw new Error("秩父まつり会館の移動の更新に失敗");
    const r4 = await tx.spotTransitLeg.updateMany({ where: { id: LINE_KUDARI_LEG_ID, transitDurationMin: 8 }, data: { transitDurationMin: 7 } });
    if (r4.count !== 1) throw new Error("長瀞ライン下りの移動の更新に失敗");

    for (const t of TIMES) {
      const [h, mi] = t.old.split(":").map(Number);
      const r = await tx.spot.updateMany({ where: { id: t.spotId, visitTime: T(h, mi) }, data: { visitTime: T(...t.neu) } });
      if (r.count !== 1) throw new Error(`時刻 ${t.name} の更新件数が想定外: ${r.count}`);
    }
    for (const m of MEMOS) {
      const s = await tx.spot.findUniqueOrThrow({ where: { id: m.spotId } });
      const oldMemo = s.memo ?? "";
      const r = await tx.spot.updateMany({ where: { id: m.spotId, memo: oldMemo }, data: { memo: oldMemo.replace(m.from, m.to) } });
      if (r.count !== 1) throw new Error(`メモ ${m.name} の更新件数が想定外: ${r.count}`);
    }
  });

  await show("読み戻し");
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
