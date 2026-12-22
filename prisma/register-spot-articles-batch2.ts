/**
 * スポット一覧(案B)試作用(docs/specs/20261221-spot-list-b.md)。
 * register-spot-articles.tsと同じ形。法務・法務2・内容確認1・内容確認2の確認が終わった
 * 10本(docs/content/spot-articles/の最新版、企画運営2026-12-22伝達
 * 「スポットの記事10本を、本番に登録して公開してください」)を
 * PlaceMasterArticleに登録する。
 *
 * mdファイルの中身をそのまま自動変換するのではなく、md本文を1行ずつ読んで手で
 * 書き写した(段落・出典URL・出典の名前が一致するよう突き合わせ済み)。
 *
 * 実行モード:
 *   （なし）     … 確認モード。登録前の内容を表示するだけ(DBは変更しない)
 *   --commit    … 登録モード(同じplaceMasterIdの記事が既にあればスキップ)
 */
import { prisma } from "../src/lib/prisma";
import { validateArticleSections, validateOpenedAt, validateTitle, validateLeadText, type ArticleSection } from "./lib/spot-article-schema";

const COMMIT = process.argv.includes("--commit");

type Sample = {
  placeMasterId: string;
  placeName: string;
  title: string;
  leadText: string;
  sections: ArticleSection[];
  status: "draft" | "pending" | "published";
};

const SEEN_AT = "2026-12-22";

