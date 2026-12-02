/**
 * 別件の直し(docs/specs/20261202-followup-fix.md、しおりえ(制作補助)担当)。
 * 対象: ca4cf898「新緑の蔵王ロープウェイと大露天風呂」1日目
 * (蔵王中央ロープウェイ→ドッコ沼)。
 *
 * 蔵王中央ロープウェイ(温泉駅、点・滞在60分は変えない)からドッコ沼までの区間が「歩いて8分」
 * だけで、公式のドッコ沼コース(蔵王中央ロープウェイ公式 https://zaochuoropeway.co.jp/jp/
 * summer/dokko.php 、2026-12-02 web-fetchで確認)にある、鳥兜駅から展望台を経由する歩き
 * (1+15=16分)が反映されていなかった。
 *
 * 法務2 12/2指摘により、最初の案(ロープウェイの乗車を区間に入れる案)は取り下げた:
 * この地点のメモは、もとから「温泉駅から鳥兜駅まで…空中散歩を楽しめます。鳥兜駅の展望台
 * からは…一望できます」と、60分の滞在の中に上りの乗車と展望を含めて書いている。区間に
 * ロープウェイの乗車をもう一度入れると、乗車を2回数えることになり、滞在60分が「何もしない
 * 時間」になって決まりA(水増し禁止)に当たる。そこで、区間は「鳥兜駅から展望台を経由して
 * 歩いて16分」だけにした(仕様書の「乗車を区間に入れる」とは形が違うため、企画運営に報告
 * 済み)。
 *
 * あわせて、帰りの区間(ドッコ沼→鳥兜駅→温泉駅→露天風呂)のロープウェイに、公式の運行案内
 * (https://zaochuoropeway.co.jp/jp/summer/guide.php : 4/1〜10/31は8:30〜17:00、9〜16時台
 * は00・20・40分発の20分おき。乗車は所要7分30秒)に基づく待ち時間を入れた。
 * 内容確認2 12/2指摘: ドッコ沼→鳥兜駅の歩きも、行き(鳥兜駅→ドッコ沼、展望台経由16分)と
 * 同じ道のりのため、もとの8分(出典なし)ではなく16分にそろえた。
 *
 * 法務2・内容確認2 12/2指摘: 1日目のほかの歩きの区間も、秒のまま測り直すとずれていた
 * (温泉駅は OSM の aerialway=station「温泉駅」way 310732763 と同じ点):
 *   蔵王ロープウェイ→バスターミナル: 780.5m・624.5秒=10.4分→ceil11分(もとは10分)
 *   酢川温泉神社→蔵王中央ロープウェイ(温泉駅): 736.1m・590.9秒=9.8分→ceil10分(もとは20分)
 *   蔵王中央ロープウェイ(温泉駅)→大露天風呂(帰りの最後の歩き): 1051.0m・842.8秒=14.0分→
 *   ceil15分(もとは9分)
 *   バスターミナル→酢川温泉神社は524.8m・419.8秒=7.0分→ceil7分で、もとの7分のまま変更なし
 *
 * これらを直すと、もとの時刻(1か所目9:00始まり)では大露天風呂の出発が17時を越えるため、
 * 1日目の始まりを8:55にした(5分早め。1か所目の時刻は書き出しに具体の時刻がなく
 * 「山形駅からバスで約40分」のみのため、書き出しの文は変更なし。山交バス・蔵王ロープウェイ
 * 山麓線の始発は8:30ごろ(複数の観光サイトで確認。公式の時刻表は道具で読めなかった)なので、
 * 8:55着は無理のない範囲)。帰りのロープウェイは、鳥兜駅に15:15着のため、15:20発の下りに
 * 乗る(待ち5分+乗車ceil8分=13分。公式の20分おきに合い、待ちが5分以上ある)。
 *
 * 区間: 蔵王ロープウェイ→バスターミナル walk10→walk11。酢川温泉神社→蔵王中央ロープウェイ
 * walk20→walk10。蔵王中央ロープウェイ→ドッコ沼 walk8→walk16(ロープウェイの乗車は滞在に
 * 含め、増やさない)。ドッコ沼→大露天風呂 walk8+other8+walk9→walk16+other13(待ち時間を
 * 含む)+walk15。
 *
 * 時刻: 蔵王ロープウェイ8:55(滞在140、もと9:00から5分早め)→バスターミナルで昼食11:26
 *   (滞在60)→酢川温泉神社12:33(滞在25)→蔵王中央ロープウェイ13:08(滞在60)→ドッコ沼14:24
 *   (滞在35)→蔵王温泉大露天風呂15:43(滞在60)→16:43出発(決まりの15:00〜17:00の内)。
 *
 * 季節: このしおりはspringのみで、ロープウェイの運行期間(4〜10月)の中に収まる(法務2 12/2確認)。
 *
 * メモの書き出し・結びを新しい並びに合わせる。本文の中身(事実の説明)は変えない。
 * 説明文には1日目の内部の区間の記載がないため変更しない。
 *
 * 使い方(admin-site): npm run prod -- npx tsx prisma/fix-followup-ca4cf898.ts [--commit]
 */
