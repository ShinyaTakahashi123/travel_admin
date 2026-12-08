/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#8 関宿・伊賀上野(30eed95e)。
 * 内容確認2・法務2の確認を経て反映予定。
 *
 * [ラウンド1: 事実関係・区間の直し]
 * - 関地蔵院: kankomie.or.jp(三重県観光連盟公式サイト、spot/detail_2974.html)で確認。
 *   重要文化財の3棟は「本堂・鐘楼・愛染堂」で、「鐘楼門」ではなく「鐘楼」が正しいため修正。
 *   「日本最古の地蔵菩薩の石仏」については、「石仏」(石造であること)を裏づける出典が見つからず
 *   「石仏」の語を外して「日本最古の地蔵菩薩像が本尊とされています」に修正
 * - 芭蕉翁記念館の住所を、city.iga.lg.jp(0000005801.html)の表記「上野丸之内117-13」に
 *   合わせて修正(今は117のみ)
 * - 関西本線の柘植駅での乗りかえの要否: JR西日本の区間時刻表(timetable.jr-odekake.net、
 *   関西本線(亀山〜加茂)下り)で、亀山発13:14の列車が関13:21着→柘植13:39着・13:42発→
 *   伊賀上野13:59発と同一列車番号で続くことを確認(乗りかえ不要)
 * - 区間をmeasure-route.tsで再計測し、5区間の分数のずれを修正(高札場→百六里庭等)
 *
 * [ラウンド2: 内容確認2・法務2の指摘を反映]
 * - 昼食(決まり382・386・388): 「道の駅関宿」は昼食の点に使えず、行き先としても10〜15分までの
 *   ため、45分の滞在を15分に短縮(昼食はとらない、売店のみの立ち寄りに)。新しく「関駅のあたりで
 *   昼食」のスポットを追加(orderNo8。点は関駅そのもの、34.8492097,136.3945679。バス停・案内板
 *   が周辺になく、関駅という最有力の地物を採用。店名・写真なし、決まり387/388の出典なし定型文)。
 *   これにより道の駅からの乗り継ぎの説明(電車・タクシー)は新スポットの本文に移す
 * - 1か所目: 路線名を追加(決まり73「JR関西本線の関駅」)、「9時14分ごろ」(列車の時刻に見える)を
 *   「9時すぎ」に変更。あわせて、この先の施設の休館日についてのハッジ文を追加(玉屋・関まちなみ
 *   資料館は、亀山市公式サイトで休館日が同じ(月曜日等)と確認できたが、曜日名は本文に書かない)
 * - 高札場: 「関宿の中心にあたる場所に再現」の出典が見つからず、場所の特定を外して一般的な説明に
 *   修正。あわせて、本文内に残っていた古い分数(4分)を5分に修正(ラウンド1の記載漏れ)
 * - 関神社: 「地域に根づいた神社」の出典が見つからず、一般的な説明(神社であること・場所)のみに
 *   修正
 * - 伊賀上野城: 「藤堂家ゆかりの甲冑や刀剣」のうち「刀剣」の出典が見つからず、kankomie.or.jpの
 *   表現「武具・甲冑や藤堂家の遺品」に合わせて「武具や甲冑」に修正
 * - 旧崇広堂: 「伊賀・大和・山城の藩士の子弟」の地域の列挙は出典が見つからず削除。「休館日や
 *   最新の公開時間は、公式の案内で確かめましょう」の一文を、「帰路につきましょう」より前に移動
 * - タクシー(決まり8)について、当初はWikipediaの大まかな運行頻度を根拠にタクシー案を検討したが、
 *   ラウンド6で取りやめ、伊賀線の実際の時刻表に基づく組み直しに置き換えた(下記ラウンド6参照。
 *   決まり8は「便がない区間だけタクシー可」で、本数が少ない・時間がかかるは理由にならないため)
 * - 松尾芭蕉の「生まれた」表記: city.iga.lg.jp(0000005801.html)で「芭蕉翁は正保元年(1644)、
 *   伊賀市で生まれました。」と、市自身がハッジなしで明言しているため、説明文「松尾芭蕉が生まれた
 *   城下町」は変更なし
 *
 * [ラウンド4: 内容確認2・法務2の再指摘を反映]
 * - 昼食の滞在時間を45分に戻した(決まりで45分が必要、25分には縮められない)。関西本線の関駅発
 *   12:21(timetable.jr-odekake.net/line-timetable/2328、確認日2026-11-24)に間に合わせるため、
 *   関神社等の滞在時間はそのままに、午前(関地蔵院〜道の駅関宿)を20分前倒しして組み直した
 *   (1か所目の「9時すぎ」も、前倒しにより「9時前」に修正)
 * - 昼食の本文に、決まり388の確かめの2文(「出かける日に開いているか、前もって確かめましょう。
 *   開いていないときに備えて、軽い食べものを用意しておくと安心です。」)を戻した。道の駅関宿の
 *   レストランを示す括弧書きは外し、「このあたりには、食事ができる店があります」の形に統一
 * - 本文に時刻(毎時21分ごろ)を直接書かない(決まり227)よう「関西本線は本数が少ないので」に修正。
 *   乗る電車の出典はスクリプトのコメントに記録
 * - 俳聖殿の「国の重要文化財に指定されている」、旧崇広堂の「藤堂高兌」「有造館の支校」を、
 *   法務2が見つけたkankomie.or.jp(spot/detail_3097.html・spot/detail_3161.html)を出典に
 *   復元。旧崇広堂の年は、文化遺産オンライン(heritages/detail/162951)の表記「文政ノ初年」に
 *   合わせ、具体的な西暦(1821)は使わず「文政のはじめに」とした
 *
 * [ラウンド5: 内容確認2の指摘(関駅の朝の電車)・法務2の出典3点を反映]
 * - 関駅に9時前に着くという設定が、実在する電車と合っていなかった。jr-odekake.netの区間時刻表
 *   (関西本線(亀山〜加茂)下り)で、関駅9時台の実在の電車は9:15着(亀山9:09発)のみと確認。これに
 *   合わせると、12:21発の電車に昼食45分を保ったまま間に合わせるには、午前の行程をさらに20分ほど
 *   縮める必要があるため、関神社(10分滞在)への立ち寄りを取りやめ、関まちなみ資料館から道の駅関宿
 *   へ直接向かう形にした(直接の区間はmeasure-route.tsで再計測、歩いて6分)
 * - 昼食の本文「このあたりには、食事ができる店があります」に、道の駅関宿のレストランの出典
 *   (kankomie.or.jp/spot/detail_3965.html「レストランも併設されています」)を踏まえ、「店」を
 *   「レストラン」に修正。道の駅関宿の本文も同じ出典にもとづく
 * - 芭蕉翁記念館「直筆とされる句や、芭蕉にまつわる美術品が展示されています」を、city.iga.lg.jp
 *   (0000005801.html)の引用範囲「翁の真蹟をはじめ近世から現代に至る連歌俳諧に関する資料などが
 *   数多く保存」に合わせ、「芭蕉の真蹟(直筆)をはじめ、連歌や俳諧に関する資料が保存されています」
 *   に修正(「美術品」「展示」は出典にないため削除)
 *
 * [ラウンド6: 企画運営2026-11-24の指示でタクシー(決まり8)をやめ、伊賀線に組み直し]
 * - 決まり8は「バスや鉄道の便がない区間だけタクシー可」で、本数が少い・時間がかかるは理由にならない
 *   (No64柳川・大川と同じ判断)。伊賀線の実際の時刻(伊賀市公式「2026年春改正版伊賀鉄道時刻表」
 *   11〜12ページ、開発作成のpdf-page-png道具で画像化して確認)で組み直した
 * - JR(関西本線)は毎時21分ごろの1本、伊賀線(伊賀上野発)も毎時21分ごろの1本で、JRの乗車時間が
 *   37分固定のため、何時に乗っても伊賀上野駅での乗りかえ待ちはおよそ23分で変わらないことを確認
 *   (始まりを早めても短縮できない)。待ち時間は正直に書き、終わりを16:30〜17:00に収めるため、
 *   だんじり会館(35分)を取りやめ、芭蕉翁記念館から上野天神宮へ直接向かう形にした(直接の区間は
 *   measure-route.tsで再計測、歩いて10分)。終わりは16:34(旧崇広堂を出る時刻)
 * - 乗りかえの待ちは、発車時刻・行き先を書かず「伊賀上野駅で伊賀鉄道に乗りかえます。乗りかえの
 *   待ちが20分あまりあります。」の形で明記(企画運営指示)。帰りの上野市→伊賀上野→JRの乗りかえも
 *   具体的な時刻は書かず「本数が少ないので、帰りの時刻は公式の時刻表で確かめましょう」にとどめた
 * - 上野天神宮の「だんじり会館で見学しただんじりが実際に曳き出される」という、だんじり会館を前提に
 *   した一文は、だんじり会館を取りやめたことにともない削除
 * - 伊賀線の時刻の出典: https://www.city.iga.lg.jp/cmsfiles/contents/0000008/8987/jikokuhyou2026.pdf
 *   (伊賀市公式サイト「2026年春改正版伊賀鉄道時刻表」)の11・12ページ。開発作成の
 *   tools/pdf-page-png(C:\03_ClaudeCode\01_study\tools\pdf-page-png)でPNG画像化して確認した。
 *   画像の保存先(確認用、絶対パス):
 *   C:\Users\Shinya Takahashi\.claude\projects\c--03-ClaudeCode-01-study\
 *   493e8ab8-fbcc-4c80-acd8-8bac16cde999\tool-results\iga-timetable-p11-z3.png (11ページ、拡大版)
 *   同フォルダの iga-timetable-p12.png (12ページ)。11ページの表で伊賀上野発13:21→上野市着13:28
 *   (7分)を確認、12ページの表で伊賀上野発の毎時21分パターン(13:21・14:21等)を確認した
 * - 上野市駅の点: OSM node 413334787(駅、34.7677008,136.1297647。Nominatim検索で確認)。
 *   「上野市駅→伊賀上野城 歩いて6分」「旧崇広堂→上野市駅 歩いて13分」は、この点を使って
 *   measure-route.tsで再計測済み(413m/5.5分→6分、917m/12.3分→13分)
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-sekiyado-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-sekiyado-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "30eed95e-f07a-4b4d-baab-e760aaff0394";
const DAY_ID = "d1436de4-eb50-4d7a-96e9-f8d3f2593528";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  "b0156fdd-62d5-4e29-9225-e2e999340d94": { orderNo: 1, visitTime: dt(9, 27), stayDurationMin: 25 }, // 関地蔵院
  "ac8f5602-f72c-47eb-9f5b-915476eb7f10": { orderNo: 2, visitTime: dt(9, 58), stayDurationMin: 20 }, // 関宿旅籠玉屋歴史資料館
  "9c8431db-cca4-4bf8-a72a-46e79edaffa8": { orderNo: 3, visitTime: dt(10, 19), stayDurationMin: 10 }, // 高札場
  "b5dc9580-5ced-46cc-9052-aa6f4614e96c": { orderNo: 4, visitTime: dt(10, 33), stayDurationMin: 10 }, // 百六里庭・眺関亭
  "cba28c09-0e77-4eaa-8751-6ce03458c427": { orderNo: 5, visitTime: dt(10, 45), stayDurationMin: 20 }, // 関まちなみ資料館
  "ecc82813-fc5a-46c0-99e7-fc413d7ece20": { orderNo: 6, visitTime: dt(11, 11), stayDurationMin: 10 }, // 関神社
  "643235f0-ec5e-4f15-8c2e-390c5da3a9a6": { orderNo: 7, visitTime: dt(11, 31), stayDurationMin: 45 }, // 道の駅関宿
  "d1977c39-a2c8-4271-b745-599d160e62ba": { orderNo: 8, visitTime: dt(13, 6), stayDurationMin: 50 }, // 伊賀上野城
  "628b1658-cc71-4e1b-b03e-984cc9f38fcf": { orderNo: 9, visitTime: dt(14, 4), stayDurationMin: 20 }, // 芭蕉翁記念館
  "20374411-3e28-4595-9ef3-2485604688a2": { orderNo: 10, visitTime: dt(14, 27), stayDurationMin: 35 }, // だんじり会館
  "49e46da2-5324-4d79-9cb0-f0ea58b69169": { orderNo: 11, visitTime: dt(15, 9), stayDurationMin: 20 }, // 上野天神宮
  "6cbfe64b-53dc-4dd6-97b4-84901cbb56c7": { orderNo: 12, visitTime: dt(15, 33), stayDurationMin: 15 }, // 寺町
  "99dd1b96-7918-4392-900e-e12f32e2a567": { orderNo: 13, visitTime: dt(16, 10), stayDurationMin: 30 }, // 旧崇広堂
};

