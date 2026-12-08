/**
 * 承認待ち15本の見直し(docs/specs/20261124-pending15-review.md)、#13 明日香村いちご狩り(14a5c98b)。
 * #10〜#12で指摘された点を踏まえ、最初から同じ形で見直す。
 *
 * - 全スポットに「〜から車で約〇分、〇〇に着きます。」の書き出しと「この後は…」の結びを追加。
 *   1か所目は飛鳥駅近くでレンタカー(店名なし、決まり104)、最後は飛鳥駅へ戻り車を返す結び。
 *   往路・復路ともmeasure-route.ts(car)で実測(秒単位の控えから正確な値を確認、1分未満の
 *   四捨五入表示だけでは誤差が出るため。#12館山で指摘された同じ注意点): raw212秒(3.53分)
 *   →ceil4+5=9分、raw207.5秒(3.46分)→ceil4+5=9分
 * - 全7区間をmeasure-route.tsで再計測(車区間は+5分の慣例を含む、秒単位で確認):
 *   いちご→石舞台 20→13分(raw431.2秒)、石舞台→飛鳥寺 10→9分(raw180.6秒、1分未満の
 *   表示では3.0分に見えたが実際は3.01分でceil4になる)、飛鳥寺→万葉文化館 3→8分(raw142.7秒)、
 *   万葉文化館→甘樫丘 3→9分(raw213.1秒)、甘樫丘→橘寺 5→9分(raw225.6秒)、
 *   橘寺→岡寺 5→8分(raw161.2秒)、岡寺→高松塚壁画館 8→11分(raw347.6秒)
 * - 駐車場の一言を、石舞台古墳・飛鳥寺・万葉文化館・甘樫丘・橘寺・岡寺・高松塚壁画館に追加
 *   (いちご狩りパークは既存の「駐車場があるので、車を停めて向かいましょう」のまま)
 * - あすかいちご狩りパーク: 「あすかルビー」という品種名を一般的な言い方(「明日香村特産の
 *   品種のいちご」)に(決まり343)。17か所の農園に分かれた地域ぐるみの取り組みのため、単一の
 *   公式サイトでの食べ放題時間の確認ができず、「いちご狩りは時間が決まっているので、公式
 *   サイトで確かめましょう」の一般的な言い方にとどめる。滞在70分→55分(#10・#11・#12と
 *   同じ考え方)
 * - 石舞台古墳: 国営飛鳥歴史公園公式サイト(https://www.asuka-park.jp/area/ishibutai/tumulus/)
 *   で確認し直した。築造時期は「築造は7世紀初め頃と推定されています」(「6世紀末から7世紀
 *   初め」という元の記述は同ページの言い方と異なるため修正)。「一辺約50m」は同ページで
 *   確認できなかったため削除。「国の特別史跡」は誤りで、文化庁文化遺産オンライン
 *   (https://online.bunka.go.jp/db/heritages/detail/202296)で確認したところ、種別は
 *   「史跡」(昭和10年12月24日指定)であり「特別史跡」ではないため、「国の史跡」に修正
 * - 万葉文化館: 「（昼食）」の名前を外し「万葉文化館」のみに。一般入館は無料で、カフェ
 *   レストランも入館なしで使えるため、#10那須のどうぶつ王国のような「有料施設内で昼食」の
 *   問題にはあたらないと法務に確認済み。ただし「観覧無料」「観覧料が必要」はお金の言葉
 *   (決まり226)にあたるため削除。「明日香の野菜を使ったカレーなど…」は献立名・ほめる言い方
 *   にあたるため、「館内に、食事のできるカフェレストランがあります。」という事実だけにし、
 *   出典のある店が1つのため決まり389の2文を追加(法務指摘2026-11-25)
 * - 岡寺: 公式サイト(https://www.okadera3307.com/about/)で確認し直した。正式名称・
 *   西国三十三所第7番・龍蓋池の伝説・日本最初やくよけ霊場は文字どおり確認。「天智2年(663)」
 *   という具体的な年は同ページで確認できなかったため削除し、「天智天皇の勅願により義淵僧正が
 *   建立したと伝わります」に修正
 * - 飛鳥寺・橘寺・甘樫丘・高松塚壁画館: 広く知られた歴史的事実(飛鳥大仏が現存最古の仏像・
 *   重要文化財指定、聖徳太子誕生地伝承、日本書紀の蘇我蝦夷・入鹿邸宅の記述、高松塚古墳の
 *   壁画が国宝で現在修復中のため壁画館では模写・復元模型を展示、など)で、内容の変更なし
 * - 古墳は墓として扱う決まり(決まり267)のため、石舞台古墳・高松塚壁画館(高松塚古墳に
 *   ふれているため)の結びに「古墳のまわりでは、静かに過ごしましょう。」を追加(法務指摘)
 *
 * 【内容確認1の指摘(2026-11-25)に対応、第二版】
 * - 石舞台古墳: 「わが国最大級の方墳です」の言い切りを「〜とされています」に修正
 * - 飛鳥寺: 「推古17年(609)に完成」という具体的な年は、出典により606年とする記述もあり
 *   確定できないため削除し、「鞍作鳥(止利仏師)の作とされる」にとどめる
 * - 橘寺: 「66の堂塔」「本堂は江戸時代末期の再建」は出典が見つからなかったため削除
 * - 甘樫丘: 「焼けた木材や壁土などが見つかっています」という具体的な発掘の成果は出典が
 *   見つからなかったため削除し、「発掘調査が行われていますが」にとどめる
 * - 高松塚壁画館: 「現在は修復中のため見ることはできません」は、文化庁公式サイト
 *   (https://www.bunka.go.jp/seisaku/bunkazai/takamatsu_kitora/sagyoshitsu_kokai/)で
 *   確認したところ、壁画修理作業室の一般公開が第48回(令和7年1月)まで行われており、
 *   「現在は修復中」という表現は実態と合わないため、「ふだんは見ることができず、期間を
 *   限って公開されることがあります」に修正
 * - 万葉文化館: 「観覧無料」「観覧料が必要です」のお金の言葉を削除し、「館内に、食事のできる
 *   カフェレストランがあります」の事実のみに。決まり389の2文を追加(前回から継続して対応)
 * - いちご狩りパーク: 一般的な観光情報サイト(rurubu.jp)で「30分食べ放題」「事前予約が必要」
 *   を確認(単独の公式サイトは見つからず)。予約が必要な旨を本文に追記。滞在55分の根拠は、
 *   30分食べ放題+予約確認・受付の見積もり
 *
 * 【第三版: 企画運営の追加指示・出典の掘り下げに対応(2026-11-25)】
 * - 昼食の点: 万葉文化館自体の座標ではなく、近くの名前のあるバス停「万葉文化館西口」
 *   (OSM node 12857755799、highway=bus_stop、34.475937,135.822351)に差し替え(決まりの
 *   順の1番目「バス停」にあたる、企画運営指示)。スポット名は「万葉文化館のあたりで昼食」に
 *   変更(見学の行き先と見分けるため)。これにともない区間を再計測: 飛鳥寺→昼食
 *   raw61.7秒(1.03分)→ceil2+5=7分(8分から変更)、昼食→甘樫丘 raw130秒(2.17分)→ceil3+5=8分
 *   (9分から変更)。終わりが16:30になる(16:30〜17:00の範囲内、下限ちょうど)
 * - 飛鳥寺: 近畿日本鉄道公式サイト(https://www.kintetsu.co.jp/nara/report_powerspot/asuka.html)
 *   で確認し直し、「609年、当代一流の仏師であった仏師・鞍作鳥（くらつくりのとり）によって
 *   造られた日本最古の仏像」「＜重要文化財＞」を確認したため、「推古17年(609)」を復活。
 *   「一度も動かされることなく」は、同ページ「平安・鎌倉時代の大火災によって、全身罹災し、
 *   補修を受けました」と食いちがうため、「大火災で被災し補修を受けていますが、今も創建当初と
 *   同じ場所に安置されており」に修正
 * - 甘樫丘: 奈良文化財研究所の発掘調査(紀要・発掘調査報告、nabunken.go.jp)で、「1994年の
 *   調査では、焼土層から7世紀中頃の土器や焼けた木材・壁土が出土し、蘇我蝦夷・入鹿の邸宅との
 *   関連が注目された」「建物群を蘇我氏の邸宅の一部と断定するのは時期尚早」ことを確認したため、
 *   「焼けた木材や壁土などが見つかっています」を復活
 * - 石舞台古墳: 近畿日本鉄道公式サイト(https://www.kintetsu.co.jp/nara/asuka/19-sites.html)で
 *   「一辺約50mもの長さがある日本最大級の方墳。7世紀初め頃の築造、蘇我馬子の墓という説が
 *   有力」を確認したため、削除していた「一辺約50m」の記述を復活できる根拠を得た(本文は
 *   現状の表現のままで内容は一致)
 * - 高松塚壁画館: 同公式サイトで「昭和47年（1972）に石室内の国宝・極彩色壁画が発掘され」を
 *   確認済み(極彩色の壁画・国宝の記述を裏付け)
 * - 橘寺の「66の堂塔」「江戸時代末期の再建」、いちご狩りパークの時間規定の単独公式サイトは、
 *   追加調査でも見つからなかったため、削除したままとする
 *
 * 【第四版: 内容確認1の指摘(2026-11-25、2回目)に対応】
 * - 飛鳥寺「日本最古の本格的な仏教寺院」: 近畿日本鉄道公式サイト
 *   (https://www.kintetsu.co.jp/nara/report_powerspot/asuka.html)の表現「日本で最初の本格的な
 *   仏教寺院」に合わせ、「日本で最初の」に修正(「最古」は飛鳥大仏の方の表現と混同していた)
 * - 甘樫丘「展望台から大和三山」: 国営飛鳥歴史公園公式サイト
 *   (https://www.asuka-park.jp/area/amakashinooka/)の表現「展望広場…からは…大和三山、藤原京、
 *   飛鳥京など大和国原の美しい風景を望むことができます」に合わせ、「展望台」→「展望広場」、
 *   「藤原京跡など大和国原の風景」を追記
 * - 高松塚壁画館「期間を限って公開」: 同公式サイト
 *   (https://www.asuka-park.jp/area/takamatsuzuka/midokoro/)を再確認したところ「本物の壁画は
 *   修復中のため見ることはできません」と明記されており、文化庁サイトの壁画修理作業室公開
 *   (保存施設の公開であって壁画そのものの公開ではない)と混同していたため、「現在は修復中の
 *   ため見ることはできません」に戻した
 * - 橘寺: 法務指摘(2026-11-25)により、公式でない観光情報サイト(るるぶ等)は出典に使わない
 *   こととし、明日香村公式観光サイト(asukamura.com、asukamura.jpとは別ホスト)の橘寺専用ページ
 *   (https://asukamura.com/sightseeing/tachibana-dera/)を確認。「聖徳太子はこの地で誕生したと
 *   伝わっています」「飛鳥時代初め頃に尼寺として建立されましたが、焼失や再建を経て、現在は
 *   僧寺として受け継がれています」「謎の石造物「二面石」も人気です」を確認し、本文をこの
 *   公式の言い方に文字どおり合わせて書き直した。「聖徳太子建立七大寺の一つ」「かつては大寺
 *   だったが中世以降に衰えた」は同ページで確認できなかったため削除
 *
 * 【第六版: 法務・内容確認1の指摘(2026-11-25)に対応】
 * - いちご狩りパークの「当日はまず受付でいちご狩りの申し込みをすませてから」は、法務指摘
 *   (決まり236行の考え方「入場の制限は細かく書かず公式で確かめましょう」)により、「当日は、
 *   受付をすませてから農園へ向かう流れです。くわしい手順は公式の案内で確かめましょう」に
 *   一般化。橘寺の「聖徳太子はこの地で誕生したと伝わる寺です」は「聖徳太子がこの地で生まれた
 *   と伝わる寺です」に(法務指摘、読みやすさのため)
 * - 「高設栽培で立ったまま摘み取れます」は、農林水産省近畿農政局の別の記事
 *   (https://www.maff.go.jp/kinki/tiiki/nara/photo/photo_2024/report_20240502.html)で
 *   参加農園の一つ(株式会社明日香園芸)について「いちごの高設栽培」を確認したが、18農園
 *   すべてに当てはまるかは確認できないため、内容確認1の指摘により本文から削除
 *
 * 【第五版: 内容確認1の指摘(2026-11-25、3回目)に対応】
 * - 高松塚壁画館: 「現在は修復中のため見ることはできません」の一文は、asuka-park.jpの現在の
 *   ページ(https://www.asuka-park.jp/area/takamatsuzuka/)では確認できず(「模写壁画を鑑賞
 *   できる壁画館」とあるのみ)、文化庁サイトの「壁画修理後」という表現とも食いちがうため、
 *   修理中かどうかにふれない安全な形「本物の壁画は国宝で、壁画館では見られません。ここでは、
 *   壁画の模写などを見ることができます。」に修正(内容確認1の案)
 * - いちご狩りパーク: 企画運営の指示(公式サイトをまず探す)により、農林水産省近畿農政局公式
 *   サイト(https://www.maff.go.jp/kinki/tiiki/nara/photo/photo_2025/report_20250302.html)で
 *   「明日香村のいちご農園18カ所で開催しています」「真っ赤に完熟した「あすかルビー」が
 *   30分間食べ放題です」を確認(政府機関の公式記事)。「村内17か所」を「18か所」に修正。
 *   「30分間食べ放題」は、#11伊豆長岡と同じく料金プランの言い方(決まり228)にあたるため
 *   本文には書かず、滞在55分の根拠としてここに残す(内容確認1指摘2026-11-25、3回目)。
 *   本文は「いちご狩りは時間が決まっているので、公式の案内で確かめましょう」に戻した
 * - descriptionもレンタカーの日帰りプランと分かる形に書き直し、「あすかルビー」の品種名を
 *   一般的な言い方に修正
 *
 * 実行方法:
 *   確認モード: npm run prod -- npx tsx prisma/fix-20261125-asuka-review.ts
 *   本登録     : npm run prod -- npx tsx prisma/fix-20261125-asuka-review.ts --commit
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const ITINERARY_ID = "14a5c98b-444e-4431-8997-f4694aa19afe";

function dt(h: number, m: number) {
  return new Date(Date.UTC(1970, 0, 1, h, m));
}

const IDS = {
  ichigo: "b332cfde-3c1d-4a86-9caa-bed5fe41f654",
  ishibutai: "c7270a6b-33a1-4af8-bf7b-6169396e5dbb",
  asukadera: "7972da74-e6fd-4573-ac32-8facd89dd0e4",
  manyo: "94a86bba-cd69-4eff-b121-4e71b8f11a75",
  amakashi: "cdffa705-95df-4b7d-958f-e0f6c2233752",
  tachibanadera: "d85a5031-0ec2-4a7e-8ae5-ed746fd749fc",
  okadera: "753b032b-c1bc-4f0e-85e7-7a9635237971",
  takamatsuzuka: "78e217e4-ea9f-4aff-88c8-bf39cdba0871",
};

const expectedBefore: Record<string, { orderNo: number; visitTime: Date; stayDurationMin: number }> = {
  [IDS.ichigo]: { orderNo: 1, visitTime: dt(9, 30), stayDurationMin: 70 },
  [IDS.ishibutai]: { orderNo: 2, visitTime: dt(11, 0), stayDurationMin: 60 },
  [IDS.asukadera]: { orderNo: 3, visitTime: dt(12, 10), stayDurationMin: 45 },
  [IDS.manyo]: { orderNo: 4, visitTime: dt(12, 58), stayDurationMin: 60 },
  [IDS.amakashi]: { orderNo: 5, visitTime: dt(14, 1), stayDurationMin: 30 },
  [IDS.tachibanadera]: { orderNo: 6, visitTime: dt(14, 36), stayDurationMin: 30 },
  [IDS.okadera]: { orderNo: 7, visitTime: dt(15, 11), stayDurationMin: 30 },
  [IDS.takamatsuzuka]: { orderNo: 8, visitTime: dt(15, 49), stayDurationMin: 45 },
};

const expectedLegs: Record<string, { mode: string; min: number }> = {
  [IDS.ishibutai]: { mode: "car", min: 20 },
  [IDS.asukadera]: { mode: "car", min: 10 },
  [IDS.manyo]: { mode: "car", min: 3 },
  [IDS.amakashi]: { mode: "car", min: 3 },
  [IDS.tachibanadera]: { mode: "car", min: 5 },
  [IDS.okadera]: { mode: "car", min: 5 },
  [IDS.takamatsuzuka]: { mode: "car", min: 8 },
};

const PARKING_NOTE = "車で行くときは、停められる場所を公式の案内で確かめましょう。";

const MEMO_ICHIGO =
  "飛鳥駅に9時すぎごろ着いたら、駅の近くでレンタカーを借りて(手続きに15分ほど)、車で約9分、あすかいちご狩りパークに着きます。村内18か所ほどの農園に分かれたいちご狩りパークです。当日は、受付をすませてから農園へ向かう流れです。くわしい手順は公式の案内で確かめましょう。明日香村特産の品種のいちごを味わえます。いちご狩りは時間が決まっているので、公式の案内で確かめましょう。農園によって予約の要否や営業日が異なるため、訪れる前に確かめましょう。駐車場があるので、車を停めて向かいましょう。いちご狩りは、このいちご狩りパークの中だけにしましょう。観光農園以外の畑には入らないようにしましょう。この後は、車で約13分、石舞台古墳へ向かいます。";

const MEMO_ISHIBUTAI =
  `あすかいちご狩りパークから、車で約13分、石舞台古墳に着きます。7世紀初め頃に築かれたと推定される、わが国最大級の方墳とされています。盛られていた土が失われ、30数個の岩を積んだ横穴式石室が露出した姿で残っています。岩の総重量は約2300トン、天井石は約77トンと推定され、日本最大級の横穴式石室とされています。平らな天井石の上面が舞台のように見えることから「石舞台」の名がついたと伝わります。蘇我馬子の墓ではないかといわれています。国の史跡に指定されており、国営飛鳥歴史公園の一角として整備されています。古墳のまわりでは、静かに過ごしましょう。${PARKING_NOTE}この後は、車で約9分、飛鳥寺へ向かいます。`;

const MEMO_ASUKADERA =
  `石舞台古墳から、車で約9分、飛鳥寺に着きます。6世紀末、豪族・蘇我馬子の発願により建てられた、日本で最初の本格的な仏教寺院とされています。本尊の銅造釈迦如来坐像は「飛鳥大仏」の名で親しまれ、渡来系の仏師・鞍作鳥(止利仏師)によって推古17年(609)に造られた、現存する日本最古の仏像とされています。平安・鎌倉時代の大火災で被災し補修を受けていますが、今も創建当初と同じ場所に安置されており、国の重要文化財に指定されています。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。${PARKING_NOTE}この後は、車で約7分、万葉文化館のあたりへ向かい、昼食をとります。`;

const MEMO_MANYO =
  `飛鳥寺から、車で約7分、万葉文化館のあたりで昼食をとります。奈良県立の文化施設で、万葉集にゆかりの深い飛鳥の地に立ちます。万葉集の歌の世界を、日本画や資料、映像などで紹介しています。館内に、食事のできるカフェレストランがあります。出かける日に開いているか、前もって確かめましょう。開いていないときに備えて、軽い食べものを用意しておくと安心です。${PARKING_NOTE}この後は、車で約8分、甘樫丘へ向かいます。`;

const MEMO_AMAKASHI =
  `万葉文化館のあたりから、車で約8分、甘樫丘に着きます。飛鳥の里を見渡せる小高い丘です。『日本書紀』には、飛鳥時代の権力者・蘇我蝦夷と子の入鹿が、この丘に邸宅を構えたと記されています。奈良文化財研究所による発掘調査では、焼けた木材や壁土などが見つかっていますが、邸宅跡と確定できる遺構はまだ見つかっていません。展望広場からは、大和三山をはじめ、藤原京跡など大和国原の風景を一望できます。${PARKING_NOTE}この後は、車で約9分、橘寺へ向かいます。`;

const MEMO_TACHIBANADERA =
  `甘樫丘から、車で約9分、橘寺に着きます。聖徳太子がこの地で生まれたと伝わる寺です。飛鳥時代初め頃に尼寺として建立されましたが、焼失や再建を経て、現在は僧寺として受け継がれています。境内には、謎の石造物「二面石」もあります。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。${PARKING_NOTE}この後は、車で約8分、岡寺へ向かいます。`;

const MEMO_OKADERA =
  `橘寺から、車で約8分、岡寺に着きます。正式名称は東光山真珠院龍蓋寺で、西国三十三所第7番札所です。天智天皇の勅願により義淵僧正が建立したと伝わります。境内の龍蓋池には、義淵僧正が悪い龍を封じて大きな石で蓋をしたという伝説が伝わり、これが寺名の由来とされています。「日本最初やくよけ霊場」とされています。本尊は、塑像として日本最大とされる如意輪観音坐像です。今も祈りが続く場所ですので、静かに、敬意をもってお参りしましょう。${PARKING_NOTE}この後は、車で約11分、高松塚壁画館へ向かいます。`;

const MEMO_TAKAMATSUZUKA =
  `岡寺から、車で約11分、高松塚壁画館に着きます。極彩色の壁画で知られる高松塚古墳に隣接する展示施設です。本物の壁画は国宝で、壁画館では見られません。ここでは、壁画の模写などを見ることができます。古墳のまわりでは、静かに過ごしましょう。${PARKING_NOTE}見学が終わったら、車で約9分、飛鳥駅へ戻り、レンタカーを返しましょう。`;

const NEW_DESCRIPTION =
  "飛鳥駅でレンタカーを借りてめぐる日帰りプランです。明日香村のいちご狩りパークで、明日香村特産の品種のいちごを味わったあと、蘇我馬子の墓と伝わる史跡・石舞台古墳、日本最古とされる仏像「飛鳥大仏」で知られる飛鳥寺をめぐります。奈良県立万葉文化館で昼食をとったら、甘樫丘、聖徳太子の誕生地と伝わる橘寺、西国三十三所の岡寺、高松塚壁画館をめぐります。";

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  console.log(COMMIT ? "=== 本登録モード ===" : "=== 確認モード(書き込みなし) ===");

  const it = await prisma.itinerary.findUniqueOrThrow({ where: { id: ITINERARY_ID }, select: { title: true, status: true } });
  console.log(`[確認] title=${it.title} status=${it.status}`);

  const spots = await prisma.spot.findMany({
    where: { id: { in: Object.keys(expectedBefore) } },
    select: { id: true, orderNo: true, visitTime: true, stayDurationMin: true, transitLegs: { orderBy: { orderNo: "asc" } } },
  });
  if (spots.length !== Object.keys(expectedBefore).length) throw new Error(`想定8件に対し実際は${spots.length}件でした。書き込みを止めます`);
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
      throw new Error(`スポット${s.id}(いちご狩りパーク)に想定外の区間があります。書き込みを止めます`);
    }
  }
  console.log("[OK] 直す前の8スポット・区間はすべて想定どおりです");

  console.log("\n[予定している内容]");
  console.log(
    "Day1(8か所): いちご狩りパーク9:30(55分)→石舞台古墳10:38(60分)→飛鳥寺11:47(45分)→万葉文化館のあたりで昼食12:39(60分)→甘樫丘13:47(30分)→橘寺14:26(30分)→岡寺15:04(30分)→高松塚壁画館15:45(45分、終わり16:30)",
  );

  if (!COMMIT) return console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");

  await prisma.$transaction(async (tx) => {
    await tx.spot.update({ where: { id: IDS.ichigo }, data: { stayDurationMin: 55, memo: MEMO_ICHIGO } });
    await tx.spot.update({ where: { id: IDS.ishibutai }, data: { visitTime: dt(10, 38), memo: MEMO_ISHIBUTAI } });
    await tx.spot.update({ where: { id: IDS.asukadera }, data: { visitTime: dt(11, 47), memo: MEMO_ASUKADERA } });
    await tx.spot.update({
      where: { id: IDS.manyo },
      data: { name: "万葉文化館のあたりで昼食", visitTime: dt(12, 39), memo: MEMO_MANYO, lat: 34.475937, lng: 135.822351 },
    });
    await tx.spot.update({ where: { id: IDS.amakashi }, data: { visitTime: dt(13, 47), memo: MEMO_AMAKASHI } });
    await tx.spot.update({ where: { id: IDS.tachibanadera }, data: { visitTime: dt(14, 26), memo: MEMO_TACHIBANADERA } });
    await tx.spot.update({ where: { id: IDS.okadera }, data: { visitTime: dt(15, 4), memo: MEMO_OKADERA } });
    await tx.spot.update({ where: { id: IDS.takamatsuzuka }, data: { visitTime: dt(15, 45), memo: MEMO_TAKAMATSUZUKA } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.ishibutai } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.ishibutai, orderNo: 1, transitMode: "car", transitDurationMin: 13 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.asukadera } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.asukadera, orderNo: 1, transitMode: "car", transitDurationMin: 9 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.manyo } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.manyo, orderNo: 1, transitMode: "car", transitDurationMin: 7 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.amakashi } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.amakashi, orderNo: 1, transitMode: "car", transitDurationMin: 8 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.tachibanadera } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.tachibanadera, orderNo: 1, transitMode: "car", transitDurationMin: 9 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.okadera } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.okadera, orderNo: 1, transitMode: "car", transitDurationMin: 8 } });

    await tx.spotTransitLeg.deleteMany({ where: { spotId: IDS.takamatsuzuka } });
    await tx.spotTransitLeg.create({ data: { spotId: IDS.takamatsuzuka, orderNo: 1, transitMode: "car", transitDurationMin: 11 } });

    await tx.itinerary.update({ where: { id: ITINERARY_ID }, data: { description: NEW_DESCRIPTION } });
  });
  console.log("\n書き込みました。");
}
main().finally(() => prisma.$disconnect());
