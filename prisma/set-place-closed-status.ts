/**
 * スポット一覧(案B)試作用(docs/specs/20261221-spot-list-b.md)。台帳(PlaceMaster)に
 * 閉館・休業・移転の印(closedStatus)を付ける、制作のスクリプト(企画運営2026-12-22指摘。
 * 管理者の画面は作らない)。印が付くと、/spot/[id]などの詳細画面はほかの除外(慰霊など)と
 * 同じ404になる(getVisiblePlaceGate[src/lib/spot-list-b.ts]参照)。
 *
 * 開発用DBだけで使う(本番マイグレーションは本番に出すと決めたときに別途行う)。
 *
 * 実行方法:
 *   確認モード: npx tsx prisma/set-place-closed-status.ts <台帳のID> <closed|suspended|moved|clear>
 *   登録     : 上のコマンドに --commit を付ける
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const args = process.argv.slice(2).filter((a) => a !== "--commit");
const [placeMasterId, statusArg] = args;

const VALID_STATUSES = ["closed", "suspended", "moved", "clear"] as const;
type StatusArg = (typeof VALID_STATUSES)[number];

function isValidStatus(v: string | undefined): v is StatusArg {
  return Boolean(v) && (VALID_STATUSES as readonly string[]).includes(v!);
}

async function main() {
  if (!placeMasterId || !isValidStatus(statusArg)) {
    console.error(
      "使い方: npx tsx prisma/set-place-closed-status.ts <台帳のID> <closed|suspended|moved|clear> [--commit]"
    );
    process.exit(1);
  }

  const place = await prisma.placeMaster.findUnique({
    where: { id: placeMasterId },
    select: { id: true, name: true, closedStatus: true, closedStatusCheckedAt: true },
  });
  if (!place) throw new Error(`台帳が見つかりません: ${placeMasterId}`);

  const newStatus = statusArg === "clear" ? null : statusArg;
  console.log(`[確認OK] ${place.name}: closedStatus ${place.closedStatus ?? "なし"} → ${newStatus ?? "なし"}`);

  console.log(COMMIT ? "登録モードで実行します" : "確認モードで実行します（DBには書き込みません）");
  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  // 印を外す(clear)ときも、確かめた日は残す(いつ確認して外したかが分かるように。
  // 企画運営2026-12-22指摘)
  await prisma.placeMaster.update({
    where: { id: placeMasterId },
    data: { closedStatus: newStatus, closedStatusCheckedAt: new Date() },
  });
  console.log(`[登録] ${place.name}: closedStatus = ${newStatus ?? "なし"}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
