/**
 * 春の特集3つを新しく作る(docs/specs/20261213-spring-features.md、
 * docs/content/20261214-spring-features-final.md 17bee72c)。
 * ユーザーの決定(企画運営の画面、2026-12-14 0時台)、法務・内容確認1の両OK(同じ版)を受けて実施。
 * 新しいしおりは作らず、既存の公開しおりだけで構成する。
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/feature-spring-20261214.ts
 *   本登録     : npm run prod -- npx tsx prisma/feature-spring-20261214.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const commit = process.argv.includes("--commit");

const RELATED_LINKS = [
  { href: "/theme/sakura", label: "桜・花見のモデルコース・旅のしおり" },
  { href: "/tabi-shiori", label: "旅のしおりを作る・印刷する" },
];

type Item = { id: string; caption: string };
type NewFeature = {
  title: string;
  slug: string;
  description: string;
  lead: string;
  displayFromMonth: number;
  displayToMonth: number;
  items: Item[];
};

const NEW_FEATURES: NewFeature[] = [
  {
    title: "桜の名所をめぐるモデルコース15選 日帰り・1泊2日の旅のしおり",
    slug: "sakura-meisho",
    description:
      "桜の名所として知られる公園・並木・古城をめぐる日帰り・1泊2日の旅のしおりをまとめました。見頃の時期は年によって変わります。",
    lead:
      "桜の名所として知られる公園や並木、城跡をめぐるモデルコースをまとめました。開花や見頃の時期は年によって変わるため、お出かけ前に各施設・自治体の公式の案内で確かめることをおすすめします。日帰りで行ける近場のプランから、1泊2日でゆっくりめぐるプランまであります。",
    displayFromMonth: 1,
    displayToMonth: 4,
    items: [
      { id: "0d3ae277-170b-4e8a-a5ed-54b2034287a0", caption: "「一目千本」で知られる桜の名所・吉野山を、高城山展望台や金峯山寺など山全体でめぐる日帰りプランです。" },
      { id: "f7a287a4-c4b6-47a9-8c18-0346797b4b3f", caption: "中目黒の桜で知られる目黒川沿いを歩き、目黒天空庭園や目黒不動尊もめぐる日帰りプランです。" },
      { id: "b2a067e9-a1ad-40ae-9d41-b68f9b7138c1", caption: "桜の名所の足羽山公園から、約2.2km続く足羽川の桜並木を歩き、鯖江の桜とつつじの西山公園にも足をのばす日帰りプランです。" },
      { id: "c10810bd-7737-4403-a98b-d1e852c8d138", caption: "桧木内川堤の約2kmの桜並木と、シダレザクラの武家屋敷通りをめぐる、桜の季節の角館日帰りプランです。" },
      { id: "be2a1527-f28c-40d4-9ed5-1b3aefd98cca", caption: "松前公園の桜と城下の寺町をめぐるレンタカーの日帰りプランです。松前公園では例年4月下旬ごろから桜が咲く時期を迎えますが、年によって変わります。" },
      { id: "c388dd32-60a5-410e-a1f0-8d96d7a5cabb", caption: "山高神代桜とわに塚の桜、ふたつの一本桜を訪ねる、韮崎発のレンタカー日帰りプランです。" },
      { id: "f91aef65-b606-4d9e-9ce3-dcfc5b2c19a2", caption: "桜が咲く上田城跡公園と博物館で真田の城を知り、宿場町の柳町も歩く日帰りプランです。" },
      { id: "951c2df1-ebe9-45ad-b7f5-10861186d161", caption: "東北で唯一とされる現存天守を持つ弘前城と、桜の名所として知られる弘前公園をめぐる日帰りプランです。" },
      { id: "1766f8c2-8d00-4dd7-b89d-578f9a4295b5", caption: "盛岡城跡公園の石垣と、岩の割れ目から伸びる石割桜をめぐり、盛岡名物のわんこそばも楽しむ日帰りプランです。" },
      { id: "0d86de79-d869-4906-9bbd-55f534a66241", caption: "万座毛やブセナの海をめぐり、桜の名所・名護城跡の展望台まで足をのばす、沖縄本島のレンタカー日帰りプランです。" },
      { id: "07071626-a46e-4c41-9a09-e5c02505e405", caption: "三浦海岸駅から線路沿いの河津桜の道を歩き、三崎の港町や城ケ島公園もめぐる日帰りプランです。" },
      { id: "e8927e1c-6138-4102-b06f-d041ab191b68", caption: "石鎚山麓の信仰にふれたあと、加茂川沿いの桜の名所・武丈公園をめぐる日帰りプランです。" },
      { id: "55b54dce-3c63-4e62-b3c7-bf046d449f0f", caption: "現存12天守で唯一の山城とされる備中松山城から、桜と柳の並木が続く紺屋川筋まで、高梁の城下町を歩く日帰りプランです。" },
      { id: "7e9e96ad-3761-4c11-b9ca-9a0d9eede7aa", caption: "三春の滝桜と城跡を訪ね、福島市の花見山公園まで足をのばす、花のころの1泊2日プランです。" },
      { id: "cbce1d33-d225-4eeb-b803-d67b9f02d0d1", caption: "米沢の上杉神社や城跡と、赤湯温泉の千本桜の公園をめぐる、桜のころの1泊2日プランです。桜の見ごろは例年4月中旬から下旬ごろで、年によって変わります。" },
    ],
  },
  {
    title: "春の日帰りモデルコース10選 梅・芝桜・藤・つつじ・新緑の旅のしおり",
    slug: "spring-daytrip-flowers",
    description:
      "梅・芝桜・藤・つつじ・新緑など、春の花と新緑が楽しめる日帰りモデルコースをまとめました。見頃は年によって変わります。",
    lead:
      "梅や芝桜、藤、つつじ、渓谷の新緑など、春ならではの景色が楽しめる日帰りのモデルコースをまとめました。花の見頃や新緑の時期は年によって変わりますので、お出かけ前に各施設の公式サイトで確かめることをおすすめします。",
    displayFromMonth: 2,
    displayToMonth: 5,
    items: [
      { id: "92a02406-a0f0-4720-a1aa-6012cb6a1928", caption: "日本三名園のひとつに数えられる偕楽園を、梅の名所として知られる季節に歩き、水戸城跡や常磐神社もめぐる日帰りプランです。" },
      { id: "f39d3e76-d71d-4b45-a8bb-bcee007b1265", caption: "大藤や白藤のトンネルなど藤の花を楽しみ、となりの栗田美術館や足利の町もめぐる日帰りプランです。" },
      { id: "087e2a1b-997a-4b28-80ec-ad7bc10a363b", caption: "笠間稲荷神社や笠間日動美術館をめぐり、石岡市の広いバラ園へ向かう、歴史と花を味わう日帰りプランです。" },
      { id: "7c32856d-87b9-465d-bd0c-8c3747032d79", caption: "武甲山のふもとの羊山公園で芝桜の丘を歩き、秩父札所の寺や秩父神社もめぐる日帰りプランです。" },
      { id: "47932517-caa8-42ad-a104-55405bbdebb2", caption: "館林城跡や田山花袋記念文学館をめぐり、城沼のほとりのつつじが岡公園で古いつつじの木々を訪ねる日帰りプランです。" },
      { id: "e5a1d6d6-d292-4616-a9b4-34e3db44302f", caption: "春は桜とチューリップの庭が見どころの花の公園を歩き、遊覧船やロープウェイで浜名湖をめぐる日帰りプランです。" },
      { id: "71a0b7a7-1495-4f60-9ba6-90ad9d3e6355", caption: "信夫山のふもとの美術館や、阿武隈川を背にした邸宅を訪ねたあと、花見山公園を歩く日帰りプランです。見ごろは例年3月下旬から4月下旬ごろですが、年によって変わります。" },
      { id: "0c237404-68b3-458c-bd13-edf7f6a0c6f4", caption: "「東北の耶馬渓」とも呼ばれる抱返り渓谷で、新緑の中を回顧の滝まで歩くレンタカーの日帰りプランです。" },
      { id: "79f54318-346f-4cd9-8e21-c26c4f044c1c", caption: "石ヶ戸から雲井の滝、銚子大滝へと、新緑の渓流沿いの遊歩道を歩き、蔦沼まで足をのばす日帰りプランです。" },
      { id: "ca4cf898-7e26-4db6-89da-0d1af4d45c81", caption: "新緑や高山植物が広がる蔵王ロープウェイの空中散歩と、大露天風呂を楽しむ日帰りプランです。" },
    ],
  },
  {
    title: "ゴールデンウィークに行きたい モデルコース7選 1泊2日の旅のしおり",
    slug: "gw-1night2days",
    description:
      "ゴールデンウィークの旅行先に、新緑や花、桜が楽しめる1泊2日のモデルコースをまとめました。",
    lead:
      "ゴールデンウィークのおでかけ先に、新緑や花、桜が楽しめる1泊2日のモデルコースをまとめました。花や新緑、桜の見頃は年によって変わりますので、お出かけ前に各施設の公式の案内で確かめることをおすすめします。",
    displayFromMonth: 3,
    displayToMonth: 5,
    items: [
      { id: "43d3f547-91a7-407f-8e80-c52a09458501", caption: "宇治の世界遺産と伏見の情緒、伏見稲荷大社の千本鳥居を、新緑の季節にめぐる1泊2日プランです。" },
      { id: "bb9c4e59-3518-4a44-9e66-3544ddfc3b45", caption: "那須平成の森で森林浴を楽しみ、那須フラワーワールドで花畑を満喫する、高原リゾートの1泊2日プランです。" },
      { id: "41bfdd73-5a4e-43d2-9876-60cc4ae1d758", caption: "柳川の掘割の川下りと、八女市の黒木の大藤をめぐる、福岡県南部の1泊2日プランです。" },
      { id: "344b0e98-7ff9-43b2-9761-48173f95ff21", caption: "ゴールデンウィークのおでかけに、弘前公園の桜(見頃の時期は年によって変わります)と、ねぷたを一年じゅう展示する津軽藩ねぷた村をめぐる1泊2日プランです。" },
      { id: "b7f38e2f-129c-43ae-9313-9fe104e78005", caption: "ゴールデンウィークのおでかけに、盛岡の城下町歩きと小岩井農場を組み合わせた1泊2日プランです。石割桜や桜山神社にも立ち寄ります。" },
      { id: "cd4c9aac-aaac-4a2e-a178-4281c5bdd854", caption: "ゴールデンウィークのおでかけに、白石川堤の桜並木と船岡城址公園、白石城をめぐる宮城県南部の1泊2日プランです。" },
      { id: "65b00b13-8d20-4ac5-94c1-ccd8d798db67", caption: "ゴールデンウィークのおでかけに、松前城や江差の古い町並み、上ノ国の勝山館跡をめぐる、レンタカーの1泊2日プランです。松前公園では例年4月下旬ごろから桜が咲く時期を迎えますが、年によって変わります。" },
    ],
  },
];

async function main() {
  console.log(commit ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  for (const f of NEW_FEATURES) {
    const dup = await prisma.feature.findUnique({ where: { slug: f.slug } });
    if (dup) throw new Error(`slug "${f.slug}" はすでに使われています(${dup.id})`);
    for (const item of f.items) await prisma.itinerary.findUniqueOrThrow({ where: { id: item.id } });
    console.log(`\n[新規] ${f.title}`);
    console.log(`  slug=${f.slug} from=${f.displayFromMonth} to=${f.displayToMonth} items=${f.items.length}`);
  }

  if (!commit) return console.log("\n確認モードです。前提の確認OK。--commit で書き込みます。");

  await prisma.$transaction(async (tx) => {
    for (const f of NEW_FEATURES) {
      const feature = await tx.feature.create({
        data: {
          title: f.title,
          slug: f.slug,
          description: f.description,
          lead: f.lead,
          status: "published",
          publishedAt: new Date(),
          displayFromMonth: f.displayFromMonth,
          displayToMonth: f.displayToMonth,
          items: {
            create: f.items.map((item, i) => ({ itineraryId: item.id, caption: item.caption, displayOrder: i })),
          },
          related: {
            create: RELATED_LINKS.map((link, i) => ({ href: link.href, label: link.label, displayOrder: i })),
          },
        },
      });
      console.log(`作成: ${feature.title} (${feature.id})`);
    }
  });
  console.log("書き込みました。");
}

main().finally(() => prisma.$disconnect());