const SEKIJIZOIN =
  "JR関西本線の関駅に9時すぎに着いたら、駅から東海道をたどって歩いておよそ13分、関地蔵院に着きます。奈良時代の天平13年(741)の創建と伝わる古刹で、本堂・鐘楼・愛染堂の3棟が国の重要文化財に指定されています。「関の地蔵」と呼ばれています。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。この先に訪ねる施設には、休館日がちがうものがいくつかあります。開く日や時間は、それぞれの公式の案内で確かめましょう。見学を終えたら、徒歩でおよそ6分、関宿旅籠玉屋歴史資料館へ向かいましょう。";

const TAMAYA =
  "関地蔵院から歩いておよそ6分、関宿旅籠玉屋歴史資料館に着きます。江戸時代の関宿で実際に旅籠(はたご)を営んでいた「玉屋」の建物を活かした資料館です。昔の道具や資料が残されていて、東海道を行き交った旅人の暮らしぶりを感じられます。見学を終えたら、徒歩でおよそ1分、高札場へ向かいましょう。";

const TAKASATSUBA =
  "関宿旅籠玉屋歴史資料館から歩いておよそ1分、高札場に着きます。江戸時代に幕府や藩からのお触れを掲示した場所で、今も当時の様子を伝えるために再現されています。見学を終えたら、徒歩でおよそ5分、百六里庭・眺関亭へ向かいましょう。";

