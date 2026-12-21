/**
 * しおり100本(案C)のまとめて登録の道具が使う、決まった設定値(仕様書5-4-3節)。
 * 運営のアカウントのID(UUID)は、名前・メールアドレスで検索せず、ここに決めた値をそのまま使う。
 *
 * 決め方(企画運営2026-11-19指示): 名前・メールでは検索しない。本番DB(読み取りのみ)で、
 * 既存の公式しおり(例: 太郎坊宮等・滋賀 0783f69eを含む直近15本)のplannerAccountId(=userId)を
 * 確かめ、全部が同じ値であることを確認してから決めた。確認したあと、既存のprisma/register-draft.ts
 * が使うprisma/lib/pilot-gen.tsのOFFICIAL_PLANNER_IDが同じ値であることに気づいたため、値を
 * 複製せず、そこから読む(1つの値を複数箇所に書くと、将来どちらかだけ変わる事故につながる)
 */
import { OFFICIAL_PLANNER_ID } from "./pilot-gen";

// UserAccount.id。Itinerary.plannerAccountId(列名はplannerAccountのまま。実体はUserAccountモデル)が
// この値で、かつそのUserAccount.isOfficialがtrueであることを、登録の直前に必ずPrismaの通常の
// クエリで確かめる(名前・メールでの検索はしない。5-4-3節)
export const OFFICIAL_ACCOUNT_ID = OFFICIAL_PLANNER_ID;

// 登録の直前に呼ぶ。IDそのものはここで決めた値を使うだけで、名前・メールでの検索は行わない
export async function checkOfficialAccount(): Promise<{ ok: true } | { ok: false; reason: string }> {
  const { prisma } = await import("../../src/lib/prisma");
  const account = await prisma.userAccount.findUnique({ where: { id: OFFICIAL_ACCOUNT_ID }, select: { isOfficial: true, isPlanner: true } });
  if (!account) return { ok: false, reason: `設定ファイルのID(${OFFICIAL_ACCOUNT_ID})のアカウントが見つかりません` };
  // isPlannerがfalseの間はisOfficialに意味を持たない(schema.prismaのコメントのとおり。
  // セキュリティ2026-11-19指摘)
  if (!account.isPlanner) return { ok: false, reason: `設定ファイルのID(${OFFICIAL_ACCOUNT_ID})のisPlannerがfalseです` };
  if (!account.isOfficial) return { ok: false, reason: `設定ファイルのID(${OFFICIAL_ACCOUNT_ID})のisOfficialがfalseです` };
  return { ok: true };
}