import { prisma } from "../src/lib/prisma";
import { setDaySpotOrder } from "./lib/spot-order";

const COMMIT = process.argv.includes("--commit");

const ITINERARY_ID_PREFIX = "ca4cf898";
const DAY1_ID = "e0bba595-adb5-4248-9871-7784c0081127";
const ROPEWAY1 = "968899eb-580e-46ca-a7a6-8d341f043a9f";
const LUNCH = "13dc14fa-7721-44e0-8106-546644bed11c";
const SUKAWA = "60106501-9953-4f4e-9730-9429999ebe44";
const ROPEWAY2 = "6ba430ab-22f8-4e7f-a9bd-66f4002701f0";
const DOKKONUMA = "1c00b974-df5e-47bf-86f9-0b7fabd569da";
const ONSEN = "ea494c05-b11a-4c88-a87f-d5e2e1358c1f";

const t = (h: number, m: number) => new Date(Date.UTC(1970, 0, 1, h, m));
const hm = (d: Date | null) => (d ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : "-");

type Leg = { mode: "walk" | "car" | "other"; min: number; line?: string };
const legsCreate = (legs: Leg[]) => legs.map((l, i) => ({ orderNo: i + 1, transitMode: l.mode, transitDurationMin: l.min, transitLine: l.line ?? null }));
const timeLegs = (h: number, m: number, stay: number, legs: Leg[]) => ({
  visitTime: t(h, m),
  stayDurationMin: stay,
  transitLegs: { deleteMany: {}, ...(legs.length ? { create: legsCreate(legs) } : {}) },
});

const MEMO: Record<string, string> = {
  [LUNCH]:
    "蔵王ロープウェイから歩いて11分ほど、お昼は蔵王温泉バスターミナル周辺で食事をとりましょう。蔵王温泉の中心にあるターミナルで、周辺には食堂やお土産店が集まっています。山歩きの後の体を休めながら、ゆっくりと食事を楽しみましょう。お腹を満たしたら、歩いて酢川温泉神社へ向かいましょう。",
  [ROPEWAY2]:
    "酢川温泉神社から歩いて10分ほど、次に訪れるのは蔵王中央ロープウェイです。温泉駅から鳥兜駅まで、蔵王ロープウェイとは別のもう一つのロープウェイで空中散歩を楽しめます。鳥兜駅の展望台からは、蔵王温泉の町並みを見下ろしながら、新緑に覆われた山並みを一望できます。先ほど訪れた蔵王ロープウェイとは違う角度から、蔵王の自然を眺めてみましょう。見学を終えたら、鳥兜駅から鳥兜山展望台を経由して、歩いて約16分でドッコ沼へ向かいましょう。",
  [DOKKONUMA]:
    "蔵王中央ロープウェイの鳥兜駅から、鳥兜山展望台を経由して歩いて約16分、次に訪れるのはドッコ沼です。密教の法具「独鈷(とっこ)」に似た形をしていることが名の由来と伝えられる、神秘的な沼です。沼のほとりには蔵王大権現が祀られ、蔵王地蔵尊・蔵王大黒天とあわせて「蔵王三神」と呼ばれています。新緑に囲まれた沼の水面を眺めながら、静かな時間を過ごしましょう。蔵王大権現が祀られている場所なので、静かに、敬意をもってお参りしましょう。山の中を歩く際は、鈴を鳴らすなどして物音を立て、決められた道を歩き、クマに出会ったときは静かにその場を離れましょう。見学を終えたら、歩いて鳥兜駅へ戻り、蔵王中央ロープウェイで待ち時間を含めておよそ13分かけて温泉駅まで下りて、蔵王温泉大露天風呂へ向かいましょう。",
  [ONSEN]:
    "ドッコ沼から鳥兜駅へ歩いて戻り、蔵王中央ロープウェイで待ち時間を含めておよそ13分かけて温泉駅まで下りて、歩いておよそ15分、旅の最後に訪れるのは蔵王温泉大露天風呂です。開湯1900年ちかいと伝えられる蔵王温泉の中で、渓流沿いに自然の巨石を組んだ湯船が広がる、開放的な造りのこの露天風呂は、一度に200人ほどが入れるといわれる広さを誇り、上流側が女湯、下流側が男湯に分かれています。強い酸性の硫黄泉が、川のせせらぎを聞きながらの湯あみを引き立てます。新緑に包まれた森の中で過ごす、この季節ならではの贅沢なひとときです。ほかの入浴客を撮影しない、長湯を避ける、水分をとるなど、マナーに気をつけて利用しましょう。なお、積雪期にあたる12月から4月中旬ごろまでは冬期閉鎖となるため、この時期を外れたグリーンシーズンに訪れましょう。空中散歩と開放的な露天風呂で、蔵王の自然を存分に味わいましょう。湯あみを終えたら、バスで山形駅へ戻り、グリーンシーズンの蔵王を巡る日帰り旅を締めくくりましょう。",
};

