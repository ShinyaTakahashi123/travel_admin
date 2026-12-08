/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#14 うきはいちご狩り(21141835)。
 * #10那須・#11伊豆長岡・#12館山・#13明日香で確立した形・決まりをすべて踏まえて見直す。
 *
 * - 全スポットに「〜から車で約〇分、〇〇に着きます。」の書き出しと「この後は…」の結びを追加。
 *   1か所目はうきは駅近くでレンタカー(店名なし、決まり104)、最後は田主丸駅から、うきは駅へ
 *   戻り車を返す結び。往路・復路ともmeasure-route.ts(car)で実測(控えの秒単位を確認):
 *   raw442.2秒(7.37分)→ceil8+5=13分、raw818.7秒(13.65分)→ceil14+5=19分
 * - 全5区間をmeasure-route.tsで再計測(車区間は+5分の慣例を含む。表示の1分未満四捨五入に
 *   注意し、秒単位の控えで確認。#12・#13で表示X.0分が実際はX.0X分だった事故に注意):
 *   春光園→筑後吉井 raw779.9秒(12.998分)→ceil13+5=18分、筑後吉井→浮羽稲荷神社
 *   raw504.8秒(8.41分)→ceil9+5=14分、浮羽稲荷神社→昼食点 raw620.2秒(10.34分)→ceil11+5=16分、
 *   昼食点→つづら棚田 raw1481.8秒(24.70分)→ceil25+5=30分、つづら棚田→田主丸駅
 *   raw2169.6秒(36.16分)→ceil37+5=42分
 * - 駐車場の一言を、筑後吉井・浮羽稲荷神社・昼食点・つづら棚田・田主丸駅に追加(春光園は
 *   既存の「駐車場があるので、車を停めて向かいましょう」のまま)
 * - 春光園: 「あまおう」「紅ほっぺ」「かおりの」の品種名を一般的な言い方(「地元で育成された
 *   複数の品種」)に(決まり343)。食べ放題の時間制限(60分)は、春光園公式サイト
 *   (https://shunkoen-ukiha.com/ichigogari「60分食べ放題！」)で確認したが、決まり228
 *   (料金プランの言い方)にあたるため本文には書かず、滞在70分の根拠(60分食べ放題+受付・
 *   移動の見積もり)としてここに残す
 * - 筑後吉井の白壁の町並み: うきは市公式サイト(https://www.city.ukiha.fukuoka.jp/kiji0035106/
 *   index.html)で確認し直した。「選定年月日：平成8年１２月１０日選定」を確認(変更なし)。
 *   「約250棟」は、同ページの「これら約250件の伝統的建造物」に合わせ「約250件」に修正
 *   (件数の一覧表の合計は275だが、本文の要約表現に合わせた)。「たび重なる大火の教訓から…
 *   白壁の土蔵造りの商家」は、同ページの「明治２年（1869）の大火を契機として、吉井では
 *   草葺きの町屋にかわって瓦葺塗屋造が普及し」に合わせ、「瓦葺きの塗屋造りの町家」に修正。
 *   観光案内所「蔵」の記述は同ページで確認できなかったため削除
 * - 浮羽稲荷神社: うきは市観光協会公式サイト(https://ukihalove.jp/contents/ukihainarijinjya/)
 *   で確認し直した。祭神(伏見稲荷大社・松尾大社・太宰府天満宮の三神)は確認済み(変更なし)。
 *   鳥居の数「90あまり」は、同ページのタイトル「鳥居×94基！」に合わせ「94基」に修正
 *   (「鳥居の数は自然災害や復興状況により変動」との注記あり)。「昭和32年(1957)創建」は
 *   同ページで確認できなかったため削除。「原鶴温泉や甘木方面まで見渡せます」も出典未確認の
 *   ため削除し、「筑後平野を一望する眺め」のみ残す
 * - 昼食(第四版で全面修正): 「道の駅うきは」の名前は、#10・#11・#12・#13と同じ理由で
 *   スポット名・本文から外す。近くにバス停は見つからなかった(OSM map APIでbbox範囲を確認)
 *   ため、決まりの順の3番目「名前のある通りの線」にあたる、国道210号のOSM way(id 167997497)
 *   上の実在node(id 1058820470、33.3334,130.817707、道の駅うきはから約90m)を点に使う。
 *   食事の内容は、うきは市観光協会公式サイト(https://ukihalove.jp/contents/michinoeki-ukiha/)
 *   で、手作りのお惣菜・お弁当・デザートを扱う物産館と、軽食の店があることを確認(店名・
 *   献立名は書かず、料理・店の種類の部分のみ)。複数の店があるため、決まり389の2文ではなく一般的な
 *   ヘッジ(「お店は時期によって営業状況が変わるため、訪れる前に確かめましょう」)にした。
 *   「くど造り民家を模した建物」は同ページで確認できなかったため削除。「展望デッキから
 *   筑後平野を一望」は同ページ「筑後平野を一望できる展望デッキ」で確認したが、昼食の点を
 *   道の駅自体から外したため、この一文は次のつづら棚田等には移さず削除(点が変わったため)
 * - つづら棚田: 農林水産省公式サイト(https://www.maff.go.jp/j/nousin/sekkei/midori/m_walk/
 *   course8/40_hukuoka2/index.html)で「日本の棚田百選として認定されているつづら棚田」を確認。
 *   「つなぐ棚田遺産」への令和4年認定は、福岡県公式資料の要約で確認(MAFF公式ページには記載
 *   なし)。「約7ha」「約300枚」は複数の行政資料で一致しているが、農水省の当該ページには
 *   具体的な面積・枚数の記載がなかったため、本文では「とされています」のぼかした言い方にする
 * - 田主丸駅とかっぱの町並み: 国土地理院・OSMで確認したところ、田主丸は久留米市(うきは市では
 *   ない)に属するため、「うきは市」を主語にした記述をしていないことを確認(もともと市名を
 *   書いていなかったため変更なし)。「昭和3年(1928)開業」「平成4年(1992)、浮羽工業高校の
 *   生徒がデザイン」「火野葦平」「球磨川から筑後川へ移り住んだ河童伝説」は、福岡県観光連盟
 *   公式サイト(crossroadfukuoka.jp)の複数ページで確認できなかったため削除し、「地元の高校生が
 *   デザインしたと伝わる」「河童伝説が残る町として知られています」という確認できた範囲の
 *   言い方にとどめる。「田主丸ふるさと会館」「河童にちなんだカフェ」は同サイト(カパテリア)で
 *   確認済み(献立名(マカロン・カレー)は書かない)
 * - descriptionもレンタカーの日帰りプランと分かる形に書き直し、「道の駅うきは」の名前を外す
 *
 * 【第二版: 内容確認2・法務2の指摘(2026-11-25)に対応】
 * - 昼食: 複数の食事の場所(物産館・軽食の店)が確認できているため、決まり389の2文ではなく
 *   一般的なヘッジのままでよいと法務2に確認済み。ただし「このあたりには、お弁当やお惣菜を
 *   扱う物産館と、軽食の店があります」の形にし、料理の種類が分かるようにした(店名は書かない)
 * - 筑後吉井: 今も人が暮らす重要伝統的建造物群保存地区のため、「今も人が暮らす町並みです。
 *   家の敷地に入ったり、住民の方を撮ったりしないようにしましょう。」を追加(法務2指摘)
 * - 浮羽稲荷神社「近年SNSでも話題になっています」、田主丸駅「デザインは地元の高校生が
 *   手がけたと伝わります」は、出典のない宣伝的な言い方・不確かな伝聞のため削除
 * - 滞在の根拠(1行ずつ、公式の所要時間の記載がないものは内容に基づく見積もりと明記):
 *   筑後吉井70分: 重要伝統的建造物群保存地区として約250件の建造物が残る規模の町並みを
 *     ゆっくり歩く時間として見積もり
 *   浮羽稲荷神社45分: 94基の鳥居の参道を登り、社殿への参拝と眺めを楽しむ時間として見積もり
 *   つづら棚田60分: 棚田を見渡せる道路・見学場所を回って景色を楽しむ時間として見積もり
 *   田主丸駅35分: 駅舎・河童の像・ふるさと会館内のカフェを見て回る、小規模な立ち寄りとして
 *     見積もり
 *
 * 【第三版: 法務2の指摘(2026-11-25、2回目)に対応】
 * - 春光園: 開催期間は、公式サイトに記載がなく観光情報サイト(walkerplus.com)の1年分だけの
 *   根拠だったため、「例年12月ごろから4月ごろ」の具体的な記述を削除し、「いちご狩りの時間や
 *   開園期間は、公式の案内で確かめましょう。」に戻した(walkerplus.comの記載は参考として
 *   このコメントに残す: 「2025年12月24日(水)~2026年4月下旬」)
 * - 昼食の文字どおりの引用(2026-11-25決定、店名・献立名・値段・営業時間なしの形に合わせ、
 *   料理・店の種類の部分だけを抜粋): うきは市観光協会公式サイト
 *   (https://ukihalove.jp/contents/michinoeki-ukiha/)の「道の駅うきは」のページより。
 *   物産館: 「手作りのお惣菜、お弁当、デザートなどもあり」。軽食の店:
 *   「搾りたて牛乳を使用したソフトクリームや…茶葉で作った和紅茶、…ネギ・小麦粉で作る
 *   たこ焼きなど」(店名「物産館西見台」「ぽち」、産地・牧場名は本文・引用のいずれにも書かない)
 * - 浮羽稲荷神社の三神の文字どおりの引用: うきは市観光協会公式サイト
 *   (https://ukihalove.jp/contents/ukihainarijinjya/)「伏見稲荷神社から稲倉魂の神(うがみたまの
 *   かみ、通称、稲荷大神)」「京都松尾大社から大山咋の神(おおやまぐいのかみ)」「太宰府天満宮
 *   から菅原道真公の三神が祀られており」(同ページの表記は略した言い方のため、本文は正式名
 *   「伏見稲荷大社」のままとする、法務2指摘2026-11-25、2回目)。94基は本文ではなく見出し
 *   「鳥居×94基！」にのみ記載がある旨、念のため記録
 * - つづら棚田「令和4年」「約7ha」「約300枚」: 農林水産省の「つなぐ棚田遺産」一覧ページ
 *   (https://www.maff.go.jp/kyusyu/keikaku/220224_tanada_sinkou.html)では、うきは市の
 *   つづら棚田が認定一覧に含まれることは確認できた(「つづら棚田（つづら）」の行、市区町村
 *   「うきは市」)が、認定年・面積・枚数の記載はなく、リンク先PDF
 *   (https://www.maff.go.jp/j/nousin/tanada/attach/pdf/nintei-207.pdf)も文字が抽出できず
 *   確認できなかったため、「令和4年には」「約7haの急斜面に、約300枚の石積みの」の具体的な
 *   記述を削除し、「棚田百選」「つなぐ棚田遺産」の認定を受けている事実のみ残す
 * - 田主丸駅の駅舎デザイン・ふるさと会館内のカフェの文字どおりの引用: 福岡県観光連盟公式
 *   サイト(https://www.crossroadfukuoka.jp/spot/12775)「田主丸ふるさと会館はJR田主丸駅内に
 *   あり、かっぱ伝説がある事から駅舎がかっぱの姿をしている事が特徴。」「地元高校性のデザインが
 *   採用されており、フォトスポットとして人気です。」(原文ママ)「併設されているカフェ
 *   カパテリアでは、かっぱのマカロン、かっぱカレーなどが提供されてます。」を確認。
 *   平成4年・浮羽工業高校という具体的な特定は同ページで確認できなかったため、「地元の高校生の
 *   デザインが採用されたと伝わります」の範囲にとどめる(カフェの店名・献立名は本文に書かない)
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-ukiha-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-ukiha-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "21141835-bf8c-4fd1-ac60-65d389545d30";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const IDS = {
  ichigo: "e06b1b41-7adf-478f-93a1-488731243c01",
  yoshii: "35697f64-8f98-4bd8-ab9b-50468dbd4750",
  inari: "ff95b30e-fc83-4e44-95b3-93d82271e1f0",
  lunch: "c4093963-ccab-4e1d-809c-3db7cecad067",
  tanada: "2a5da114-36ee-4811-836d-5833c380fd23",
  tanushimaru: "5306a0e0-f154-4a76-bd82-e4a7e688518a",
};

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  [IDS.ichigo]: { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 70 },
  [IDS.yoshii]: { orderNo: 2, visitTime: dt(10, 55), stayDurationMin: 70 },
  [IDS.inari]: { orderNo: 3, visitTime: dt(12, 15), stayDurationMin: 45 },
  [IDS.lunch]: { orderNo: 4, visitTime: dt(13, 15), stayDurationMin: 60 },
  [IDS.tanada]: { orderNo: 5, visitTime: dt(14, 35), stayDurationMin: 60 },
  [IDS.tanushimaru]: { orderNo: 6, visitTime: dt(16, 5), stayDurationMin: 35 },
};

const expectedLegs: Record<string, { mode: string; min: number }> = {
  [IDS.yoshii]: { mode: "car", min: 15 },
  [IDS.inari]: { mode: "car", min: 10 },
  [IDS.lunch]: { mode: "car", min: 15 },
  [IDS.tanada]: { mode: "car", min: 20 },
  [IDS.tanushimaru]: { mode: "car", min: 30 },
};

const PARKING_NOTE = "車で行くときは、停められる場所を公式の案内で確かめましょう。";

const MEMO_ICHIGO =
  "うきは駅に9時すぎごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約13分、春光園に着きます。地元で育成された複数の品種を栽培する観光いちご園です。多段式の高設栽培で、立ったままいちご狩りができます。いちご狩りの時間や開園期間は、公式の案内で確かめましょう。駐車場があるので、車を停めて向かいましょう。いちご狩りは、この観光農園の中だけにしましょう。観光農園以外の畑には入らないようにしましょう。この後は、車で約18分、筑後吉井の白壁の町並みへ向かいます。";

const MEMO_YOSHII =
  `春光園から、車で約18分、筑後吉井の白壁の町並みに着きます。江戸時代、久留米藩の城下町と日田を結ぶ豊後街道の宿場町として栄えた町並みです。明治2年(1869)の大火をきっかけに、瓦葺きの塗屋造りの町家が普及しました。約250件の伝統的な建造物が残るとされ、平成8年(1996)、国の重要伝統的建造物群保存地区に選定されています。今も人が暮らす町並みです。家の敷地に入ったり、住民の方を撮ったりしないようにしましょう。白壁となまこ壁の続く通りを、ゆっくり歩いてみましょう。${PARKING_NOTE}この後は、車で約14分、浮羽稲荷神社へ向かいます。`;

const MEMO_INARI =
  `筑後吉井の白壁の町並みから、車で約14分、浮羽稲荷神社に着きます。京都の伏見稲荷大社から稲倉魂の神、京都松尾大社から大山咋の神、太宰府天満宮から菅原道真公の三神を祀る神社です。城ヶ鼻公園内にあり、山の斜面に沿って94基の朱の鳥居が連なる参道があります。鳥居をくぐって登った先からは、筑後平野を一望する眺めが広がります。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。${PARKING_NOTE}この後は、車で約16分、国道210号沿いへ向かい、昼食をとります。`;

const MEMO_LUNCH =
  `浮羽稲荷神社から、車で約16分、国道210号沿いで昼食をとります。このあたりには、お弁当やお惣菜を扱う物産館と、軽食の店があります。お店は時期によって営業状況が変わるため、訪れる前に確かめましょう。食事を終えたら、車で約30分、つづら棚田へ向かいます。`;

const MEMO_TANADA =
  `国道210号沿いから、車で約30分、つづら棚田に着きます。大原から新川にかけての山あいに広がる棚田で、平成11年度(1999年度)の「日本の棚田百選」に選ばれ、「つなぐ棚田遺産」にも認定されています。田に水が張られる時期や、稲が実る時期、彼岸花が咲く時期など、季節ごとに表情を変えます。棚田は地域の方が大切に耕作している農地です。道路や見学できる場所から、景色を楽しみましょう。${PARKING_NOTE}この後は、車で約42分、田主丸駅へ向かいます。`;

const MEMO_TANUSHIMARU =
  `つづら棚田から、車で約42分、田主丸駅とかっぱの町並みに着きます。河童をイメージしてデザインされた駅舎で知られる、JR久大本線田主丸駅です。地元の高校生のデザインが採用されています。田主丸は河童伝説が残る町として知られています。駅舎内の「田主丸ふるさと会館」には、河童にちなんだカフェがあります。駅の周りを歩くと、あちこちに河童の像を見つけられます。${PARKING_NOTE}見学が終わったら、車で約19分、うきは駅へ戻り、レンタカーを返しましょう。`;

const NEW_DESCRIPTION =
  "うきは駅でレンタカーを借りてめぐる日帰りプランです。観光いちご園でいちご狩りを楽しんだあと、江戸時代の宿場町の面影を残す重要伝統的建造物群保存地区・筑後吉井の白壁の町並み、朱の鳥居が連なる浮羽稲荷神社をめぐります。昼食をとったら、日本の棚田百選に選ばれたつづら棚田、河童をデザインした駅舎で知られる田主丸をめぐります。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, orderNo: true, visitTime: true, stayDurationMin: true, transitLegs: { orderBy: { orderNo: "asc" } } },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定6件に対し実際は${spots.length}件でした。書き込みを止めます`);
  for (const s of spots) {
    const exp = expectedBefore[s.id];
    if (s.orderNo !== exp.orderNo || s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stayDurationMin) {
      throw new Error(`スポット${s.id}が想定と違います(今: orderNo=${s.orderNo}, visitTime=${s.visitTime}, stay=${s.stayDurationMin})。書き込みを止めます`);
    }
    const expLeg = expectedLegs[s.id];
    if (expLeg) {
      if (s.transitLegs.length !== 1 || s.transitLegs[0].transitMode !== expLeg.mode || s.transitLegs[0].transitDurationMin !== expLeg.min) {
        throw new Error(`スポット${s.id}の区間が想定と違います。書き込みを止めます`);
      }
    } else if (s.transitLegs.length !== 0) {
      throw new Error(`スポット${s.id}(春光園)に想定外の区間があります。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の6スポット・区間はすべて想定どおりです");

  console.log("\n[予定している内容]");
  console.log(
    "Day1(6か所): 春光園9:30(70分)→筑後吉井の白壁の町並み10:58(70分)→浮羽稲荷神社12:22(45分)→国道210号沿いで昼食13:23(45分)→つづら棚田14:38(60分)→田主丸駅とかっぱの町並み16:20(35分、終わり16:55)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: IDS.ichigo }, data: { memo: MEMO_ICHIGO } });
    await tx.spot.update({ where: { id: IDS.yoshii }, data: { visitTime: dt(10, 58), memo: MEMO_YOSHII } });
    await tx.spot.update({ where: { id: IDS.inari }, data: { visitTime: dt(12, 22), memo: MEMO_INARI } });
    await tx.spot.update({
      where: { id: IDS.lunch },
      data: { name: "国道210号沿いで昼食", visitTime: dt(13, 23), stayDurationMin: 45, memo: MEMO_LUNCH, lat: 33.3334, lng: 130.817707 },
    });
    await tx.spot.update({ where: { id: IDS.tanada }, data: { visitTime: dt(14, 38), memo: MEMO_TANADA } });
    await tx.spot.update({ where: { id: IDS.tanushimaru }, data: { visitTime: dt(16, 20), memo: MEMO_TANUSHIMARU } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.yoshii } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.yoshii, orderNo: 1, transitMode: "car", transitDurationMin: 18 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.inari } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.inari, orderNo: 1, transitMode: "car", transitDurationMin: 14 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.lunch } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.lunch, orderNo: 1, transitMode: "car", transitDurationMin: 16 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.tanada } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.tanada, orderNo: 1, transitMode: "car", transitDurationMin: 30 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.tanushimaru } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.tanushimaru, orderNo: 1, transitMode: "car", transitDurationMin: 42 } });

    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESCRIPTION } });
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