const HYAKUROKURITEI =
  "高札場から歩いておよそ5分、百六里庭・眺関亭に着きます。関宿が江戸から106里の地点にあったことにちなんで整備された、町並みの中のポケットパークです。2階建ての眺関亭に上がると、瓦屋根が連なる関宿の町並みを見渡せます。ひと休みしたら、徒歩でおよそ3分、関まちなみ資料館へ向かいましょう。";

const MACHINAMI_SHIRYOKAN =
  "百六里庭・眺関亭から歩いておよそ3分、関まちなみ資料館に着きます。関宿の典型的な町家建築を使った資料館です。見学を終えたら、徒歩でおよそ6分、道の駅関宿へ向かいましょう。";

const MICHINOEKI_SEKIJUKU =
  // 内容確認2の指摘(2026-11-24): 関神社に立ち寄ると、12:21発の電車に昼食45分のまま間に合わない
  // (jr-odekake.netの区間時刻表で、関9時台の下り電車は9:15着、関地蔵院9:28着が現実的な始発となる
  // ため)。関神社(10分滞在)を取りやめ、関まちなみ資料館から道の駅関宿へ直接向かう形にした
  "関まちなみ資料館から歩いておよそ6分、道の駅関宿に着きます。東海道関宿の入り口にある道の駅で、レストランと売店があります。見学を終えたら、歩いておよそ3分、関駅のあたりで昼食にしましょう。";

