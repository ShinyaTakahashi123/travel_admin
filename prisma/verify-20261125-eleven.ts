/** 読み戻し専用: publish-20261125-eleven.tsで公開した10本のstatusを確かめる(読み取りのみ)。 */
import { prisma } from "../src/lib/prisma";

const ids = [
  "0fea3666-d216-4afb-a7b9-0194f5225737",
  "becc4e1d-e484-4861-aea1-748c6e8385d8",
  "ba822eb9-513c-47ec-ae6a-d847dc801399",
  "90ffc286-854b-44bd-9b75-aed9ceefb5a6",
  "20af30e7-1013-4d6e-90bb-28d40f7b2e9b",
  "123ceee5-90b4-4e6c-b52a-b150ae5c1308",
  "8e0fa3d9-9051-45a4-b53a-c3ebcfb22c87",
  "212c78fa-7224-4b15-9a65-dc3846057584",
  "f3aebd60-a063-428c-9965-905dc72e5e8c",
  "30eed95e-f07a-4b4d-baab-e760aaff0394",
];

async function main() {
  console.log("[接続先チェック] host:", new URL(process.env.DATABASE_URL!).host);
  const rows = await prisma.itinerary.findMany({ where: { id: { in: ids } }, select: { id: true, title: true, status: true } });
  for (const id of ids) {
    const r = rows.find((x) => x.id === id);
    console.log(r ? `${id} status=${r.status} title=${r.title}` : `${id} 見つかりません`);
  }
  console.log("count", rows.length, "/ expected", ids.length);
}
main().finally(() => prisma.$disconnect());
