/**
 * スポット一覧(案B)試作用(docs/specs/20261221-spot-list-b.md)。台帳(PlaceMaster)に、
 * 「名前だけ」の段・詳細画面から除く理由の印(spotListExcludedReason)を付ける、制作の
 * スクリプト(企画運営2026-12-21指摘。管理者の画面は作らない)。法務確認bce08aae・97db32b7の
 * 「1つの店の売り場を除く名前の一覧」を、コードの名前の配列ではなく、この列で持つ形にした。
 * 印が付くと、一覧・サイトマップ・詳細画面はほかの除外(閉館・慰霊など)と同じ扱いになる
 * (user-site/src/lib/spot-pages.ts の placeVisibilityWhereSql 参照)。
 *
 * どの理由も、docs/content/spot-list-exclude.md に「何を、なぜ除いたか」を制作が書き残す
 * (この列はサイトの動きを変えるためだけのもので、記録はドキュメント側)。
 *
 * 開発用DBでの確認と、本番に出したあとの運用の両方で使う(マイグレーションを本番に適用した
 * あと、docs/content/spot-list-exclude.md に書き足すたびに、このスクリプトで本番の列にも
 * 反映する。npm run prod -- を付けて実行する。セキュリティ2026-12-22指摘4)。
 *
 * 実行方法:
 *   確認モード: npx tsx prisma/set-place-spot-list-excluded.ts <台帳のID> <single_shop|private|clear>
 *   登録     : 上のコマンドに --commit を付ける
 */
import { prisma } from "../src/lib/prisma";

const COMMIT = process.argv.includes("--commit");
const args = process.argv.slice(2).filter((a) => a !== "--commit");
const [placeMasterId, reasonArg] = args;

const VALID_REASONS = ["single_shop", "private", "clear"] as const;
type ReasonArg = (typeof VALID_REASONS)[number];

function isValidReason(v: string | undefined): v is ReasonArg {
  return Boolean(v) && (VALID_REASONS as readonly string[]).includes(v!);
}

async function main() {
  if (!placeMasterId || !isValidReason(reasonArg)) {
    console.error(
      "使い方: npx tsx prisma/set-place-spot-list-excluded.ts <台帳のID> <single_shop|private|clear> [--commit]"
    );
    process.exit(1);
  }

  const place = await prisma.placeMaster.findUnique({
    where: { id: placeMasterId },
    select: { id: true, name: true, spotListExcludedReason: true, spotListExcludedCheckedAt: true },
  });
  if (!place) throw new Error(`台帳が見つかりません: ${placeMasterId}`);

  const newReason = reasonArg === "clear" ? null : reasonArg;
  console.log(
    `[確認OK] ${place.name}: spotListExcludedReason ${place.spotListExcludedReason ?? "なし"} → ${newReason ?? "なし"}`
  );

  console.log(COMMIT ? "登録モードで実行します" : "確認モードで実行します（DBには書き込みません）");
  if (!COMMIT) {
    console.log("\n確認モードのため、ここで終了します。問題なければ --commit を付けて実行してください。");
    return;
  }

  // 印を外す(clear)ときも、確かめた日は残す(いつ確認して外したかが分かるように)
  await prisma.placeMaster.update({
    where: { id: placeMasterId },
    data: { spotListExcludedReason: newReason, spotListExcludedCheckedAt: new Date() },
  });
  console.log(`[登録] ${place.name}: spotListExcludedReason = ${newReason ?? "なし"}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
