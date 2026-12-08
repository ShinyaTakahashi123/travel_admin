/**
 * category="water" の見直し(企画運営relay 2026-11-25 11:4xごろJST、ユーザー指示「水辺の種類の87件を直して」)。
 * 対象は docs/content/20261125-placemaster-water-review.md(8d399ed8)の「直す案」87件のうち、
 * 内容確認2指摘(2026-11-25)で等々力渓谷公園(09e9152c...)を外した86件。categoryだけを直し、
 * ほかの列(名前・住所・座標など)は変えない。
 * ユーザー了承範囲外の5件(上湯・川原湯共同浴場・小野川沿いの町並み・山中湖花の都公園・
 * 田沢湖クニマス未来館・由良川橋梁)は対象外。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-water-category.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-water-category.ts --commit
 */
import { prisma } from "../src/lib/prisma";
import * as fs from "fs";
import * as path from "path";

const COMMIT = process.argv.includes("--commit");

const TARGETS: { id: string; newCategory: string }[] = [
  { id: "ee29b880-75fe-4aae-bedb-720bfe374e57", newCategory: "museum" }, // びわ湖大津館
  { id: "d7d9ed15-03ff-485b-bfb4-fbfbbe212bf9", newCategory: "park" }, // りんどう湖ファミリー牧場
  { id: "a804fba4-d120-4db9-a3b8-26633443f0bc", newCategory: "onsen" }, // 三朝川 河原風呂
  { id: "d98d9553-3755-47e8-9d19-31cf91e1c2cb", newCategory: "museum" }, // 二川宿本陣資料館
  { id: "ac14d8be-f422-415f-a7c0-3791db3fab1d", newCategory: "townscape" }, // 伊万里駅前・伊万里川沿いの町なか
  { id: "ba73a4d6-0487-4e1b-8aee-465cdd7da56c", newCategory: "view" }, // 伊良湖岬灯台
  { id: "0f6237de-cc15-469d-9d38-736446ef2677", newCategory: "park" }, // 佐渡西三川ゴールドパーク
  { id: "eb7bc4ee-b1da-4159-b484-bfceea7f5594", newCategory: "townscape" }, // 加茂川沿いの白壁土蔵
  { id: "81fe627f-bf4e-4038-ae1e-f1eb0a1198a1", newCategory: "other" }, // 十和田湖観光交流センター「ぷらっと」
  { id: "694b24bb-2ed5-4fdb-b4b2-fdf66ce31491", newCategory: "other" }, // 十和田湖観光交流センターぷらっと
  { id: "d40924e5-90ef-45c1-8ef8-64d5dd472bf0", newCategory: "townscape" }, // 吉良川の町並み
  { id: "28d622c6-7752-456a-a582-385b811e6af8", newCategory: "view" }, // 品川燈台
  { id: "66ceccb9-cd52-47d6-a759-ac4cf9d86d54", newCategory: "gourmet" }, // 唐船峡で昼食
  { id: "87726218-ea23-4047-ae34-d7bb477b1b44", newCategory: "museum" }, // 四万十川学遊館あきついお
  { id: "e52cc747-344f-4150-8783-41cfb084d171", newCategory: "view" }, // 四万十川橋
  { id: "b62c5313-750d-4728-a01e-c55b4e3e3efc", newCategory: "onsen" }, // 大滝乃湯
  { id: "e2c0d276-81e9-40cc-9f56-b34f125f9df9", newCategory: "onsen" }, // 大滝温泉遊湯館
  { id: "e206e225-5500-471b-a2b2-d4d9443beffa", newCategory: "townscape" }, // 大谿川の柳並木
  { id: "e66b2bb5-f70b-4f62-b0e7-9c91f9399e5d", newCategory: "townscape" }, // 川反
  { id: "9db4e098-e524-4aa2-9f44-3d9e9925d5df", newCategory: "townscape" }, // 川端通商店街
  { id: "47906d50-535e-4e11-98b9-bdc1e898b0b4", newCategory: "museum" }, // 川越市立博物館
  { id: "1bedf7cc-be4d-43e2-8c91-212d8fc08edc", newCategory: "museum" }, // 川越市立美術館
  { id: "b964ae6b-a4b5-43d6-b75c-4e4ddb8fb284", newCategory: "museum" }, // 徳川ミュージアム
  { id: "39fa8c50-a011-474a-9df5-3a5934f73e40", newCategory: "park" }, // 徳川園
  { id: "55244ea1-7baa-4a7a-b2e5-0312fa5de8c8", newCategory: "temple" }, // 徳川家霊台
  { id: "64becd1b-3acd-4768-9a0f-430edc5e9b1c", newCategory: "other" }, // 徳川慶喜の墓
  { id: "4ab21188-e433-4c7a-bebe-42c0681de42e", newCategory: "museum" }, // 徳川美術館
  { id: "1d99fde8-d088-4068-8937-7ce6634668b1", newCategory: "museum" }, // 成川美術館
  { id: "c2ae9adb-f707-485c-9076-e0f41e06f831", newCategory: "park" }, // 新町川水際公園
  { id: "97e6ccb5-5f54-43fc-bf9c-9f9c4364fee0", newCategory: "museum" }, // 日本郵船氷川丸
  { id: "99235e65-339e-4a18-b272-13f5e4fd0532", newCategory: "museum" }, // 旧滝沢本陣
  { id: "887d863e-1bd4-40a5-96a4-0f341cbba741", newCategory: "museum" }, // 旧相川拘置支所
  { id: "e3da01c8-6863-4cec-af5c-505190382f16", newCategory: "park" }, // 旭川さくらみち
  { id: "4b5c92b5-dabc-448c-b44e-76548ed159a3", newCategory: "museum" }, // 昇仙峡 影絵の森美術館
  { id: "c462b3ef-3f36-4b5f-b9df-7db97d6daac1", newCategory: "townscape" }, // 昇仙峡 水晶街道
  { id: "074906bd-eeae-447c-a92a-473f62a76bba", newCategory: "mountain" }, // 昇仙峡ロープウェイ
  { id: "c60ad278-b735-4fd9-ab52-c34db561b023", newCategory: "museum" }, // 昇仙峡影絵の森美術館
  { id: "35204901-6d8d-4980-89b6-d29df973938a", newCategory: "museum" }, // 最上川舟役所跡
  { id: "8430e77e-da5f-483c-b5a5-46248f0dce32", newCategory: "view" }, // 来島海峡展望館
  { id: "cce1e5a7-3fa8-4e86-9810-695ed1aa495c", newCategory: "park" }, // 松原川親水公園
  { id: "0df005ce-cd6a-4a2d-8f9b-94a51d6b75bf", newCategory: "park" }, // 桧木内川堤
  { id: "99c975fd-6da7-494e-8004-adba1df105f4", newCategory: "beach" }, // 検見川の浜
  { id: "a6deb1c3-923c-41ae-b27a-deb75b4a6318", newCategory: "shrine" }, // 氷川参道
  { id: "72441ab0-d1e8-4381-9a36-800ba4fe487c", newCategory: "park" }, // 河口湖もみじ回廊
  { id: "ec8baf81-ce85-4755-b100-9d8ce31b51b9", newCategory: "other" }, // 海峡プラザ
  { id: "517d49fa-e8be-46f9-b5b8-94263d8a2f75", newCategory: "museum" }, // 渋川マリン水族館
  { id: "d329da9e-4c78-48ae-a3d1-c6057cb8a15e", newCategory: "onsen" }, // 湯の川温泉
  { id: "b58b50a0-165e-48e9-a132-5b5ef9943565", newCategory: "onsen" }, // 湯の川温泉 足湯「湯巡り舞台」
  { id: "569a074c-cc0f-4ab6-9a26-5f81aa8e46d7", newCategory: "onsen" }, // 湯西川水の郷
  { id: "74ab7e01-0985-497a-88ba-f5218b917237", newCategory: "park" }, // 滝沢公園
  { id: "11cb6423-d7b4-46d4-bf27-1aec689468f2", newCategory: "view" }, // 滝見台
  { id: "40c98dbc-9b2f-40f4-a0ea-978c2d6ab511", newCategory: "view" }, // 犀川大橋
  { id: "751f947a-6891-445e-9366-d32ee7372511", newCategory: "park" }, // 玉川上水緑道
  { id: "743435ae-95d6-4cad-b341-5d1a7926f9e4", newCategory: "townscape" }, // 白川郷
  { id: "e452028b-2723-48dc-80af-e3d20112a73b", newCategory: "onsen" }, // 白川郷の湯
  { id: "ea979306-fe1e-45e0-80b0-0f815249e088", newCategory: "townscape" }, // 白川郷・荻町集落
  { id: "f53d34d6-43e6-4d1c-8862-6f5c36b081c2", newCategory: "townscape" }, // 白川郷荻町合掌造り集落
  { id: "5e7e867f-7bd8-46e0-bf8b-1d5044c2571d", newCategory: "mountain" }, // 白谷雲水峡
  { id: "e70b8b4d-9658-449e-9f89-380fda0a48f7", newCategory: "view" }, // 瞰湖台
  { id: "c3bf06f1-c5f4-483c-9590-94287f640fdb", newCategory: "museum" }, // 石川四高記念文化交流館
  { id: "08e7fee6-dd07-4270-9c0f-50cc28044e72", newCategory: "museum" }, // 石川県九谷焼美術館
  { id: "cd95bf5e-648b-4c96-b89e-1ed2b3ddc1e8", newCategory: "craft" }, // 石川県立伝統産業工芸館
  { id: "8fa5ea42-0fbc-4bb0-ac0e-a72457bf1a72", newCategory: "museum" }, // 石川県立歴史博物館
  { id: "79f490ca-5565-4ea5-b03d-f3db64fc1945", newCategory: "museum" }, // 石川県立美術館
  { id: "d7328634-89f0-4d9f-a3b3-a26e568bf42b", newCategory: "museum" }, // 石川県能登島ガラス美術館
  { id: "ed82eee4-81fd-42c6-8eb6-086e3d4d5d0e", newCategory: "townscape" }, // 祇園白川
  { id: "5cdc5f94-805d-4123-b90c-d1140538585e", newCategory: "other" }, // 神奈川県庁本庁舎
  { id: "2556989c-f5e8-4e22-b834-26ebd247d8ef", newCategory: "museum" }, // 神奈川県立歴史博物館
  { id: "45dbf34d-6056-4bc3-a04d-5735277a5a50", newCategory: "townscape" }, // 紺屋川筋
  { id: "8fa3f957-cb93-4812-a715-587e4c0557ea", newCategory: "park" }, // 荒川彩湖公園
  { id: "defd985c-14b3-47a1-b302-3e0a4f3e012b", newCategory: "museum" }, // 菱川師宣記念館
  { id: "d9340e38-fb05-4a08-a968-2c38ab77b5ad", newCategory: "park" }, // 西川緑道公園
  { id: "f6fee2ad-570f-4136-a697-3aa8f527d9df", newCategory: "townscape" }, // 西湖いやしの里根場
  { id: "4215c594-0c8a-4f80-b1c2-730b9ef334d0", newCategory: "park" }, // 西湖野鳥の森公園
  { id: "eab75ce7-a3e8-47e9-a1e6-5028d9f5a43f", newCategory: "museum" }, // 賀川豊彦記念館
  { id: "74099cda-6481-4bf0-a84b-b99af4691b58", newCategory: "park" }, // 足羽川桜並木
  { id: "9d3eb6f3-708b-463a-a49b-f3f037767c58", newCategory: "other" }, // 道の駅伊良湖クリスタルポルト
  { id: "5788d005-8000-45fb-8599-cf6f9b5d4e3e", newCategory: "other" }, // 道の駅川辺やすらぎの郷
  { id: "88c62479-7bfe-4357-99e0-921687dc9f7a", newCategory: "other" }, // 道の駅白川郷
  { id: "8aeb309e-b7b3-44a7-9682-babf0c8e0c3d", newCategory: "museum" }, // 関門海峡ミュージアム
  { id: "4499848f-591f-4e99-91dc-31052c0d9585", newCategory: "museum" }, // 関門海峡ミュージアム
  { id: "dfa77a5e-5ad8-4cdb-8143-8dde7a1757b8", newCategory: "museum" }, // 香川県立ミュージアム
  { id: "dd38a20c-432c-4029-8a09-5777afc50104", newCategory: "museum" }, // 高千穂峡淡水魚水族館
  { id: "c8a3e4b4-2bf4-40ac-a8cb-1f28acdccb4e", newCategory: "mountain" }, // 鬼怒川温泉ロープウェイ
  { id: "c38d7a87-2e59-45e7-a2d0-a9c50da2518a", newCategory: "museum" }, // 鴨川シーワールド
  { id: "d3f9c0df-c8f9-4a8e-a093-4f8b60705dbd", newCategory: "onsen" }, // 黒川温泉
];

