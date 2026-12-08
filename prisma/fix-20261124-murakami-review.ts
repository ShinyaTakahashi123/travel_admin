/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#6 村上(7a436512)。
 *
 * - 歩き2区間をwt-plan-c-run/admin-siteのmeasure-route.tsで測り直し、ceil(分)に直す
 *   (久保多町→三之町6→7分、浄念寺→イヨボヤ会館9→10分)。残りの区間(村上城跡→久保多町25分、
 *   三之町→若林家住宅5分、若林家住宅→おしゃぎり会館1分、おしゃぎり会館→大町5分、大町→浄念寺4分)
 *   はもとから合っていた。最後のイヨボヤ会館→村上駅も21→22分に直す(DBの区間ではなくmemoの
 *   文のみ)。村上駅のタクシー・徒歩の区間(入口)は、座標が特定できず今回は測り直していない
 * - 1か所目「村上駅に9時1分ごろ着いたら」は、列車の時刻に見える書き方のため「9時ごろ」に直す
 * - 村上城跡: city.murakami.lg.jp・sake3.com(村上市観光協会)で確認。「平山城」は出典が
 *   見つからず削除。「本庄繁長」の名前・「1年」の籠城期間・「元和5年(1619)完成・3重天守」
 *   (観光協会は元和6年とする等、出典と食い違う)・「明治元年(1868)の藩士放火」は出典が
 *   見つからず削除。「石垣およそ8m」→観光協会の「8メートルを超える石垣」に合わせて修正。
 *   「平成29年(2017)」の具体年は出典が見つからず削除(続日本100名城であること自体は確認)
 * - おしゃぎり会館: 村上大祭は「例年7月上旬」ではなく「7月6日の宵祭り・7日の本祭り」が市の
 *   公式記載。「約400年の伝統」は出典と食い違う(市の発表では2025年で392回目、起源は寛永10年
 *   (1633)ごろとされる)ため削除。ユネスコ無形文化遺産は、2016年の最初の登録ではなく、
 *   2025年12月に「村上祭の屋台行事」として「山・鉾・屋台行事」に追加登録されたことが
 *   市公式サイトで確認できたため、その形に修正
 * - 久保多町・大町(人形さま巡り): 「およそ70か所」は年によって会場数が変わる(直近数年で
 *   40→54→69→77軒と増加)ため、具体的な数を書かず「多くの町家で」に修正。「4,000体ほど」は
 *   新潟県の案内ページで確認できたため残す
 * - 三之町(昼食スポット): 「ここで食事処に立ち寄り、昼食をとりましょう」は出典がなく、
 *   決まりに合わない形だったため、名前を「三之町のあたりで昼食」に変更し、決まり388の2文
 *   (出かける日に開いているか前もって確かめる/軽い食べものを用意しておく)に直す。点は三之町
 *   という実在の通り名をそのまま使用(場所の変更なし)
 * - 若林家住宅: sake3.comで確認。「18世紀後半」→「二百数十年前」(出典の表現に合わせる)。
 *   「村上に残る武家屋敷5棟の中で最も古いとされ」は出典が見つからず削除。「足軽を指揮する
 *   身分の武士」→出典の「物頭役(中級上位の武士)」に修正
 * - 浄念寺: 「明応年間(1492〜1500)、行脚僧の浄念が庵を結んだ」「寛文7年(1667)に榊原政倫が
 *   藩主となると寺勢が盛んに」は出典が見つからず削除(寛文7年は村上城天守焼失の年で、寺の
 *   記録ではない)。「間部詮房の菩提寺となりました」→出典の「葬られた」に合わせて修正。
 *   「日本最大級」→出典の「日本で一番大きいともいわれる」に近い形に。平成3年(1991)の
 *   国重要文化財指定を追加(出典で確認)。松尾芭蕉・曽良の来訪は観光協会のみの出典のため、
 *   「伝えられています」の形のまま残す
 * - イヨボヤ会館: 「地下の観察窓から...種川の水中のようすを観察できる」は出典が見つからず
 *   削除(「日本で最初の鮭の博物館」であることは確認できたため残す)
 * - (2回目の直し)
 *   ・1か所目「村上駅」に路線名(羽越本線)を追加。「タクシーは前もって呼んでおきましょう」を
 *     追加(駅⇄登り口のバスの有無は確認できなかったため、「バスの便がないので」の言い方は
 *     使っていない)
 *   ・おしゃぎり会館: 村上大祭の日にちは、決まり(行事の日にちを本文に書かない)に合わせ
 *     「例年7月上旬」に戻した(正確な日にちはこのコメントにのみ記録: 例年7月6日宵祭り・
 *     7日本祭り、city.murakami.lg.jp/site/kanko/murakami-taisai-midokoro.html)。
 *     「絢爛豪華な」は宣伝の言い方のため削除。ユネスコの追加登録は、city.murakami.lg.jp/
 *     site/kanko/murakamimaturi-yataigyouji-kettei.html(2025年12月11日)の「『山・鉾・
 *     屋台行事』の拡張提案が認められ『村上祭の屋台行事』を含む4件の登録が決定」が出典
 *   ・若林家住宅・おしゃぎり会館に「休館日は、公式の案内で確かめましょう」を追加
 *   ・大町「ふだんの日も、昔ながらの町家の店構えが通りに残り...」は出典が見つからず削除
 *   ・昼食スポットを「三之町」から「小町のあたりで昼食」に変更(内容確認2の提案)。点は、
 *     内容確認2がOSM地図で見つけたバス停node6152936279「小町(循環)」(38.225528,139.478755。
 *     地名(neighbourhood)の中心は決まり385で使えないため、法務2指摘を受けてバス停に変更)。
 *     出典: niigata-kankou.or.jp/feature/salmon(新潟県観光協会)に、小町3-38の和食店(鮭づくし
 *     コースあり、昼夜予約制)と、大町4-5の食事処(丼・御膳、予約不要、11:00-14:00、木曜定休)の
 *     記載を確認。本文には店名を書かず「鮭料理や丼などの食事ができる店があります」(出典の2店の
 *     種類に合わせた)「予約が必要な店もあるので、出かける日に開いているかとあわせて、前もって
 *     確かめましょう」と事実のみ記載し、決まり388の後半の1文もあわせて入れた。滞在40→45分。
 *     区間を測り直し(久保多町→小町12分、小町→若林家住宅6分)
 *   ・1か所目のタクシーに「城山の登り口までバスの便がないので」を追加(村上市コミュニティバスの
 *     全系統の停留所一覧に、登城口に当たる停留所が見当たらないことを確認)
 *   ・ユネスコの追加登録(2025年12月11日・第20回政府間委員会)の出典に、新潟県公式サイト
 *     (pref.niigata.lg.jp/site/bunka/r7yunesukomukeitouroku.html)も確認(法務2指摘)
 *   ・(4回目の直し、法務2の全文出典チェックを受けて) 村上城跡「二の丸・三の丸の櫓跡」(出典
 *     なし、市公式は「天守櫓…は存在しません」と明記)「腰郭」(出典なし)を削除、「竪堀」は
 *     市・観光協会両方で確認したため残す。久保多町・大町「江戸時代前期に町割り・切妻造り
 *     平入り」は出典なく削除し「旧町人町の町並み」に。「ふだんは入ることのできない」→観光協会
 *     (niigata-kankou.or.jp/blog/detail_723.html)の「普段は足を踏み入れることのない」に、
 *     「代々伝わる」→同ページの「代々受け継がれてきた」に合わせた。若林家住宅「土間・囲炉裏・
 *     客間」の一文は出典なく削除。おしゃぎり会館「堆朱堆黒を施した屋台」→出典(sake3.com/
 *     spot/179)の「山車を常時4台(うち1台は展示用)展示」に、「鎧や兜」→出典の「刀剣や甲冑」に
 *     修正。浄念寺「浄土宗の寺です」は出典なく削除。「間部詮房が晩年をこの地で過ごし…葬られた」
 *     は、特定の人の死を直接描かない決まりに合わせ「葬られた寺と伝えられています」に短縮。
 *     イヨボヤ会館「村上に伝わる鮭漁の歴史や…紹介しています」は出典なく削除
 *   ・久保多町(55分)・大町(40分)の町並み95分の件、企画運営の判断(a): 季節はもともとspring
 *     限定だったため変更なし。久保多町・大町のメモに「この期間の外は、町家の町並みを歩く散策に
 *     なります」を追加(期間外の町家の個別公開情報は確認できなかったため、この一文のみ)。95分
 *     の滞在時間自体は変更なし(企画運営の判断: 人形さまを見ながら歩く時間として中身がある)
 *   ・人形さま巡りの日程は、いったん「例年3月1日ごろから4月3日ごろまで」に変更したが、法務2・
 *     企画運営の指摘(itinerary-rules.md 231・232行、毎年の行事は月・季節までで日にちは書かない)
 *     により「例年3月上旬から4月上旬ごろ」に戻した(企画運営の最初の指示が決まりと食い違って
 *     いたための訂正)。「期間は年によって変わるので、公式の案内で確かめましょう」は残す
 *   ・説明文(description)「日本初の鮭の博物館・イヨボヤ会館」は言い切りのため、memoと同じ
 *     「日本で最初の鮭の博物館とされるイヨボヤ会館」に修正(法務2指摘)
 *   ・写真(内容確認2が本番の画像を目視確認): 村上城跡の写真(Murakami_Castle.JPG)は夏の濃い緑で
 *     季節(spring限定)と合わないため削除。イヨボヤ会館の写真(Iyoboya_Museum.jpg)は人10人以上・
 *     のぼり旗・横断幕・立て看板・コーンが写るため削除(顔は加工済みだが人数・看板が決まり
 *     416・490行に当たる)。浄念寺の写真は若葉で人物なし、変更なし
 *   ・表紙(itinerary.thumbnailUrl)が、削除する村上城跡の写真と同じ画像だったため、残る浄念寺の
 *     写真に差し替え(法務2指摘)。書き込む前に、今の値が村上城跡の写真であることを確かめる形に
 *     した。これにより写真は浄念寺1枚のみになり、決まり434の「3枚以上」に届かない。写真を
 *     足せるかは別途企画運営に確認する(法務2のOKの条件にはしない)
 * - 内容確認2・法務2の確認を経て反映予定
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261124-murakami-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261124-murakami-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "7a436512-0898-4602-8586-0bd0ee63c2ee";
const DAY_ID = "76bb585d-4205-43c2-a1fb-f7ddddfd05f5";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  "d57ce7b9-db9d-4f4f-b830-68a69e0e4e8d": { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 90 }, // 村上城跡
  "dc1c119d-def7-4ba2-9e1f-24d831106bc6": { orderNo: 2, visitTime: dt(11, 25), stayDurationMin: 55 }, // 久保多町
  "fcbd1b74-c5aa-45eb-879e-84434bfa3b1f": { orderNo: 3, visitTime: dt(12, 26), stayDurationMin: 40 }, // 三之町
  "3dc946a9-aa8f-43db-aa31-c942cbc4fc61": { orderNo: 4, visitTime: dt(13, 11), stayDurationMin: 40 }, // 若林家住宅
  "4e782368-b794-4e33-9836-f26152956af2": { orderNo: 5, visitTime: dt(13, 52), stayDurationMin: 35 }, // おしゃぎり会館
  "c52c7c26-6197-4997-a1e0-7f169ec3f798": { orderNo: 6, visitTime: dt(14, 32), stayDurationMin: 40 }, // 大町
  "d33d37ac-e353-4f69-b934-5d26d274089e": { orderNo: 7, visitTime: dt(15, 16), stayDurationMin: 30 }, // 浄念寺
  "2aa24933-61d8-4bea-ac04-bfdede15a6d2": { orderNo: 8, visitTime: dt(15, 55), stayDurationMin: 50 }, // イヨボヤ会館
};

