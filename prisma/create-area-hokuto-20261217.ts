/**
 * 企画運営の指示(2026-12-17、春のしおり地域ページ案への返信)により、
 * (1) 新しいエリア「北杜」(山梨県)を作り、公開済み3本を結び付ける
 * (2) 「奥びわ湖 余呉湖の八重桜・賤ヶ岳・木之本地蔵院」を、既存エリア「長浜」(滋賀県)に結び付ける
 * の2つをまとめて行う(企画運営「③…合わせて、本番に対して確認モードで動かし」)。
 *
 * 北杜は、作成と同時に公開済み3本が揃うため(itinerary-rules.md 481「新しいエリアは3本
 * そろってから公開する」)、slug="hokuto" を付けてまとめページも開く。長浜は既存エリア
 * (slug=nagahama、紹介文あり)にリンクを追加するのみで、紹介文は変更しない。
 *
 * 紹介文(北杜)は、docs/content/itinerary-rules.md 482(100〜200字)・
 * docs/legal/20261026-area-description-check.md(言い切り・お金・ご利益を避ける)に
 * 合わせて作成し、法務の確認を受けたもの。事実の出典は docs/content/20261217-spring-area-proposal.md
 * の「北杜」節を参照。
 *
 * 実行方法:
 *   確認モード: npx tsx prisma/create-area-hokuto-20261217.ts
 *   登録モード: npx tsx prisma/create-area-hokuto-20261217.ts --commit
 * 本番に対して行うときは、先頭に npm run prod -- を付ける。
 */
import { prisma } from "../src/lib/prisma";
import { OFFICIAL_ACCOUNT_ID } from "./lib/plan-c-config";

const COMMIT = process.argv.includes("--commit");

const HOKUTO_ITINERARY_IDS = [
  "db362f6a-e13d-48be-b8d3-96a1d0bb8e79", // 清里と神代桜 山高神代桜・清泉寮・平山郁夫シルクロード美術館
  "c388dd32-60a5-410e-a1f0-8d96d7a5cabb", // 神代桜とわに塚の桜 山高神代桜・わに塚の桜・新府城跡
  "aa8012b1-340c-49d0-b871-83081b7d0e4f", // 白州と尾白川渓谷 尾白川渓谷・台ヶ原宿・大滝湧水公園
];

const HOKUTO_DESCRIPTION =
  "北杜市を中心に、甲斐駒ヶ岳（南アルプス）と八ヶ岳にはさまれたエリア。日本三大桜の一つとされる山高神代桜や、となりの韮崎市のわに塚の桜など、一本桜の名所が点在し、清里高原では清泉寮をはじめとする牧場の風景も楽しめます。名水百選に選ばれた尾白川が流れる尾白川渓谷や、甲州街道の宿場町・台ヶ原宿も見どころです。小淵沢駅や韮崎駅からレンタカーでめぐるのが便利です。";

const YOGO_ITINERARY_ID = "20c4bf43-53cb-4ca9-bea8-dbf4bcc8f6f2"; // 奥びわ湖 余呉湖の八重桜・賤ヶ岳・木之本地蔵院
const NAGAHAMA_AREA_ID = "9aa09102-7731-40a5-9117-c69f44955b4b"; // 長浜(滋賀県)

function descLen(s: string) {
  return [...s].length;
}