type Plan = { id: string; h: number; m: number; stay: number; legs: Leg[] }[];
const DAY1: Plan = [
  { id: ROPEWAY1, h: 8, m: 55, stay: 140, legs: [] },
  { id: LUNCH, h: 11, m: 26, stay: 60, legs: [{ mode: "walk", min: 11 }] },
  { id: SUKAWA, h: 12, m: 33, stay: 25, legs: [{ mode: "walk", min: 7 }] },
  { id: ROPEWAY2, h: 13, m: 8, stay: 60, legs: [{ mode: "walk", min: 10 }] },
  { id: DOKKONUMA, h: 14, m: 24, stay: 35, legs: [{ mode: "walk", min: 16 }] },
  { id: ONSEN, h: 15, m: 43, stay: 60, legs: [{ mode: "walk", min: 16 }, { mode: "other", min: 13, line: "蔵王中央ロープウェイ" }, { mode: "walk", min: 15 }] },
];

async function main() {
  const matches = await prisma.$queryRaw<{ id: string }[]>`SELECT id FROM itinerary WHERE id::text LIKE ${ITINERARY_ID_PREFIX + "%"}`;
  if (matches.length !== 1) throw new Error(`該当${matches.length}件`);
  const itineraryId = matches[0].id;

  const day = await prisma.day.findUniqueOrThrow({
    where: { id: DAY1_ID },
    include: { spots: { orderBy: { orderNo: "asc" }, include: { transitLegs: { orderBy: { orderNo: "asc" } } } } },
  });
  if (day.itineraryId !== itineraryId) throw new Error("itineraryIdが想定と違います");
  const expectedIds = [ROPEWAY1, LUNCH, SUKAWA, ROPEWAY2, DOKKONUMA, ONSEN];
  if (day.spots.map((s) => s.id).join() !== expectedIds.join()) throw new Error(`1日目の構成が想定と違います: ${day.spots.map((s) => s.id).join()}`);

  const byId = new Map(day.spots.map((s) => [s.id, s]));
  console.log("=== もとの並び ===");
  for (const s of day.spots) {
    console.log(`[orderNo=${s.orderNo}] ${s.name}  visitTime=${hm(s.visitTime)} stay=${s.stayDurationMin} legs=${s.transitLegs.map((l) => l.transitMode + l.transitDurationMin + (l.transitLine ? `(${l.transitLine})` : "")).join("+") || "-"}`);
  }

  console.log("\n=== 直したあとの並び ===");
  let prevEnd = -1;
  for (const p of DAY1) {
    const s = byId.get(p.id)!;
    const st = p.h * 60 + p.m;
    const legMin = p.legs.reduce((a, l) => a + l.min, 0);
    console.log(
      `${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")}-${String(Math.floor((st + p.stay) / 60)).padStart(2, "0")}:${String((st + p.stay) % 60).padStart(2, "0")} ${p.legs.map((l) => l.mode + l.min + (l.line ? `(${l.line})` : "")).join("+") || "-"}${prevEnd < 0 ? "" : ` (前から${st - prevEnd}分・移動${legMin}分${st - prevEnd !== legMin ? " ⚠不一致" : ""})`} ${s.name}（もと orderNo=${s.orderNo} ${hm(s.visitTime)} 滞在${s.stayDurationMin}）${s.stayDurationMin !== p.stay ? " ⚠滞在が変わっている" : ""}`
    );
    prevEnd = st + p.stay;
  }

  console.log("\n=== 直したメモ ===");
  for (const [id, m] of Object.entries(MEMO)) console.log(`■ ${byId.get(id)!.name}\n${m}\n`);

  for (const w of ["ください", "おすすめ", "よいでしょう"]) {
    for (const [id, m] of Object.entries(MEMO)) if (m.includes(w)) console.log(`⚠ ${byId.get(id)!.name}: 「${w}」があります`);
  }

  if (!COMMIT) {
    console.log("\n確認モードです。--commit で書き込みます。");
    return;
  }

  const items = DAY1.map((p) => ({
    id: p.id,
    data: { ...timeLegs(p.h, p.m, p.stay, p.legs), ...(MEMO[p.id] !== undefined ? { memo: MEMO[p.id] } : {}) },
  }));
  await prisma.$transaction(async (tx) => {
    await setDaySpotOrder(DAY1_ID, items as never, { tx });
  });
  console.log("\n書き込みました。");
}

main()
  .catch((e) => {
    console.error("エラー:", e?.code, e?.message?.slice(0, 600));
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
