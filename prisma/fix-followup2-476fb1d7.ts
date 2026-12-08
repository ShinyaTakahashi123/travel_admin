/**
 * 別件の直し(企画運営12/8依頼、しおりえ(制作補助)担当)。
 * 対象: 476fb1d7「三朝温泉の河原風呂と温泉街、三徳山と倉吉もめぐる1泊2日」2日目・季節・
 * 1日目の河原風呂のメモ(バスの会社名)。
 *
 * 【1. 車のつながりの直し】
 * もとの2日目は、三佛寺から倉吉白壁土蔵群まで「車で25分」、最後も「車で鳥取市街・米子方面へ」
 * となっていたが、1日目はJR+路線バスのみで、車がどこにも出てこなかった(itinerary-rules.md
 * 「バス・電車の旅に車でしか行けない所を混ぜない」に違反)。企画運営の決定(12/8)により、
 * 2日目も車を使わず、バス+JRでつなぐ形に直す。
 *
 * 確認した公式の時刻表(2026-12-08、WebFetch・直接ダウンロードで確認):
 * - 三朝温泉(観光商工センター前)⇔三徳山(三徳山駐車場): 路線バス(上井三朝線)。
 *   行き8:55発→9:10着(15分)。平日・土日祝ともほぼ同じ(土日祝も9:10着で同一、
 *   出典: hinomarubus.co.jp/timetable_route/3450/?tab=2、令和7年4月1日改正の時刻表)。
 *   帰りの三徳山駐車場発は、平日7:22,8:26,9:15,10:24,11:39,12:50,14:08,15:19,16:12,17:23の
 *   10本程度。12:50発→倉吉駅着13:30(40分)。土日祝は12:49発。
 * - 倉吉駅⇔赤瓦・白壁土蔵(白壁土蔵群のすぐそば): 市内線のバス。倉吉駅発→赤瓦白壁土蔵着は
 *   一貫して12分、10〜30分間隔でほぼ終日運行(出典: nihonkotsu.jp/bus_local/kurayoshi/、
 *   市内線下り/上り時刻表PDF、2026年10月1日改正。▲●(日祝・土日祝運休)の印がない便なので
 *   毎日運行)。乗りかえ余裕10分を見て13:40発→13:52着。
 * - JR倉吉駅から米子・鳥取方面: 三朝温泉観光協会公式(misasaonsen.jp/access)に
 *   「JR米子駅／特急で約35分／JR倉吉駅」とあり、倉吉⇔米子間の特急(山陰本線)が確認できる。
 *   鳥取方面は、智頭急行公式(chizukyu.co.jp)の運賃表に倉吉→鳥取の特急料金が載っており、
 *   スーパーはくとが倉吉・鳥取の両駅に停車することを確認(本数・所要時間は非公開のため、
 *   メモには具体の分数・便名・時刻を書かない)。
 *
 * 【1b. 法務2・内容確認2の指摘(12/8 23時台・24時台)による直し】
 * a. 本文・区間の路線名にバス会社名(日ノ丸自動車・日本交通)を入れない決まりのため、
 *    「路線バス」「市内線のバス」の形にし、区間(transitLine)も「上井三朝線」「市内線」のみにした。
 *    1日目の河原風呂のメモ「日ノ丸バスで約20分」も、同じ理由で「路線バスで約20分」に直す
 *    (企画運営12/8追加指示)。ほかの日・メモに会社名の言及が残っていないかも確認済み
 *    (この1か所のみだった)。
 * b. バス停と行き先の間の歩きが抜けていたため、routed-foot(OSRM、距離÷75切り上げ)で測り直した:
 *    - 三徳山駐車場(バス停)→三佛寺本堂: OSMにバス停の点が無かったため、三佛寺公式サイト
 *      (mitokusan.jp)のアクセス欄に埋め込まれたGoogleマップの座標(35.399564,133.955788、
 *      参道入口・乗り場に近い代表点と考えられる。確証ではなく推定である旨をここに記録)を
 *      使用。438m→6分(内訳はこのコメントに記載、メモは「路線バスで約15分、三徳山に着きます。
 *      参道を歩いて本堂まで約6分」とし、1日目の最初のスポットの決まりどおりtransitLegsは
 *      空のままにして、visitTimeにバス+歩きの両方を織り込んだ)。
 *    - 三佛寺本堂→投入堂: 151m→3分(もとは5分で長すぎたため直す。内容確認2指摘)。
 *    - 投入堂→三徳山駐車場(バス停、帰り): 内容確認2の指摘により、本堂経由ではなく投入堂の点
 *      (35.396396,133.95994)から乗り場の点まで直接測った。589m→8分(本堂→乗り場の6分とは
 *      別の区間として扱う)。歩いたあとの待ちは12:37到着→12:50発で13分(決まりの5分以上を満たす)。
 *    - 赤瓦・白壁土蔵(バス停)→倉吉白壁土蔵群: OSMのバス停ノード(2993323848、
 *      35.4332911,133.8248993、名前「赤瓦・白瓦土蔵」)を使用。近くにもう1つ別名のノード
 *      (2993281961、35.4310799,133.8232556)があったが、緯度が市内線下りの前後の停留所
 *      (新町35.43357・福吉町35.43358)と離れており、ノード2993323848のほうが路線の並びに
 *      近いと判断した(確証ではなく推定である旨を記録)。293m→4分。
 *    - 倉吉白壁土蔵群→打吹公園: 534m→8分(もとは5分で短すぎたため直す。内容確認2指摘。
 *      直線距離は約230mだが、OSRMの道なり(玉川沿いの道・橋を経由)で測ると534mになる。
 *      スポットの点自体に誤りは見当たらない)。メモの書き出し「歩いて5分ほど」も「8分ほど」に
 *      そろえる(内容確認2指摘。最初の版では区間だけ直してメモを直し忘れていた)。
 *    - 打吹公園→飛龍閣: 35m→1分(もとは3分で長すぎたため直す。内容確認2指摘)。
 *    区間が増えたため、三佛寺→白壁土蔵群の移動はwalk8(投入堂→乗り場)+bus(待ち13+乗車40=53)+
 *    bus(待ち10+乗車12=22)+walk4(バス停→白壁)の4区間(決まりの上限)、合計87分になった
 *    (歩きが増えた分、三徳山での待ちが25分→13分に短くなり、17:00の決まりへの影響はない)。
 * c. 倉吉博物館を消す前に、写真の行が0枚であること・しおりの表紙に使われていないこと・
 *    コピー先がないことを、スクリプト内で確かめるようにした。書き込み後は
 *    `--readback`で、スポットと写真の行が残っていないことを読み戻して確かめられるようにした
 *    (fix-detour-20261128-hojo2.tsと同じやり方)。
 * d. 飛龍閣の末尾に文を足す際、不要な半角スペースが入っていたため外した。
 * e. 帰りの便(内容確認2・法務2の指摘): 飛龍閣の点(35.429835,133.823521)から赤瓦・白瓦土蔵
 *    バス停(35.4332911,133.8248993)までは、白壁土蔵群の点からの293m(4分)とは別に測ると
 *    652m→9分(内容確認2が測定、OSRM・距離÷75切り上げで確認)。飛龍閣16:45発だとバス停
 *    16:54着になり、市内線上りの便は、平日・土曜は17:01発(石脇17)、日曜・祝日・盆・
 *    1/1〜3は17:25発(石脇18、毎日走る便)に乗る形になる(法務2が時刻表2ページ目で確認)。
 *    メモの「バスで倉吉駅まで戻り」には時刻・便名を書いていないため、本文は変更しない。
 *
 * この結果、三佛寺→白壁土蔵群の移動が、もとの25分から87分に増え、もとの6か所のままだと
 * 17時を超えるため、企画運営の判断(12/8)により、倉吉博物館を外す案で直す(測り済みの区間
 * (白壁→打吹公園→飛龍閣)がそのまま使え、いちばん確かなため)。倉吉博物館に写真の登録は
 * なく(確認済み、スクリプト内でも確認)、しおりのタイトル・説明文・表紙にも名前は出ていない。
 *
 * 新しい時刻: 三佛寺本堂09:16(バス15分+歩き6分)→投入堂09:59(徒歩3分)→白壁土蔵群13:56
 * (歩き・バス・バス・歩きで87分)→打吹公園15:34(徒歩8分)→飛龍閣16:20(徒歩1分)→16:45出発。
 * 行き先は三佛寺本堂・投入堂・白壁土蔵群・打吹公園・飛龍閣の5か所(1泊2日の最終日の最低
 * 4か所以上を満たす)。
 *
 * 【2. 季節の直し】
 * 三佛寺公式(mitokusan.jp)に「雨や雪などにより、当山が危険と判断した場合は入山禁止に
 * なります。（例年ですと冬の間、１２月～３月ぐらいまでは積雪の為入山禁止になっております）」
 * とあり、この旅のいちばんの見どころの投入堂に冬は登れないため、企画運営の判断(12/8)により
 * seasonsから'winter'を外す。投入堂参拝登山のメモにある「冬期や天候によっては入山できない
 * こともあります」の一文は、季節を問わない注意書きとして事実のまま残す(冬に来る前提の文では
 * ないため変更しない)。他のメモ・説明文に「冬」の言及はこの1か所のみ(確認済み)。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-followup2-476fb1d7.ts [--commit|--readback]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder, type SpotOrderItem } from "./lib/spot-order";

const args = process.argv.slice(2);
const COMMIT = args.includes("--commit");
const READBACK = args.includes("--readback");

const ITINERARY_ID = "476fb1d7-5930-48de-894f-98a40c9f9333";
const DAY2_ID = "bab3a778-79e9-4ce5-8bfe-0d2f35ea3069";

const KAWARABURO = "218d138a-7b86-4b15-b767-fefa044f3bce";
const SANBUTSUJI = "6282d6d9-72b9-4690-a495-a1350330aa40";
const NAGEIREDO = "c3ec157f-2307-4d69-97bc-ce41d1bccb70";
const SHIRAKABE = "567afb98-fb79-4c80-b871-7f74ce9e542d";
const UTSUBUKI_PARK = "9bb6df8b-325f-437a-9122-8f25e48e60dd";
const HIRYUKAKU = "e09e4028-a9dd-49c0-9224-102ce2a1c7fb";
const MUSEUM = "3d6d495c-98ed-4dd2-a3fa-68ca21c614f9";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

const KAWARABURO_FROM = "日ノ丸バスで約20分の三朝温泉へ。";
const KAWARABURO_TO = "路線バスで約20分の三朝温泉へ。";

const SANBUTSUJI_FROM = "三佛寺本堂は、慶雲3年(706)";
const SANBUTSUJI_PREPEND = "三朝温泉の宿を出て、路線バスで約15分、三徳山に着きます。参道を歩いて本堂まで約6分です。";

const SHIRAKABE_FROM = "三佛寺からは車で25分ほどです。";
const SHIRAKABE_TO =
  "三佛寺からは、参道を歩いて乗り場へ戻り、路線バスで倉吉駅まで戻ります。市内線のバスに乗りかえて、" +
  "歩く時間を含めて1時間30分ほどで白壁土蔵群に着きます(バスの本数が少ないので、時刻は公式の案内で確かめましょう)。";

const HIRYUKAKU_APPEND = "見学を終えたら、バスで倉吉駅まで戻り、JRで鳥取・米子方面へ向かいましょう。";

const UTSUBUKI_PARK_FROM = "倉吉の白壁土蔵群からは歩いて5分ほどです。";
const UTSUBUKI_PARK_TO = "倉吉の白壁土蔵群からは歩いて8分ほどです。";

function legStr(legs: { transitMode: string; transitDurationMin: number | null }[]): string {
  return legs.map((l) => `${l.transitMode}${l.transitDurationMin}`).join("+") || "-";
}

async function main() {
  const itinerary = await prisma.itinerary.findUniqueOrThrow({
    where: { id: ITINERARY_ID },
    select: { id: true, seasons: true, thumbnailUrl: true },
  });

  if (READBACK) {
    const museum = await prisma.spot.findUnique({ where: { id: MUSEUM } });
    if (museum) throw new Error("外したはずの倉吉博物館が残っています");
    const leftPhotos = await prisma.photo.count({ where: { spotId: MUSEUM } });
    if (leftPhotos) throw new Error(`倉吉博物館の写真の行が残っています: ${leftPhotos}`);
    console.log("[読み戻し] 倉吉博物館: スポット・写真の行は残っていません (OK)");

    const kawaraburo = await prisma.spot.findUniqueOrThrow({ where: { id: KAWARABURO } });
    if (!(kawaraburo.memo ?? "").includes(KAWARABURO_TO)) throw new Error("河原風呂のメモが書いたあとの値と違います");
    console.log("[読み戻し] 河原風呂のメモ: OK");

    const day2 = await prisma.day.findUniqueOrThrow({
      where: { id: DAY2_ID },
      include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
    });
    const expected: [string, string, number, number, string][] = [
      [SANBUTSUJI, "三佛寺本堂", 9, 16, "-"],
      [NAGEIREDO, "投入堂参拝登山", 9, 59, "walk3"],
      [SHIRAKABE, "倉吉白壁土蔵群", 13, 56, "walk8+bus53+bus22+walk4"],
      [UTSUBUKI_PARK, "打吹公園", 15, 34, "walk8"],
      [HIRYUKAKU, "飛龍閣", 16, 20, "walk1"],
    ];
    if (day2.spots.length !== expected.length) throw new Error(`2日目のスポット数が違います: ${day2.spots.length}`);
    for (let i = 0; i < expected.length; i++) {
      const [id, name, h, m, legs] = expected[i];
      const s = day2.spots[i];
      if (s.id !== id || s.name !== name) throw new Error(`${i + 1}番目のスポットが違います: ${s.name}`);
      if (hm(s.visitTime) !== `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`) {
        throw new Error(`${name}: visitTimeが書いたあとの値と違います DB=${hm(s.visitTime)} 期待=${h}:${m}`);
      }
      if (legStr(s.transitLegs) !== legs) throw new Error(`${name}: 区間が書いたあとの値と違います DB=${legStr(s.transitLegs)} 期待=${legs}`);
      console.log(`[読み戻し] ${name}: ${hm(s.visitTime)} legs=${legStr(s.transitLegs)} (OK)`);
    }
    const shirakabe = day2.spots[2];
    if (!(shirakabe.memo ?? "").includes(SHIRAKABE_TO)) throw new Error("白壁土蔵群のメモが書いたあとの値と違います");
    const hiryukaku = day2.spots[4];
    if (!(hiryukaku.memo ?? "").includes(HIRYUKAKU_APPEND) || (hiryukaku.memo ?? "").includes("。 見学を終えたら")) {
      throw new Error("飛龍閣のメモが書いたあとの値と違います(半角スペースが残っている可能性)");
    }
    const sanbutsuji = day2.spots[0];
    if (!(sanbutsuji.memo ?? "").includes(SANBUTSUJI_PREPEND)) throw new Error("三佛寺本堂のメモが書いたあとの値と違います");
    const utsubukiPark = day2.spots[3];
    if (!(utsubukiPark.memo ?? "").includes(UTSUBUKI_PARK_TO)) throw new Error("打吹公園のメモが書いたあとの値と違います");

    const seasons = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { seasons: true } });
    if (seasons.seasons.includes("winter")) throw new Error("季節からwinterが外れていません");
    console.log(`[読み戻し] 季節: ${JSON.stringify(seasons.seasons)} (OK)`);
    console.log("\n読み戻し完了。すべて一致しました。");
    return;
  }

  const day2 = await prisma.day.findUniqueOrThrow({
    where: { id: DAY2_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day2.itineraryId !== ITINERARY_ID) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [SANBUTSUJI, NAGEIREDO, SHIRAKABE, UTSUBUKI_PARK, HIRYUKAKU, MUSEUM];
  if (day2.spots.map((s) => s.id).join() !== expectedIds.join()) {
    throw new Error(`2日目の構成が想定と違います: ${day2.spots.map((s) => s.id).join()}`);
  }
  const byId = new Map(day2.spots.map((s) => [s.id, s]));

  // --- 倉吉博物館を消す前の確認(写真0枚・表紙でない・コピー先なし) ---
  const museumNow = await prisma.spot.findUniqueOrThrow({
    where: { id: MUSEUM },
    include: { photos: { include: { _count: { select: { copiedPhotos: true } } } }, transitLegs: { orderBy: { orderNo: "asc" } } },
  });
  if (museumNow.photos.length !== 0) throw new Error(`倉吉博物館: 写真の行があります(${museumNow.photos.length}枚)。先に確認してください`);
  for (const p of museumNow.photos) {
    if (p.url === itinerary.thumbnailUrl) throw new Error("倉吉博物館の写真がしおりの表紙に使われています");
    if (p._count.copiedPhotos) throw new Error(`倉吉博物館の写真にコピー先があります(${p._count.copiedPhotos})`);
  }
  console.log(`[外すスポット] 倉吉博物館 ${MUSEUM}（写真の行0枚・表紙でない・コピー先なし。確認済み）`);
  console.log(`  消える区間(このスポットへ来る移動): [${legStr(museumNow.transitLegs)}]`);

  console.log("\n=== もとの季節 ===");
  console.log(itinerary.seasons);

  const kawaraburo = await prisma.spot.findUniqueOrThrow({ where: { id: KAWARABURO } });
  const kawaraburoMemo = kawaraburo.memo ?? "";
  if (!kawaraburoMemo.includes(KAWARABURO_FROM)) throw new Error("河原風呂のメモの目印文が見つかりません");
  const kawaraburoNewMemo = kawaraburoMemo.replace(KAWARABURO_FROM, KAWARABURO_TO);
  console.log("\n=== 1日目 河原風呂のメモ ===");
  console.log(`もと: ...${kawaraburoMemo.slice(kawaraburoMemo.indexOf(KAWARABURO_FROM) - 10, kawaraburoMemo.indexOf(KAWARABURO_FROM) + KAWARABURO_FROM.length + 10)}...`);
  console.log(`直後: ...${kawaraburoNewMemo.slice(kawaraburoNewMemo.indexOf(KAWARABURO_TO) - 10, kawaraburoNewMemo.indexOf(KAWARABURO_TO) + KAWARABURO_TO.length + 10)}...`);

  console.log("\n=== もとの2日目の並び ===");
  for (const s of day2.spots) {
    console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${legStr(s.transitLegs)}`);
  }

  // --- メモの組み立て ---
  const sanbutsujiMemo = byId.get(SANBUTSUJI)!.memo ?? "";
  if (!sanbutsujiMemo.includes(SANBUTSUJI_FROM)) throw new Error("三佛寺本堂のメモの目印文が見つかりません");
  const sanbutsujiNewMemo = sanbutsujiMemo.replace(SANBUTSUJI_FROM, SANBUTSUJI_PREPEND + SANBUTSUJI_FROM);

  const shirakabeMemo = byId.get(SHIRAKABE)!.memo ?? "";
  if (!shirakabeMemo.includes(SHIRAKABE_FROM)) throw new Error("倉吉白壁土蔵群のメモの目印文が見つかりません");
  const shirakabeNewMemo = shirakabeMemo.replace(SHIRAKABE_FROM, SHIRAKABE_TO);

  const hiryukakuMemo = byId.get(HIRYUKAKU)!.memo ?? "";
  if (hiryukakuMemo.includes("この後は") || hiryukakuMemo.includes("見学を終えたら")) {
    throw new Error("飛龍閣のメモに、想定外の移動の文が既にあります(本番がすでに変わっている可能性)");
  }
  const hiryukakuNewMemo = `${hiryukakuMemo}${hiryukakuMemo.endsWith("。") ? "" : "。"}${HIRYUKAKU_APPEND}`;

  const utsubukiParkMemo = byId.get(UTSUBUKI_PARK)!.memo ?? "";
  if (!utsubukiParkMemo.includes(UTSUBUKI_PARK_FROM)) throw new Error("打吹公園のメモの目印文が見つかりません");
  const utsubukiParkNewMemo = utsubukiParkMemo.replace(UTSUBUKI_PARK_FROM, UTSUBUKI_PARK_TO);

  // --- 新しい並び・時刻・区間 ---
  type Plan = { id: string; h: number; m: number; stay: number; legs: { mode: "walk" | "bus"; min: number; line?: string }[]; memo?: string };
  const PLAN: Plan[] = [
    { id: SANBUTSUJI, h: 9, m: 16, stay: 40, legs: [], memo: sanbutsujiNewMemo },
    { id: NAGEIREDO, h: 9, m: 59, stay: 150, legs: [{ mode: "walk", min: 3 }] },
    {
      id: SHIRAKABE,
      h: 13,
      m: 56,
      stay: 90,
      legs: [
        { mode: "walk", min: 8 },
        { mode: "bus", min: 53, line: "上井三朝線" },
        { mode: "bus", min: 22, line: "市内線" },
        { mode: "walk", min: 4 },
      ],
      memo: shirakabeNewMemo,
    },
    { id: UTSUBUKI_PARK, h: 15, m: 34, stay: 45, legs: [{ mode: "walk", min: 8 }], memo: utsubukiParkNewMemo },
    { id: HIRYUKAKU, h: 16, m: 20, stay: 25, legs: [{ mode: "walk", min: 1 }], memo: hiryukakuNewMemo },
  ];

  console.log("\n=== 直したあとの並び(倉吉博物館は削除) ===");
  let prevEnd = -1;
  for (const p of PLAN) {
    const s = byId.get(p.id)!;
    const st = p.h * 60 + p.m;
    const legMin = p.legs.reduce((a, l) => a + l.min, 0);
    console.log(
      `${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")}-${String(Math.floor((st + p.stay) / 60)).padStart(2, "0")}:${String((st + p.stay) % 60).padStart(2, "0")} ${p.legs.map((l) => l.mode + l.min).join("+") || "-"}${prevEnd < 0 ? "" : ` (前から${st - prevEnd}分・移動${legMin}分${st - prevEnd !== legMin ? " ⚠不一致" : ""})`} ${s.name}（もと orderNo=${s.orderNo} ${hm(s.visitTime)} 滞在${s.stayDurationMin}）${s.stayDurationMin !== p.stay ? " ⚠滞在が変わっている" : ""}`
    );
    prevEnd = st + p.stay;
  }
  console.log(`\n最後の出発: ${String(Math.floor(prevEnd / 60)).padStart(2, "0")}:${String(prevEnd % 60).padStart(2, "0")}（決まり: 16:30〜17:00）`);
  console.log(`行き先の数: ${PLAN.length}か所（決まり: 1泊2日の最終日は4か所以上）`);

  console.log("\n=== 直したメモ ===");
  for (const p of PLAN) {
    if (p.memo === undefined) continue;
    console.log(`■ ${byId.get(p.id)!.name}\n${p.memo}\n`);
  }

  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const p of PLAN) {
      if (p.memo !== undefined && p.memo.includes(w)) console.log(`⚠ ${byId.get(p.id)!.name}: 「${w}」があります`);
    }
  }
  for (const kw of ["日ノ丸", "日本交通"]) {
    for (const p of PLAN) if (p.memo !== undefined && p.memo.includes(kw)) console.log(`⚠ ${byId.get(p.id)!.name}: 「${kw}」が残っています`);
    if (kawaraburoNewMemo.includes(kw)) console.log(`⚠ 河原風呂: 「${kw}」が残っています`);
  }

  console.log("\n=== 季節 ===");
  const newSeasons = itinerary.seasons.filter((s) => s !== "winter");
  console.log(`もと: ${JSON.stringify(itinerary.seasons)}`);
  console.log(`直後: ${JSON.stringify(newSeasons)}`);

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。");
    return;
  }

  await prisma.$transaction(async (tx) => {
    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { seasons: newSeasons } });
    await tx.spot.update({ where: { id: KAWARABURO }, data: { memo: kawaraburoNewMemo } });
    const items: SpotOrderItem[] = PLAN.map((p) => ({
      id: p.id,
      data: {
        visitTime: t(p.h, p.m),
        stayDurationMin: p.stay,
        transitLegs: {
          deleteMany: {},
          ...(p.legs.length
            ? { create: p.legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: l.line ?? null })) }
            : {}),
        },
        ...(p.memo !== undefined ? { memo: p.memo } : {}),
      },
    }));
    await setDaySpotOrder(DAY2_ID, items, { remove: [MUSEUM], tx });
  });
  console.log("\n書き込みました。--readback で読み戻してください。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