const MURAKAMIJO =
  "羽越本線の村上駅に9時ごろ着いたら、城山の登り口までバスの便がないので、駅前からタクシーでおよそ9分、登り口に着きます(タクシーは前もって呼んでおきましょう)。そこから歩いておよそ20分、村上城跡に着きます。標高135mの臥牛山に築かれた城で、戦国時代には本庄氏の本拠でした。永禄11年(1568)には、上杉謙信との間で籠城戦が繰り広げられたと伝えられています。慶長3年(1598)に村上頼勝が入城したと伝えられ、堀直竒の時代に城郭としての整備が進みました。寛文7年(1667)の落雷で天守を焼失したと伝えられています。平成5年(1993)、国の史跡に指定され、続日本100名城にも選ばれています。山上には本丸の天守台や8mを超える石垣が残り、山麓には中世の遺構である竪堀も良好な形で残っています。見学を終えたら、歩いておよそ25分、久保多町へ向かいましょう。";

const KUBOTAMACHI =
  "村上城跡から歩いておよそ25分、久保多町に着きます。旧町人町の町並みが今も残る一角です。例年3月上旬から4月上旬ごろには「城下町村上 町屋の人形さま巡り」が開かれ、ふだんは入れない町家の中で、代々受け継がれてきた雛人形などを見て回ることができます。期間は年によって変わるので、公式の案内で確かめましょう。期間中は旧町人町一帯の多くの町家で、合わせて4,000体ほどの人形が飾られるとされています。この期間の外は、町家の町並みを歩く散策になります。見学を終えたら、歩いておよそ12分、小町のあたりで昼食にしましょう。";