const LUNCH_SEKIEKI =
  // 乗る電車の出典: timetable.jr-odekake.net/line-timetable/2328(関西本線(亀山〜加茂)下り区間時刻表)、
  // 関駅発12:21(確認日2026-11-24)。伊賀線の乗りかえの出典: 伊賀市公式「2026年春改正版伊賀鉄道
  // 時刻表」11〜12ページ(伊賀上野発、毎時21分ごろ)。JR37分(伊賀上野12:58着)→伊賀線13:21発への
  // 乗りかえ待ちはおよそ23分(毎時の時刻表が固定の関係上、電車の時間を変えても短縮できないことを
  // 確認済み。企画運営2026-11-24の指示により、待ち時間は正直に書き、行き先を1つ減らして調整する)
  "道の駅関宿から歩いておよそ3分、関駅のあたりで昼食にしましょう。このあたりには、食事ができるレストランがあります。出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。昼食を終えたら、午後は電車で伊賀上野へ移動します。関西本線は本数が少ないので、駅で電車を待ち、およそ4分。乗車時間はおよそ37分です(柘植駅には3分停車しますが、同じ列車のまま伊賀上野へ向かうため、乗りかえはありません)。最新の発車時刻は、公式の案内で確かめましょう。伊賀上野駅で伊賀鉄道に乗りかえます。乗りかえの待ちが20分あまりあります。";