const SAMPLES: Sample[] = [
  {
    placeMasterId: "dd10f460-e6aa-470d-b378-4fdeec4a9194",
    placeName: "橘寺",
    title: "聖徳太子が生まれたと伝わる地と二面石",
    leadText:
      "橘寺は、奈良県明日香村にあるお寺です。聖徳太子が生まれた地と伝えられ、太子が建てたという7つの寺のひとつとされます。本尊は「聖徳太子坐像」で、境内には、善悪2つの顔が彫られた「二面石」もあります。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "橘寺は、奈良県明日香村にあるお寺です。創建の年代は分かっていませんが、文献にはじめて登場するのは680年(天武9年)で、聖徳太子が生まれた地といわれ、太子が建てたという7つの寺のひとつとされています。当初は66ものお堂が立ち並ぶ大きな寺で、四天王寺と同じ伽藍の配置を持っていたとされますが、今は江戸時代に建て直された本堂(太子殿)など、わずかなお堂が残るのみです。",
        ],
        sources: [{ url: "https://yamatoji.nara-kankou.or.jp/01shaji/02tera/03east_area/tachibanadera/", seenAt: SEEN_AT, siteName: "奈良県ビジターズビューロー" }],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "寺に伝わる話では、西暦572年、欽明天皇の別宮で橘の宮があったこの地に、天皇の第4皇子である橘豊日命(のちの用明天皇)と、穴穂部間人皇女を父母として、聖徳太子が生まれたと伝えられています。本堂(太子殿)の本尊は、聖徳太子が35歳のときに勝鬘経を説いた姿とされる「聖徳太子坐像」で、国の重要文化財に指定されており、室町時代に作られたと紹介されています。",
        ],
        sources: [
          { url: "https://tachibanadera-asuka.jimdofree.com/", seenAt: SEEN_AT, siteName: "橘寺" },
          { url: "https://yamatoji.nara-kankou.or.jp/01shaji/02tera/03east_area/tachibanadera/", seenAt: SEEN_AT, siteName: "奈良県ビジターズビューロー" },
        ],
      },
      {
        heading: "見どころ",
        paragraphs: [
          "境内には、花崗岩でできた「二面石」があります。高さ約1メートル、長さ約85センチ、幅約52センチの石の表と裏に、善と悪、2つの顔が彫られています。ほかにも「塔心礎」が残っており、3つの副柱の穴を見ることができます。",
        ],
        sources: [
          { url: "https://yamatoji.nara-kankou.or.jp/01shaji/02tera/03east_area/tachibanadera/", seenAt: SEEN_AT, siteName: "奈良県ビジターズビューロー" },
          { url: "https://yamatoji.nara-kankou.or.jp/03history/04stone/03east_area/nimenseki/", seenAt: SEEN_AT, siteName: "奈良県ビジターズビューロー" },
        ],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: ["今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。"],
        sources: [{ url: "https://yamatoji.nara-kankou.or.jp/01shaji/02tera/03east_area/tachibanadera/", seenAt: SEEN_AT, siteName: "奈良県ビジターズビューロー" }],
      },
    ],
  },
  {
    placeMasterId: "87a8d9af-1765-4ed8-8587-c782e3ec1448",
    placeName: "飛鳥寺",
    title: "日本最初とされる本格的なお寺と飛鳥大仏",
    leadText:
      "飛鳥寺は、奈良県明日香村にあるお寺で、596年に蘇我馬子の願いによって、日本で最初の本格的なお寺として完成したとされています。本尊は「飛鳥大仏」の名で親しまれる銅造釈迦如来坐像で、日本最古の仏像とされています。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "飛鳥寺は、奈良県明日香村にあるお寺です。596年(推古4年)に、仏教を保護した蘇我馬子の願いによって、日本で最初の本格的なお寺として完成したとされています。かつては塔を3つの金堂が囲む大きな伽藍を持つ寺で、法興寺・元興寺とも呼ばれていましたが、都が平城京に移ったあと、奈良の地に新しく元興寺が建てられたため、それ以降は本元興寺と呼ばれるようになったとされています。",
        ],
        sources: [
          { url: "https://yamatoji.nara-kankou.or.jp/01shaji/02tera/03east_area/asukadera/", seenAt: SEEN_AT, siteName: "奈良県ビジターズビューロー" },
          { url: "https://www.asuka-park.jp/midokoro/shrine/", seenAt: SEEN_AT, siteName: "国営飛鳥歴史公園" },
        ],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "鎌倉時代に伽藍の多くが焼け、今の本堂は江戸時代に建て直されたものです。本尊は、飛鳥大仏の名で親しまれる銅造釈迦如来坐像で、寺の創建当時、飛鳥時代に作られたと伝えられており、日本最古の仏像とされています。",
        ],
        sources: [{ url: "https://yamatoji.nara-kankou.or.jp/01shaji/02tera/03east_area/asukadera/", seenAt: SEEN_AT, siteName: "奈良県ビジターズビューロー" }],
      },
      {
        heading: "見どころ",
        paragraphs: ["境内には、山部赤人の歌碑があります。"],
        sources: [{ url: "https://yamatoji.nara-kankou.or.jp/01shaji/02tera/03east_area/asukadera/", seenAt: SEEN_AT, siteName: "奈良県ビジターズビューロー" }],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: [
          "飛鳥寺の西側には、蘇我入鹿の首塚と伝わる五輪塔があります。今も祈りが続く場所ですので、境内や五輪塔のまわりでは、静かに、敬意をもって過ごしましょう。",
        ],
        sources: [{ url: "https://yamatoji.nara-kankou.or.jp/01shaji/02tera/03east_area/asukadera/", seenAt: SEEN_AT, siteName: "奈良県ビジターズビューロー" }],
      },
    ],
  },
  {
    placeMasterId: "c85b3b7e-ed39-4b4e-95e1-d475462702f9",
    placeName: "岡寺",
    title: "龍を封じた伝説と日本最大級とされる塑像",
    leadText:
      "岡寺は、奈良県明日香村にあるお寺です。寺に伝わる話では、およそ1300年前に天智天皇の求めで義淵僧正が建てたとされます。本尊は「如意輪観音坐像」で、土で作られた仏像としては日本最大級とされ、西国三十三所の第7番札所にもなっています。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "岡寺は、奈良県明日香村の岡山の中腹に建つお寺です。寺に伝わる話では、およそ1300年前、天智天皇の求めによって義淵僧正が建てたとされます。山号は東光山、院号は真珠院で、正式な寺の名前は龍蓋寺といいます。",
        ],
        sources: [{ url: "https://www.okadera3307.com/about/", seenAt: SEEN_AT, siteName: "岡寺" }],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "寺を建てた義淵僧正は、703年(大宝3年)に日本で最初の僧正になったと紹介されており、728年(神亀5年)に亡くなるまでその務めを25年のあいだ続けたとされています。暴れる龍を、義淵僧正が法力で近くの池に封じ込めて大きな石で蓋をしたという言い伝えがあり、これが「龍蓋寺」という名前の由来になったとされています。龍を封じたと伝わる「龍蓋池」は、今も境内に残っています。",
        ],
        sources: [
          { url: "https://www.okadera3307.com/about/", seenAt: SEEN_AT, siteName: "岡寺" },
          { url: "https://www.okadera3307.com/about/keidai.html", seenAt: SEEN_AT, siteName: "岡寺" },
        ],
      },
      {
        heading: "見どころ",
        paragraphs: [
          "本尊の如意輪観音坐像は、奈良時代に作られたとされる高さ約4.85メートルの塑像で、土で作られた仏像としては日本最大級とされています。両手(二臂)を持つ姿で座っており、この姿の如意輪観音像は、西国三十三所の中でもこの岡寺と石山寺の2つにしかないと紹介されています。境内の仁王門は、1612年(慶長17年)に建てられた国の重要文化財で、四隅に獅子や龍、虎の彫刻があります。春(4月中旬から5月上旬ごろ)にはシャクナゲが咲き、春の大型連休のころには、池にダリア(天竺牡丹)を浮かべる催しがあると紹介されています。天候などで中止・変更になることがあるので、公式の案内で確かめましょう。三重宝塔のまわりや奥の院のあたりでは、紅葉も見られます。",
        ],
        sources: [
          { url: "https://www.okadera3307.com/honzon/", seenAt: SEEN_AT, siteName: "岡寺" },
          { url: "https://www.okadera3307.com/about/keidai.html", seenAt: SEEN_AT, siteName: "岡寺" },
          { url: "https://yamatoji.nara-kankou.or.jp/01shaji/02tera/03east_area/okadera/", seenAt: SEEN_AT, siteName: "奈良県ビジターズビューロー" },
        ],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: ["歩きやすい靴で訪れましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。"],
        sources: [{ url: "https://www.okadera3307.com/about/", seenAt: SEEN_AT, siteName: "岡寺" }],
      },
    ],
  },
  {
    placeMasterId: "2192ba63-d57d-4a02-b2fd-e41008c269ac",
    placeName: "亀石",
    title: "何のためにあるのか謎とされる石造物",
    leadText: "亀石は、奈良県明日香村にある石造物です。亀の顔が彫られた大きな花崗岩で、何のために作られたのかは分かっていないとされています。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: ["亀石は、奈良県明日香村川原にある石造物です。重さ10トンを超える花崗岩に、亀の顔が巧みに彫られています。猿石と同じ系統の素朴な石の彫り物とされています。"],
        sources: [{ url: "https://www.asukabito.or.jp/spot_18.html", seenAt: SEEN_AT, siteName: "古都飛鳥保存財団" }],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "亀石が何のために作られたのかは、今も謎とされています。橘寺か川原寺に関係のある飾り石だったという説、何かの境界を示す石だったという説、仏教が伝わる前の信仰を表したものだという説などがあります。",
        ],
        sources: [{ url: "https://www.asukabito.or.jp/spot_18.html", seenAt: SEEN_AT, siteName: "古都飛鳥保存財団" }],
      },
      {
        heading: "見どころ",
        paragraphs: ["亀が西を向くと、大和国一帯が泥の海に沈むという言い伝えが残っています。"],
        sources: [{ url: "https://www.asukabito.or.jp/spot_18.html", seenAt: SEEN_AT, siteName: "古都飛鳥保存財団" }],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: ["歩きやすい靴で訪れましょう。"],
        sources: [{ url: "https://www.asukabito.or.jp/spot_18.html", seenAt: SEEN_AT, siteName: "古都飛鳥保存財団" }],
      },
    ],
  },
  {
    placeMasterId: "7d823c36-5126-4c73-be69-0af6523b508b",
    placeName: "酒船石遺跡",
    title: "用途に諸説ある石造物群",
    leadText:
      "酒船石遺跡は、奈良県明日香村にある石造物群です。丘の上に、くぼみと溝が彫られた「酒船石」と呼ばれる石が残っており、何に使われていたのかについては、いくつかの説があります。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "酒船石遺跡は、奈良県高市郡明日香村岡にある石造物群です。丘の上に、平らな面に液のたまりと溝のような彫り込みがある「酒船石」と呼ばれる石があります。何のための石かは分かっておらず、酒を搾るための石だったという想像からこの名前がついたと伝わりますが、油を造る施設だった、庭園の施設の一部だったという説もあります。",
        ],
        sources: [{ url: "https://www.asukabito.or.jp/spot_11.html", seenAt: SEEN_AT, siteName: "古都飛鳥保存財団" }],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "この石は、もとはもっと大きな石で、近世に高取城を築くため、割って運び出されたのではないかと言い伝えられています。丘のすそには花崗岩が置かれ、上のほうは、天理市の石上のあたりでとれる砂岩を切って積んだ石垣で囲まれていたことが、発掘調査で分かってきました。これは、日本書紀にある、宮の東の山に石を重ね垣とし、山のような石組みを造ったとする記述にあたると考えられています。",
        ],
        sources: [{ url: "https://www.asukabito.or.jp/spot_11.html", seenAt: SEEN_AT, siteName: "古都飛鳥保存財団" }],
      },
      {
        heading: "見どころ",
        paragraphs: ["丘陵と、亀の形をした石造物がある谷の部分とをあわせて、「酒船石遺跡」と呼ばれています。"],
        sources: [{ url: "https://www.asukabito.or.jp/spot_11.html", seenAt: SEEN_AT, siteName: "古都飛鳥保存財団" }],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: ["歩きやすい靴で訪れましょう。"],
        sources: [{ url: "https://www.asukabito.or.jp/spot_11.html", seenAt: SEEN_AT, siteName: "古都飛鳥保存財団" }],
      },
    ],
  },
  {
    placeMasterId: "1c71e26a-5d91-4b64-8501-365a26ca19a5",
    placeName: "鶴ヶ城",
    title: "赤瓦の天守と、野面積みの石垣",
    leadText:
      "福島県会津若松市にある鶴ヶ城は、至徳元年(1384)に築かれた館を起源とし、文禄2年(1593)に蒲生氏郷が本格的な天守閣を東日本で初めて築いたとされ、「鶴ヶ城」と名づけたと伝わる城です。天守は明治時代に取り壊されたのち、昭和40年(1965)に外観が復元され、2011年(平成23年)には屋根の瓦が幕末のころに使われていたものと同じ赤瓦へと替えられました。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "鶴ヶ城は、本丸のまわりに天守閣や茶室などの建物が集まる城跡です。内堀の内側には、戊辰戦争のころとほぼ変わらない縄張が今も残っています。鶴ヶ城の跡は、昭和9年(1934)に「若松城跡」として国の史跡に指定されました。",
        ],
        sources: [
          { url: "https://www.tsurugajo.com/tsurugajo/park/", seenAt: SEEN_AT, siteName: "一般財団法人 会津若松観光ビューロー" },
          { url: "https://www.tsurugajo.com/tsurugajo/tensyukaku/", seenAt: SEEN_AT, siteName: "一般財団法人 会津若松観光ビューロー" },
        ],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "鶴ヶ城は、至徳元年(1384)に葦名直盛が築いた館・東黒川館を起源とします。文禄2年(1593)には蒲生氏郷が、本格的な天守閣を東日本で初めて築いたとされ、「鶴ヶ城」と名づけたと伝わります。慶長16年(1611)には会津盆地を震源とする地震が起こり、石垣が崩れ天守が傾くなど大きな被害を受けました。その後、加藤嘉明・明成の時代に大規模な改修が行われ、天守は層塔型になりました。",
          "慶応4年(1868)に始まった戊辰戦争では、会津藩が旧幕府側として戦いました。同じ年の8月には戦場が会津に移り、1か月ほどの籠城戦ののち、開城しました。明治7年(1874)までに、石垣を残して建物はすべて取り壊されましたが、昭和9年(1934)に「若松城跡」として国の史跡に指定され、昭和40年(1965)には、明治時代初期の古写真をもとに天守閣の外観が復元されました。その後も、平成3年(1991)には茶室「麟閣」が元あった場所に移されて姿を取り戻し、平成12年(2000)には干飯櫓・南走り長屋が木造で建て直されるなど、城の姿が少しずつ整えられてきました。2011年(平成23年)には、屋根の瓦が幕末のころに使われていたものと同じ赤瓦へと替えられています。",
        ],
        sources: [{ url: "https://www.tsurugajo.com/tsurugajo/tensyukaku/", seenAt: SEEN_AT, siteName: "一般財団法人 会津若松観光ビューロー" }],
      },
      {
        heading: "見どころ",
        paragraphs: [
          "天守台の石垣は、蒲生氏郷の時代に自然石をそのまま積んだ「野面積み」で造られ、ゆるやかな傾斜が地震にも耐える造りといわれます。蒲生氏郷の築城当時に追手口だった側には、高くそびえる石垣(扇の勾配)があり、東日本でも有数の高さといわれます。本丸の外側を囲むV字型の「武者走り」は、昇り降りの階段が張り出さないよう石垣に並行して取り付けられた造りで、全国的にも珍しいとされます。",
          "かつて追手口にかかっていた廊下橋は、名前が示すとおり屋根のある橋だった可能性があるとされ、現在は朱塗りの欄干の橋になっています。北出丸から本丸に通じる太鼓門は、非常のときなどに大きな太鼓を鳴らしたことから名づけられました。本丸の正面玄関にあたる表門(鉄門)は、扉と柱が鉄で覆われていることからその名があります。境内にある茶室「麟閣」は、千利休の子の少庵が会津に身を寄せていたころに建てたと伝わる建物です。",
          "天守の屋根に使われている赤瓦は、北国の寒さや雪に耐えられるよう、保科正之の命により鉄分を多く含む釉薬を用いて会津で開発されたものです。この赤瓦はやがて奥州各地に広まりましたが、今もこの赤瓦をふいた天守を見られるのは、国内では鶴ヶ城だけとされています。",
        ],
        sources: [
          { url: "https://www.tsurugajo.com/tsurugajo/park/", seenAt: SEEN_AT, siteName: "一般財団法人 会津若松観光ビューロー" },
          { url: "https://www.tsurugajo.com/tsurugajo/tensyukaku/", seenAt: SEEN_AT, siteName: "一般財団法人 会津若松観光ビューロー" },
        ],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: ["広い敷地を歩くので、歩きやすい靴で訪れましょう。"],
        sources: [{ url: "https://www.tsurugajo.com/tsurugajo/park/", seenAt: SEEN_AT, siteName: "一般財団法人 会津若松観光ビューロー" }],
      },
    ],
  },
  {
    placeMasterId: "50acc5f5-0e7a-48f2-a53f-56d9b5f02135",
    placeName: "御薬園",
    title: "会津藩の薬草園が今に伝える、借景の大名庭",
    leadText:
      "福島県会津若松市にある「御薬園」は、室町時代に始まったと伝わる庭園です。会津松平家の藩主が薬草園を設け、朝鮮人参の試植をきっかけに「御薬園」と呼ばれるようになりました。今は国の名勝に指定されています。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "御薬園の始まりは室町時代にさかのぼり、当時の会津守護職であった葦名盛久が、霊泉がわき出るこの土地に別荘を設けたことによると伝わります。江戸時代になると、会津松平家二代藩主・保科正経が、疫病対策のための薬草研究を目的に薬草園を設けました。三代藩主・松平正容は朝鮮人参の栽培を試み、民間にも広く栽培を勧めたことから「御薬園」と呼ばれるようになったと伝わります。御薬園の案内では、今も約400種類の薬木薬草が受け継がれているとされています。",
        ],
        sources: [{ url: "https://www.tsurugajo.com/tsurugajo/oyakuen/", seenAt: SEEN_AT, siteName: "御薬園" }],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "今の庭園の姿は、三代正容の時代の1696年、小堀遠州の流れを汲む園匠・目黒浄定と、普請奉行・辰野源左衛門によって、規模を広げ、借景を生かした池泉回遊式に大きく手を加えられたものです。1803年には、家老・田中玄宰が出雲から大量の朝鮮人参の種を買い入れ、会津一円で広く栽培されるようになりました。",
        ],
        sources: [{ url: "https://www.tsurugajo.com/oyakuen/history/", seenAt: SEEN_AT, siteName: "御薬園" }],
      },
      {
        heading: "見どころ",
        paragraphs: [
          "御薬園は、1932年に国の名勝「会津松平氏庭園」に指定され、1953年から一般に公開されています。敷地は約1.7ヘクタール・周囲約540メートルで、池泉回遊式の庭園が広がります。",
        ],
        sources: [
          { url: "https://www.tsurugajo.com/tsurugajo/oyakuen/", seenAt: SEEN_AT, siteName: "御薬園" },
          { url: "https://www.tsurugajo.com/oyakuen/history/", seenAt: SEEN_AT, siteName: "御薬園" },
        ],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: ["園内は池のまわりを歩いてめぐる造りになっており、歩きやすい靴で訪れましょう。"],
        sources: [{ url: "https://www.tsurugajo.com/tsurugajo/oyakuen/", seenAt: SEEN_AT, siteName: "御薬園" }],
      },
    ],
  },
  {
    placeMasterId: "82aac8d5-28de-4ff9-949e-bbecc3044807",
    placeName: "金森赤レンガ倉庫",
    title: "営業倉庫から商業施設へ、赤れんが倉庫群の歩み",
    leadText:
      "北海道函館市の函館港に面して建つ「金森赤レンガ倉庫」は、明治時代の営業倉庫を活かした商業施設です。1887年に渡邉熊四郎が営業倉庫業を始め、1907年の大火で焼けたのち、1909年に不燃性の倉庫として建て直されました。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "金森赤レンガ倉庫は、函館港に面して建つ赤れんがづくりの倉庫群を活かした商業施設です。1887年、渡邉熊四郎が営業倉庫業を始めたのがその起こりで、幾度かの改修を経て今の商業施設の姿になりました。",
        ],
        sources: [{ url: "https://hakodate-kanemori.com/about/history/", seenAt: SEEN_AT, siteName: "金森赤レンガ倉庫" }],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "金森赤レンガ倉庫のはじまりは、渡邉熊四郎という人物にさかのぼります。熊四郎は1840年に大分県豊後竹田に生まれ、1863年に箱館奉行所の船で長崎から箱館に渡りました。1869年には洋物店「金森洋物店」(屋号・森屋)を開業し、1887年には、三菱系の共同運輸会社が日本郵船会社への合併で不要になった倉庫建物・敷地を買い取って、営業倉庫業を始めました。1907年の大火では、金森倉庫も6棟が焼ける被害を受けましたが、すぐに不燃性の倉庫の再建が進められ、1909年に今の倉庫群が完成しました。その後、1988年の改装で商業施設「函館ヒストリープラザ」として生まれ変わり、のちに日本郵船からBAYはこだてを譲り受け、名称が「金森赤レンガ倉庫」に変わりました。",
        ],
        sources: [{ url: "https://hakodate-kanemori.com/about/history/", seenAt: SEEN_AT, siteName: "金森赤レンガ倉庫" }],
      },
      {
        heading: "見どころ",
        paragraphs: [
          "今に残る赤れんがの倉庫群は、1907年の大火で6棟が焼けたのち、1909年に不燃性の倉庫として建て直されたものです。函館港沿いに軒を連ねる姿は、建て直しから100年以上たった今も見ることができます。",
        ],
        sources: [{ url: "https://hakodate-kanemori.com/about/history/", seenAt: SEEN_AT, siteName: "金森赤レンガ倉庫" }],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: ["歩きやすい靴で訪れましょう。"],
        sources: [{ url: "https://hakodate-kanemori.com/about/history/", seenAt: SEEN_AT, siteName: "金森赤レンガ倉庫" }],
      },
    ],
  },
  {
    placeMasterId: "cea7314a-e32c-4001-8a84-48fc5c99ae8e",
    placeName: "東大寺",
    title: "聖武天皇の発願で建立された、大仏を祀る寺",
    leadText:
      "奈良県奈良市にある「東大寺」は、聖武天皇の発願によって743年に大仏造立の詔が出され、752年に開眼供養が行われた寺院です。本尊の盧舎那仏と、それを納める大仏殿は、ともに国宝に指定されています。1998年には「古都奈良の文化財」の一つとして、ユネスコの世界遺産に登録されました。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "東大寺は、奈良時代の聖武天皇の発願によって建立された寺院です。743年に大仏造立の詔が出され、752年には盛大な開眼供養が行われました。本尊は盧舎那仏で、「大仏さま」として親しまれています。",
        ],
        sources: [
          { url: "https://www.todaiji.or.jp/history/narajidai/", seenAt: SEEN_AT, siteName: "東大寺" },
          { url: "https://www.todaiji.or.jp/information/daibutsuden/", seenAt: SEEN_AT, siteName: "東大寺" },
        ],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "東大寺を含む「古都奈良の文化財」は、1998年12月にユネスコの世界遺産として登録されました。構成資産は、東大寺・興福寺・春日大社・春日山原始林・元興寺・薬師寺・唐招提寺・平城宮跡の8資産です。",
        ],
        sources: [{ url: "https://online.bunka.go.jp/special_content/hlink7", seenAt: SEEN_AT, siteName: "文化庁 Bunka Online" }],
      },
      {
        heading: "見どころ",
        paragraphs: [
          "大仏殿と、本尊の盧舎那仏は、ともに国宝に指定されています。今の大仏殿は、高さと奥行きが創建のころのままとされ、世界最大級の木造建造物の一つとされています。",
        ],
        sources: [{ url: "https://www.todaiji.or.jp/information/daibutsuden/", seenAt: SEEN_AT, siteName: "東大寺" }],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: ["歩きやすい靴で訪れましょう。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。"],
        sources: [{ url: "https://www.todaiji.or.jp/information/daibutsuden/", seenAt: SEEN_AT, siteName: "東大寺" }],
      },
    ],
  },
  {
    placeMasterId: "50db0942-bcce-4359-90ae-08ca61078489",
    placeName: "奈良県立万葉文化館",
    title: "万葉集の世界と、飛鳥の遺跡をあわせて伝える施設",
    leadText:
      "奈良県明日香村にある「奈良県立万葉文化館」は、『万葉集』を中心とした古代文化を伝える施設です。2001年に開館し、建設の前に行われた発掘調査で敷地から見つかった出土品は、2026年に国宝に指定されました。",
    status: "draft",
    sections: [
      {
        heading: "どんな所か",
        paragraphs: [
          "奈良県立万葉文化館は、奈良県高市郡明日香村にある文化施設です。『万葉集』は、5世紀ごろから8世紀にかけて詠まれた4,500首あまりを収めた、最も古い歌集とされています。万葉文化館は、こうした万葉集の世界と、明日香村に残る遺跡とをあわせて伝える、総合的な文化施設をめざしています。",
        ],
        sources: [{ url: "https://www.pref.nara.lg.jp/manyo/about/index.html", seenAt: SEEN_AT, siteName: "奈良県立万葉文化館" }],
      },
      {
        heading: "成り立ち・歴史",
        paragraphs: [
          "万葉文化館は、2001年(平成13年)9月15日に明日香村に開館しました。建設にあたって行われた発掘調査では、飛鳥池遺跡から富本銭などの出土品が見つかり、2026年12月7日には、これらの出土品が国宝に指定されました。今も中庭には、見つかった遺跡の一部である飛鳥池工房遺跡が復原されています。",
        ],
        sources: [
          { url: "https://www.pref.nara.lg.jp/n046/p107049.html", seenAt: SEEN_AT, siteName: "奈良県" },
          { url: "https://www.pref.nara.lg.jp/manyo/about/index.html", seenAt: SEEN_AT, siteName: "奈良県立万葉文化館" },
        ],
      },
      {
        heading: "見どころ",
        paragraphs: [
          "1階の日本画展示室には、平山郁夫・加山又造・片岡球子などの画家が、万葉集の歌を題材に描いた「万葉日本画」が所蔵されています。同じく1階の映像ホールでは、所蔵する万葉日本画や万葉歌人についての映像が上映されています。万葉図書・情報室には、多くの蔵書がそろっています。",
        ],
        sources: [{ url: "https://www.pref.nara.lg.jp/manyo/pavilion/first_floor.html", seenAt: SEEN_AT, siteName: "奈良県立万葉文化館" }],
      },
      {
        heading: "行く前に知っておくこと",
        paragraphs: ["館内には展示室のほか、万葉図書・情報室もあるので、時間に余裕をもって訪れましょう。"],
        sources: [{ url: "https://www.pref.nara.lg.jp/manyo/about/index.html", seenAt: SEEN_AT, siteName: "奈良県立万葉文化館" }],
      },
    ],
  },
];