async function checkItinerary(id: string, expectedPrefectureId: string) {
  const it = await prisma.itinerary.findUniqueOrThrow({
    where: { id },
    select: { title: true, status: true, primaryAreaId: true, isCopy: true, plannerAccountId: true },
  });
  if (it.status !== "published") throw new Error(`${id}「${it.title}」は公開済みではありません(今は${it.status})`);
  if (it.primaryAreaId !== expectedPrefectureId) throw new Error(`${id}「${it.title}」の都道府県が一致しません`);
  if (it.isCopy) throw new Error(`${id}「${it.title}」はコピーしたしおりです`);
  if (it.plannerAccountId !== OFFICIAL_ACCOUNT_ID) throw new Error(`${id}「${it.title}」は運営アカウントのしおりではありません`);
  return it;
}

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 登録モード ===" : "=== 確認モード(書き込みなし) ===");

  if (descLen(HOKUTO_DESCRIPTION) < 100 || descLen(HOKUTO_DESCRIPTION) > 200) {
    throw new Error(`紹介文が100〜200字の範囲外です(${descLen(HOKUTO_DESCRIPTION)}字)`);
  }
  console.log(`\n[紹介文] ${descLen(HOKUTO_DESCRIPTION)}字: ${HOKUTO_DESCRIPTION}`);

  // --- (1) 北杜 ---
  const yamanashi = await prisma.area.findFirstOrThrow({ where: { name: "山梨県", level: "prefecture" } });
  console.log("\n[1] 北杜(山梨県, parentId=" + yamanashi.id + ")");

  const checkedHokuto = [];
  for (const id of HOKUTO_ITINERARY_IDS) {
    const it = await checkItinerary(id, yamanashi.id);
    console.log(`  - ${id.slice(0, 8)} ${it.title}`);
    checkedHokuto.push({ id, title: it.title });
  }

  const existingHokuto = await prisma.area.findFirst({ where: { name: "北杜", level: "area", parentId: yamanashi.id } });
  if (existingHokuto) {
    console.log(`  [既存] 北杜エリアは既にあります: ${existingHokuto.id} slug=${existingHokuto.slug ?? "(なし)"}`);
  } else {
    const maxOrder = await prisma.area.aggregate({ where: { parentId: yamanashi.id }, _max: { displayOrder: true } });
    const displayOrder = (maxOrder._max.displayOrder ?? -1) + 1;
    console.log(`  [新規作成予定] name=北杜 level=area parentId=${yamanashi.id} slug=hokuto displayOrder=${displayOrder}`);
  }

  const hokutoAreaIdForLinkCheck = existingHokuto?.id;
  const existingHokutoLinks = hokutoAreaIdForLinkCheck
    ? await prisma.itineraryArea.findMany({ where: { areaId: hokutoAreaIdForLinkCheck, itineraryId: { in: HOKUTO_ITINERARY_IDS } }, select: { itineraryId: true } })
    : [];
  const alreadyLinkedHokuto = new Set(existingHokutoLinks.map((l) => l.itineraryId));
  const toLinkHokuto = checkedHokuto.filter((c) => !alreadyLinkedHokuto.has(c.id));
  console.log(`  結び付ける予定: ${toLinkHokuto.length}本(すでに結び付いている: ${alreadyLinkedHokuto.size}本)`);

  // --- (2) 余呉湖 → 長浜 ---
  console.log("\n[2] 余呉湖 → 長浜(" + NAGAHAMA_AREA_ID + ")");
  const nagahama = await prisma.area.findUniqueOrThrow({ where: { id: NAGAHAMA_AREA_ID }, select: { name: true, parentId: true, slug: true } });
  const shiga = await prisma.area.findUniqueOrThrow({ where: { id: nagahama.parentId! }, select: { id: true, name: true } });
  if (shiga.name !== "滋賀県") throw new Error(`長浜の親が滋賀県ではありません(${shiga.name})`);
  const yogo = await checkItinerary(YOGO_ITINERARY_ID, shiga.id);
  console.log(`  - ${YOGO_ITINERARY_ID.slice(0, 8)} ${yogo.title}`);
  const existingYogoLink = await prisma.itineraryArea.findUnique({
    where: { itineraryId_areaId: { itineraryId: YOGO_ITINERARY_ID, areaId: NAGAHAMA_AREA_ID } },
  });
  const linkYogo = !existingYogoLink;
  console.log(linkYogo ? "  結び付ける予定: 1本" : "  [OK] 既にリンク済みです。何もしません");

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    await prisma.$disconnect();
    return;
  }

  await prisma.$transaction(async (tx) => {
    let hokutoAreaId: string;
    if (existingHokuto) {
      hokutoAreaId = existingHokuto.id;
    } else {
      const maxOrder = await tx.area.aggregate({ where: { parentId: yamanashi.id }, _max: { displayOrder: true } });
      const displayOrder = (maxOrder._max.displayOrder ?? -1) + 1;
      const created = await tx.area.create({
        data: { name: "北杜", level: "area", parentId: yamanashi.id, slug: "hokuto", description: HOKUTO_DESCRIPTION, displayOrder },
      });
      console.log(`[1] 作成しました: ${created.id}`);
      hokutoAreaId = created.id;
    }
    if (toLinkHokuto.length > 0) {
      await tx.itineraryArea.createMany({ data: toLinkHokuto.map((c) => ({ itineraryId: c.id, areaId: hokutoAreaId })), skipDuplicates: true });
      console.log(`[1] 結び付けました: ${toLinkHokuto.length}本`);
    }
    if (linkYogo) {
      await tx.itineraryArea.create({ data: { itineraryId: YOGO_ITINERARY_ID, areaId: NAGAHAMA_AREA_ID } });
      console.log("[2] 結び付けました: 1本");
    }
  });

  console.log("\n→ 登録しました");
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error("エラー:", e?.message ?? e);
  process.exitCode = 1;
  return prisma.$disconnect();
});
