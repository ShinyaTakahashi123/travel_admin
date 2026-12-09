import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate, ACCOUNT_STATUS_LABEL } from "@/lib/format";
import { buildPageInfo, ADMIN_PAGE_SIZE } from "@/lib/pagination";
import { Pagination } from "@/components/ui/pagination";

export default async function PlannerManagementPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const { q, page: pageParam } = await searchParams;

  // 2026-10-25、アカウント統合によりプランナーはUserAccount(isPlanner: true)として
  // 保持される(docs/specs/20261025-account-unification-detailed.md 3節)。移しかえが
  // まだ済んでいない環境では、PlannerAccountに残っている行はここに出ない(段階9まで
  // PlannerAccountの行自体は消さないが、この一覧の対象はUserAccount側のみ)
  const where = q
    ? {
        isPlanner: true,
        OR: [{ name: { contains: q, mode: "insensitive" as const } }, { email: { contains: q, mode: "insensitive" as const } }],
      }
    : { isPlanner: true };
  const totalCount = await prisma.userAccount.count({ where });
  const pageInfo = buildPageInfo(pageParam, totalCount, ADMIN_PAGE_SIZE);

  const planners = await prisma.userAccount.findMany({
    where,
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
    skip: pageInfo.skip,
    take: pageInfo.take,
    include: {
      itineraries: { select: { id: true } },
      _count: { select: { itineraries: true } },
    },
  });

  const favoriteCounts = await prisma.favorite.groupBy({
    by: ["itineraryId"],
    _count: { _all: true },
  });
  const favoriteCountByItinerary = new Map(favoriteCounts.map((f) => [f.itineraryId, f._count._all]));

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <h1 className="text-xl font-black">プランナー一覧</h1>
        <form action="/planners" className="flex items-center gap-2 bg-card border border-border rounded-lg px-3 py-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            name="q"
            defaultValue={q}
            placeholder="プランナーを検索"
            className="text-sm outline-none placeholder:text-muted-foreground"
          />
        </form>
      </div>
      <p className="text-sm text-muted-foreground mb-2">
        プランナーサイトのアカウント一覧です（しおりを投稿・編集できるアカウント）。
      </p>
      <Link href="/planners/website-url-changes" className="text-sm font-bold text-primary underline mb-5 inline-block">
        URLが変わったアカウントの一覧 →
      </Link>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[880px]">
          <thead>
            <tr>
              {["ID", "名前", "メールアドレス", "登録日", "投稿数", "累計いいね", "ステータス", ""].map((h) => (
                <th key={h} className="text-left text-sm text-muted-foreground font-bold px-3.5 pb-2.5">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {planners.map((planner) => {
              const totalFavorites = planner.itineraries.reduce(
                (sum, it) => sum + (favoriteCountByItinerary.get(it.id) ?? 0),
                0
              );
              const status = ACCOUNT_STATUS_LABEL[planner.status];
              return (
                <tr key={planner.id} className="border-t border-muted">
                  <td className="text-base px-3.5 py-3">P-{planner.id.slice(0, 4).toUpperCase()}</td>
                  <td className="text-base px-3.5 py-3">{planner.name}</td>
                  <td className="text-base px-3.5 py-3">{planner.email}</td>
                  <td className="text-base px-3.5 py-3">{formatDate(planner.createdAt)}</td>
                  <td className="text-base px-3.5 py-3">{planner._count.itineraries}</td>
                  <td className="text-base px-3.5 py-3">{totalFavorites}</td>
                  <td className="px-3.5 py-3">
                    <span
                      className="text-sm font-bold px-2.5 py-0.5 rounded-full"
                      style={{ background: status.bg, color: status.fg }}
                    >
                      {status.label}
                    </span>
                  </td>
                  <td className="px-3.5 py-3">
                    <Link href={`/planners/${planner.id}`} className="text-sm font-bold text-primary">
                      詳細
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        </div>
      </div>
      <Pagination basePath="/planners" searchParams={{ q }} {...pageInfo} />
    </div>
  );
}