async function main() {
  console.log(COMMIT ? "登録モードで実行します" : "確認モードで実行します（DBには書き込みません）");

  for (const s of SAMPLES) {
    const title = validateTitle(s.title);
    const leadText = validateLeadText(s.leadText);
    const sections = validateArticleSections(s.sections);
    const openedAt = validateOpenedAt(null);

    const place = await prisma.placeMaster.findUnique({
      where: { id: s.placeMasterId },
      select: { id: true, name: true, isMemorial: true },
    });
    if (!place) throw new Error(`placeMasterが見つかりません: ${s.placeMasterId} (${s.placeName})`);
    if (place.name !== s.placeName) {
      throw new Error(`台帳の名前が一致しません: ${s.placeMasterId} 台帳="${place.name}" 期待="${s.placeName}"`);
    }
    if (place.isMemorial) throw new Error(`慰霊の場所には記事を登録できません: ${s.placeMasterId} (${place.name})`);

    const existing = await prisma.placeMasterArticle.findUnique({ where: { placeMasterId: s.placeMasterId } });
    if (existing) {
      console.log(`[スキップ] ${place.name}: 既に記事があります(id=${existing.id})。先に削除してから登録し直してください`);
      continue;
    }

    console.log(`[確認OK] ${place.name}: title="${title}" sections=${sections.length} leadText=${leadText.length}文字`);

    if (!COMMIT) continue;

    const created = await prisma.placeMasterArticle.create({
      data: {
        placeMasterId: s.placeMasterId,
        title,
        leadText,
        sections,
        openedAt,
        status: s.status,
      },
    });
    console.log(`[登録] ${place.name}: id=${created.id}`);
  }

  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
  }
  await prisma.$disconnect();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