const IGAUENOJO =
  "伊賀上野駅から伊賀鉄道に乗っておよそ7分、上野市駅に着いたら、歩いておよそ6分、伊賀上野城に着きます。昭和10年(1935)、地元出身の川崎克(かわさき かつ)によって再建された、木造三層の天守がそびえます。高さ約30mの高石垣は、日本有数の高さとされています。天守内部は資料館になっていて、武具や甲冑、藤堂家の遺品、横山大観ら著名人の色紙を使った天井絵などを見学できます。同じ上野公園の中には、松尾芭蕉の旅姿を模したという、国の重要文化財に指定されている俳聖殿(はいせいでん)もあり、あわせて外観を眺めてみましょう。見学を終えたら、徒歩でおよそ9分、芭蕉翁記念館へ向かいましょう。";

const BASHOOKINENKAN =
  "伊賀上野城から歩いておよそ9分、芭蕉翁記念館に着きます。伊賀上野で生まれた俳人・松尾芭蕉に関する資料を集めた記念館です。芭蕉の真蹟(直筆)をはじめ、連歌や俳諧に関する資料が保存されています。見学を終えたら、徒歩でおよそ10分、上野天神宮へ向かいましょう。";

const UENOTENJINGU =
  "芭蕉翁記念館から歩いておよそ10分、上野天神宮に着きます。菅原道真公をまつる、上野城下町の産土神です。上野天神祭の舞台でもあります。今も祈りが続く場所ですので、静かに、敬意をもってお参りください。寺町へは、徒歩でおよそ4分です。";

const TERAMACHI_VISIT_TIME = dt(15, 27);