const BACKUP_PATH = path.join(__dirname, "..", "..", "docs", "content", "20261125-placemaster-water-category-backup.json");

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");
  console.log(`対象: ${TARGETS.length}件`);
  if (TARGETS.length !== 86) throw new Error(`対象は86件のはずですが${TARGETS.length}件です。止めます`);

  const ids = TARGETS.map((t) => t.id);
  const rows = await prisma.placeMaster.findMany({
    where: { id: { in: ids } },
    select: { id: true, name: true, category: true },
  });
  if (rows.length !== TARGETS.length) {
    throw new Error(`対象${TARGETS.length}件に対し、実際に見つかったのは${rows.length}件でした。止めます`);
  }
  const byId = new Map(rows.map((r) => [r.id, r]));
  for (const t of TARGETS) {
    const r = byId.get(t.id);
    if (!r) throw new Error(`id=${t.id}が見つかりません。止めます`);
    if (r.category !== "water") throw new Error(`id=${t.id}(${r.name})は今category=${r.category}でwaterではありません。止めます`);
  }
  console.log(`[OK] 対象${TARGETS.length}件すべて今category=water、新しい値は表のとおりです`);

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  // 書き込み前に、元に戻すための記録を残す
  const backup = {
    note: "category=water → 各直す案への変更前の記録(企画運営relay 2026-11-25、ユーザー指示「水辺の種類の87件を直して」。86件分)",
    at: new Date().toISOString(),
    items: TARGETS.map((t) => ({ id: t.id, name: byId.get(t.id)!.name, categoryBefore: "water", categoryAfter: t.newCategory })),
  };
  fs.writeFileSync(BACKUP_PATH, JSON.stringify(backup, null, 2) + "\n", "utf-8");
  console.log(`[記録] ${BACKUP_PATH} に書き込み前の値を保存しました`);

  await prisma.$transaction(
    async (tx) => {
      for (const t of TARGETS) {
        await tx.placeMaster.update({ where: { id: t.id }, data: { category: t.newCategory } });
      }
    },
    { timeout: 15000 },
  );
  console.log(`\n書き込みました(${TARGETS.length}件)。`);
}
main().finally(() => prisma.$disconnect());