const LUNCH_KOMACHI =
  "久保多町から歩いておよそ12分、小町のあたりで昼食にしましょう。このあたりには、鮭料理や丼などの食事ができる店があります。予約が必要な店もあるので、出かける日に開いているかとあわせて、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。この後は、歩いておよそ6分、若林家住宅へ向かいましょう。";

const WAKABAYASHIKE =
  "小町のあたりから歩いておよそ6分、若林家住宅に着きます。二百数十年前に建てられたとされる、物頭役150石の中級上位の武士の屋敷で、国の重要文化財に指定されています。茅葺き屋根の曲家(まがりや)造りで、典型的な中級武家住宅の特色を伝えているとされています。休館日は、公式の案内で確かめましょう。見学を終えたら、歩いておよそ1分、おしゃぎり会館へ向かいましょう。";

const OSHAGIRIKAIKAN =
  "若林家住宅から歩いておよそ1分、おしゃぎり会館(村上市郷土資料館)に着きます。村上大祭(例年7月上旬)で引き回される山車「おしゃぎり」を常時4台(うち1台は展示用)展示しています。村上祭の屋台行事は、2025年12月、ユネスコ無形文化遺産「山・鉾・屋台行事」に追加登録されました。刀剣や甲冑など、村上藩歴代城主ゆかりの歴史資料も展示されています。休館日は、公式の案内で確かめましょう。見学を終えたら、歩いておよそ5分、大町へ向かいましょう。";