const KYUSOKODO =
  "寺町から歩いておよそ22分、旧崇広堂に着きます。江戸時代の文政のはじめに、伊勢津藩10代藩主・藤堂高兌(とうどう たかさわ)が、津の藩校「有造館」の支校として、藩士の子弟を教育するために建てた遺構で、国の史跡に指定されています。講堂や御成門など、江戸時代の学びの場の様子を伝える建物が今も残っています。休館日や最新の公開時間は、公式の案内で確かめましょう。見学を終えたら、歩いておよそ13分の上野市駅へ向かいましょう。上野市駅から伊賀鉄道で伊賀上野駅へ戻り、JRに乗りかえます。本数が少ないので、帰りの時刻は公式の時刻表で確かめましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, dayId: true, orderNo: true, visitTime: true, stayDurationMin: true },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定13件に対し実際は${spots.length}件でした。書き込みを止めます`);
  for (const s of spots) {
    const exp = expectedBefore[s.id];
    if (s.dayId !== DAY_ID || s.orderNo !== exp.orderNo || s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stayDurationMin) {
      throw new Error(`スポット${s.id}が想定と違います(今: dayId=${s.dayId}, orderNo=${s.orderNo}, visitTime=${s.visitTime}, stay=${s.stayDurationMin})。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の13スポットの場所はすべて想定どおりです(関神社・だんじり会館を削除、昼食1件作成。差し引き12件)");

  console.log("\n[予定している内容(関神社・だんじり会館を取りやめ、昼食スポットを新設。伊賀線への乗りかえに変更)]");
  console.log(
    "Day1(12か所): 関地蔵院9:28(25分)→玉屋9:59(20分)→高札場10:20(10分)→百六里庭・眺関亭10:35(10分)→関まちなみ資料館10:48(20分)→道の駅関宿11:14(15分)→関駅のあたりで昼食11:32(45分、新規)→伊賀上野城13:34(50分)→芭蕉翁記念館14:33(20分)→上野天神宮15:03(20分)→寺町15:27(15分)→旧崇広堂16:04(30分、終わり16:34)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    // 関神社・だんじり会館を取りやめる(企画運営2026-11-24の指示: 伊賀線は決まり8のタクシー例外に
    // あたらず、JR→伊賀線の乗りかえ待ちが毎時およそ23分と構造的に決まってしまうため、行き先を
    // 1つ減らして17:00までに収める)。cascadeによりこれらのスポットの区間記録も消える
    await tx.spot.delete({ where: { id: "ecc82813-fc5a-46c0-99e7-fc413d7ece20" } }); // 関神社
    await tx.spot.delete({ where: { id: "20374411-3e28-4595-9ef3-2485604688a2" } }); // だんじり会館

    // 既存スポットの文章・時刻の直し。関駅9:15着(jr-odekake.netの区間時刻表)に合わせて午前を組み直し、
    // 午後は伊賀線への乗りかえ(待ちおよそ23分、伊賀市公式「2026年春改正版伊賀鉄道時刻表」11〜12ページ)
    // を踏まえて再計算した
    await tx.spot.update({ where: { id: "b0156fdd-62d5-4e29-9225-e2e999340d94" }, data: { memo: SEKIJIZOIN, visitTime: dt(9, 28) } }); // 関地蔵院
    await tx.spot.update({ where: { id: "ac8f5602-f72c-47eb-9f5b-915476eb7f10" }, data: { memo: TAMAYA, visitTime: dt(9, 59) } }); // 関宿旅籠玉屋歴史資料館
    await tx.spot.update({ where: { id: "9c8431db-cca4-4bf8-a72a-46e79edaffa8" }, data: { memo: TAKASATSUBA, visitTime: dt(10, 20) } }); // 高札場
    await tx.spot.update({ where: { id: "b5dc9580-5ced-46cc-9052-aa6f4614e96c" }, data: { memo: HYAKUROKURITEI, visitTime: dt(10, 35) } }); // 百六里庭・眺関亭
    await tx.spot.update({ where: { id: "cba28c09-0e77-4eaa-8751-6ce03458c427" }, data: { memo: MACHINAMI_SHIRYOKAN, visitTime: dt(10, 48) } }); // 関まちなみ資料館
    await tx.spot.update({
      where: { id: "643235f0-ec5e-4f15-8c2e-390c5da3a9a6" },
      data: { orderNo: 6, memo: MICHINOEKI_SEKIJUKU, visitTime: dt(11, 14), stayDurationMin: 15 },
    }); // 道の駅関宿(45→15分、orderNo7→6。関神社削除により1つ繰り上げ)
    await tx.spot.update({ where: { id: "d1977c39-a2c8-4271-b745-599d160e62ba" }, data: { memo: IGAUENOJO, visitTime: dt(13, 34) } }); // 伊賀上野城(orderNo8のまま変更なし)
    await tx.spot.update({ where: { id: "628b1658-cc71-4e1b-b03e-984cc9f38fcf" }, data: { memo: BASHOOKINENKAN, address: "三重県伊賀市上野丸之内117-13", visitTime: dt(14, 33) } }); // 芭蕉翁記念館(orderNo9のまま変更なし)
    await tx.spot.update({ where: { id: "49e46da2-5324-4d79-9cb0-f0ea58b69169" }, data: { orderNo: 10, memo: UENOTENJINGU, visitTime: dt(15, 3) } }); // 上野天神宮(だんじり会館削除によりorderNo11→10)
    await tx.spot.update({ where: { id: "6cbfe64b-53dc-4dd6-97b4-84901cbb56c7" }, data: { orderNo: 11, visitTime: TERAMACHI_VISIT_TIME } }); // 寺町(orderNo12→11)
    await tx.spot.update({ where: { id: "99dd1b96-7918-4392-900e-e12f32e2a567" }, data: { orderNo: 12, memo: KYUSOKODO, visitTime: dt(16, 4) } }); // 旧崇広堂(orderNo13→12)

    // 新しいスポット(orderNo7: 関駅のあたりで昼食。道の駅が6に繰り上がったことで空いた番号)
    const lunch = await tx.spot.create({
      data: {
        dayId: DAY_ID,
        orderNo: 7,
        name: "関駅のあたりで昼食",
        address: "三重県亀山市関町新所",
        lat: 34.8492097,
        lng: 136.3945679,
        visitTime: dt(11, 32),
        stayDurationMin: 45,
        memo: LUNCH_SEKIEKI,
      },
    });
    await tx.spotTransitLeg.create({ data: { spotId: lunch.id, orderNo: 1, transitMode: "walk", transitDurationMin: 3 } }); // 道の駅関宿→関駅のあたり

    // 区間の付け替え・修正(measure-route.tsによる再計測)
    await tx.spotTransitLeg.deleteMany({ where: { spotId: "b5dc9580-5ced-46cc-9052-aa6f4614e96c" } });
    await tx.spotTransitLeg.create({ data: { spotId: "b5dc9580-5ced-46cc-9052-aa6f4614e96c", orderNo: 1, transitMode: "walk", transitDurationMin: 5 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: "cba28c09-0e77-4eaa-8751-6ce03458c427" } });
    await tx.spotTransitLeg.create({ data: { spotId: "cba28c09-0e77-4eaa-8751-6ce03458c427", orderNo: 1, transitMode: "walk", transitDurationMin: 3 } });

    // 関まちなみ資料館→道の駅関宿(関神社を経由しない直接の区間)
    await tx.spotTransitLeg.deleteMany({ where: { spotId: "643235f0-ec5e-4f15-8c2e-390c5da3a9a6" } });
    await tx.spotTransitLeg.create({ data: { spotId: "643235f0-ec5e-4f15-8c2e-390c5da3a9a6", orderNo: 1, transitMode: "walk", transitDurationMin: 6 } });

    // 伊賀上野城への乗り継ぎ区間(JR待ち4+JR37+伊賀線待ち23+伊賀線7+徒歩6=77分)
    await tx.spotTransitLeg.deleteMany({ where: { spotId: "d1977c39-a2c8-4271-b745-599d160e62ba" } });
    await tx.spotTransitLeg.create({ data: { spotId: "d1977c39-a2c8-4271-b745-599d160e62ba", orderNo: 1, transitMode: "other", transitDurationMin: 4 } });
    await tx.spotTransitLeg.create({ data: { spotId: "d1977c39-a2c8-4271-b745-599d160e62ba", orderNo: 2, transitMode: "train", transitDurationMin: 37 } });
    await tx.spotTransitLeg.create({ data: { spotId: "d1977c39-a2c8-4271-b745-599d160e62ba", orderNo: 3, transitMode: "other", transitDurationMin: 23 } });
    await tx.spotTransitLeg.create({ data: { spotId: "d1977c39-a2c8-4271-b745-599d160e62ba", orderNo: 4, transitMode: "train", transitDurationMin: 7 } });
    await tx.spotTransitLeg.create({ data: { spotId: "d1977c39-a2c8-4271-b745-599d160e62ba", orderNo: 5, transitMode: "walk", transitDurationMin: 6 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: "628b1658-cc71-4e1b-b03e-984cc9f38fcf" } });
    await tx.spotTransitLeg.create({ data: { spotId: "628b1658-cc71-4e1b-b03e-984cc9f38fcf", orderNo: 1, transitMode: "walk", transitDurationMin: 9 } });

    // 芭蕉翁記念館→上野天神宮(だんじり会館を経由しない直接の区間)
    await tx.spotTransitLeg.deleteMany({ where: { spotId: "49e46da2-5324-4d79-9cb0-f0ea58b69169" } });
    await tx.spotTransitLeg.create({ data: { spotId: "49e46da2-5324-4d79-9cb0-f0ea58b69169", orderNo: 1, transitMode: "walk", transitDurationMin: 10 } });
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