const OMACHI =
  "おしゃぎり会館から歩いておよそ5分、大町に着きます。久保多町と同じく「城下町村上 町屋の人形さま巡り」の会場となる旧町人町の一角で、例年3月上旬から4月上旬ごろには、こちらでも町家に飾られた人形を見て回ることができます。期間は年によって変わるので、公式の案内で確かめましょう。この期間の外は、町家の町並みを歩く散策になります。見学を終えたら、歩いておよそ4分、浄念寺へ向かいましょう。";

const JONENJI =
  "大町から歩いておよそ4分、浄念寺に着きます。江戸幕府の重臣で、のちに村上藩主も務めた間部詮房が葬られた寺と伝えられています。文化15年(1818)に建てられた本堂は、火災を防ぐための土蔵造りで、この地方では珍しい造りとされ、土蔵造りの寺院本堂としては日本で一番大きいともいわれています。平成3年(1991)、国の重要文化財に指定されました。松尾芭蕉と曽良も、『奥の細道』の旅の途中にこの寺を訪れたと伝えられています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。見学を終えたら、歩いておよそ10分、イヨボヤ会館へ向かいましょう。";

const IYOBOYA =
  "浄念寺から歩いておよそ10分、イヨボヤ会館に着きます。日本で最初の「鮭の博物館」とされる施設です。休館日もあるため、訪れる前に公式の案内で開館状況を確かめましょう。見学を終えたら、歩いておよそ22分の村上駅へ戻りましょう。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true, description: true, seasons: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);
  const expectedDescription =
    "臥牛山にそびえる村上城跡、旧町人町に残る久保多町・大町の町家の町並み、中級武士の屋敷・若林家住宅、屋台山車「おしゃぎり」を展示するおしゃぎり会館、間部詮房ゆかりの浄念寺、日本初の鮭の博物館・イヨボヤ会館をめぐる、新潟県村上市の日帰りプランです。例年3月上旬から4月上旬ごろには「城下町村上 町屋の人形さま巡り」が開かれます。";
  if (it.description !== expectedDescription || JSON.stringify(it.seasons) !== JSON.stringify(["spring"])) {
    throw new Error(`descriptionまたはseasonsが想定と違います(今: description=${it.description}, seasons=${it.seasons})。書き込みを止めます`);
  }

  const itFull = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { thumbnailUrl: true } });
  const jonenjiPhoto = await prisma.photo.findUniqueOrThrow({ where: { id: "2857425b-390e-4da2-b647-8dfcb9c54838" }, select: { id: true, spotId: true, url: true } });
  if (jonenjiPhoto.spotId !== "d33d37ac-e353-4f69-b934-5d26d274089e") {
    throw new Error(`浄念寺の写真が想定と違います(今: ${JSON.stringify(jonenjiPhoto)})。書き込みを止めます`);
  }
  if (itFull.thumbnailUrl !== "https://wcusx5jx7xunweql.public.blob.vercel-storage.com/official-local-murakami1/%25E6%259D%2591%25E4%25B8%258A%25E5%259F%258E-2u9pRURtM8o1iIHdxbohjvV85U5Kit.jpg") {
    throw new Error(`表紙(thumbnailUrl)が想定(村上城跡の写真)と違います(今: ${itFull.thumbnailUrl})。書き込みを止めます`);
  }
  console.log(`[OK] 表紙は想定どおり村上城跡の写真でした。浄念寺の写真(${jonenjiPhoto.url})に差し替えます`);

  const photosToDelete = [
    { id: "976f4bf8-6536-4b0f-99d6-77fc78fb4f4c", spotId: "d57ce7b9-db9d-4f4f-b830-68a69e0e4e8d", reason: "村上城跡: 夏の濃い緑で季節(spring限定)と合わない(内容確認2指摘)" },
    { id: "1ea88093-ad0f-4e85-aad7-0c261e46e995", spotId: "2aa24933-61d8-4bea-ac04-bfdede15a6d2", reason: "イヨボヤ会館: 人10人以上・のぼり旗・横断幕・立て看板・コーンが写る(決まり416・490行、内容確認2指摘)" },
  ];
  for (const p of photosToDelete) {
    const photo = await prisma.photo.findUnique({ where: { id: p.id }, select: { id: true, spotId: true } });
    if (!photo || photo.spotId !== p.spotId) {
      throw new Error(`削除予定の写真${p.id}が想定と違います(今: ${JSON.stringify(photo)})。書き込みを止めます`);
    }
  }
  console.log(`[OK] 削除予定の写真2件(村上城跡・イヨボヤ会館)はすべて想定どおりです`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, dayId: true, orderNo: true, visitTime: true, stayDurationMin: true },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定8件に対し実際は${spots.length}件でした。書き込みを止めます`);
  for (const s of spots) {
    const exp = expectedBefore[s.id];
    if (s.dayId !== DAY_ID || s.orderNo !== exp.orderNo || s.visitTime?.getTime() !== exp.visitTime.getTime() || s.stayDurationMin !== exp.stayDurationMin) {
      throw new Error(`スポット${s.id}が想定と違います(今: dayId=${s.dayId}, orderNo=${s.orderNo}, visitTime=${s.visitTime}, stay=${s.stayDurationMin})。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の8スポットの場所はすべて想定どおりです(作成・削除なし)");

  console.log("\n[予定している内容]");
  console.log(
    "Day1(8か所): 村上城跡9:30(90分)→久保多町11:25(55分)→小町のあたりで昼食12:32(45分)→若林家住宅13:23(40分)→おしゃぎり会館14:04(35分)→大町14:44(40分)→浄念寺15:28(30分)→イヨボヤ会館16:08(50分、終わり16:58)",
  );
  console.log("写真: 村上城跡1枚→0枚、イヨボヤ会館1枚→0枚(削除)。浄念寺1枚は変更なし");
  console.log(`表紙(thumbnailUrl): ${itFull.thumbnailUrl}\n  → ${jonenjiPhoto.url}`);

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.itinerary.update({
      where: { id: ITINERARY_ID },
      data: {
        thumbnailUrl: jonenjiPhoto.url,
        description:
          "臥牛山にそびえる村上城跡、旧町人町に残る久保多町・大町の町家の町並み、中級武士の屋敷・若林家住宅、屋台山車「おしゃぎり」を展示するおしゃぎり会館、間部詮房ゆかりの浄念寺、日本で最初の鮭の博物館とされるイヨボヤ会館をめぐる、新潟県村上市の日帰りプランです。例年3月上旬から4月上旬ごろには「城下町村上 町屋の人形さま巡り」が開かれます(期間は年によって変わるので、公式の案内で確かめましょう)。",
      },
    });
    await tx.spot.update({ where: { id: "d57ce7b9-db9d-4f4f-b830-68a69e0e4e8d" }, data: { memo: MURAKAMIJO } });
    await tx.spot.update({ where: { id: "dc1c119d-def7-4ba2-9e1f-24d831106bc6" }, data: { memo: KUBOTAMACHI } });
    await tx.spot.update({
      where: { id: "fcbd1b74-c5aa-45eb-879e-84434bfa3b1f" },
      data: { visitTime: dt(12, 32), stayDurationMin: 45, name: "小町のあたりで昼食", address: "新潟県村上市小町", lat: 38.225528, lng: 139.478755, memo: LUNCH_KOMACHI },
    });
    await tx.spot.update({ where: { id: "3dc946a9-aa8f-43db-aa31-c942cbc4fc61" }, data: { visitTime: dt(13, 23), memo: WAKABAYASHIKE } });
    await tx.spot.update({ where: { id: "4e782368-b794-4e33-9836-f26152956af2" }, data: { visitTime: dt(14, 4), memo: OSHAGIRIKAIKAN } });
    await tx.spot.update({ where: { id: "c52c7c26-6197-4997-a1e0-7f169ec3f798" }, data: { visitTime: dt(14, 44), memo: OMACHI } });
    await tx.spot.update({ where: { id: "d33d37ac-e353-4f69-b934-5d26d274089e" }, data: { visitTime: dt(15, 28), memo: JONENJI } });
    await tx.spot.update({ where: { id: "2aa24933-61d8-4bea-ac04-bfdede15a6d2" }, data: { visitTime: dt(16, 8), memo: IYOBOYA } });

    await tx.spotTransitLeg.deleteMany({
      where: { spotId: { in: ["fcbd1b74-c5aa-45eb-879e-84434bfa3b1f", "3dc946a9-aa8f-43db-aa31-c942cbc4fc61", "2aa24933-61d8-4bea-ac04-bfdede15a6d2"] } },
    });
    await tx.spotTransitLeg.create({ data: { spotId: "fcbd1b74-c5aa-45eb-879e-84434bfa3b1f", orderNo: 1, transitMode: "walk", transitDurationMin: 12, transitLine: null } }); // 久保多町→小町(昼食、バス停node6152936279)
    await tx.spotTransitLeg.create({ data: { spotId: "3dc946a9-aa8f-43db-aa31-c942cbc4fc61", orderNo: 1, transitMode: "walk", transitDurationMin: 6, transitLine: null } }); // 小町(昼食)→若林家住宅
    await tx.spotTransitLeg.create({ data: { spotId: "2aa24933-61d8-4bea-ac04-bfdede15a6d2", orderNo: 1, transitMode: "walk", transitDurationMin: 10, transitLine: null } }); // 浄念寺→イヨボヤ会館

    for (const p of photosToDelete) {
      await tx.photo.delete({ where: { id: p.id } });
    }
  });
  console.log("\n書き込みました(写真: 村上城跡1枚→0枚、イヨボヤ会館1枚→0枚)。");
}
main().finally(() => prisma.$disconnect());
