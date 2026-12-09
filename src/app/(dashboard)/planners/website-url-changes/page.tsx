import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";
import { buildPageInfo, ADMIN_PAGE_SIZE } from "@/lib/pagination";
import { Pagination } from "@/components/ui/pagination";

// 「URLが変わったアカウントの一覧」。本人がブログ・サイトのURLを変えたときだけ対象になる
// (admin削除はここに出ない。別のplannerWebsiteUrlDeletedByAdminAtで扱う)。
// docs/specs/20261209-planner-profile-url-card.md 6-3節。週1回くらい見る運用
export default async function PlannerWebsiteUrlChangesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const where = { isPlanner: true, plannerWebsiteUrlUpdatedAt: { not: null } };
  const totalCount = await prisma.userAccount.count({ where });
  const pageInfo = buildPageInfo(pageParam, totalCount, ADMIN_PAGE_SIZE);

  const planners = await prisma.userAccount.findMany({
    where,
    orderBy: [{ plannerWebsiteUrlUpdatedAt: "desc" }, { id: "asc" }],
    skip: pageInfo.skip,
    take: pageInfo.take,
    select: {
      id: true,
      name: true,
      plannerWebsiteUrl: true,
      plannerWebsiteUrlPreviousUrl: true,
      plannerWebsiteUrlUpdatedAt: true,
    },
  });

  return (
    <div>
      <div className="text-sm text-muted-foreground mb-2">
        <Link href="/planners">プランナー一覧</Link> &gt; <span className="text-foreground font-bold">URLが変わったアカウントの一覧</span>
      </div>
      <h1 className="text-xl font-black mb-1.5">URLが変わったアカウントの一覧</h1>
      <p className="text-sm text-muted-foreground mb-5">
        プランナーがブログ・サイトのURLを自分で変えたアカウントです。危ないサイトへの差し替えがないか、週に1回くらい見てください。
      </p>

      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse min-w-[760px]">
            <thead>
              <tr>
                {["変えた日時", "名前", "前のURL", "今のURL", ""].map((h) => (
                  <th key={h} className="text-left text-sm text-muted-foreground font-bold px-3.5 pb-2.5">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {planners.map((planner) => (
                <tr key={planner.id} className="border-t border-muted">
                  <td className="text-sm px-3.5 py-3 whitespace-nowrap">
                    {planner.plannerWebsiteUrlUpdatedAt ? formatDate(planner.plannerWebsiteUrlUpdatedAt) : "—"}
                  </td>
                  <td className="text-sm px-3.5 py-3">{planner.name}</td>
                  <td className="text-sm px-3.5 py-3 break-all select-all max-w-[260px]">
                    {planner.plannerWebsiteUrlPreviousUrl ?? "（未設定）"}
                  </td>
                  <td className="text-sm px-3.5 py-3 break-all select-all max-w-[260px]">
                    {planner.plannerWebsiteUrl ?? "（未設定）"}
                  </td>
                  <td className="px-3.5 py-3">
                    <Link href={`/planners/${planner.id}`} className="text-sm font-bold text-primary">
                      詳細
                    </Link>
                  </td>
                </tr>
              ))}
              {planners.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-sm text-muted-foreground px-3.5 py-6 text-center">
                    まだありません。
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Pagination basePath="/planners/website-url-changes" searchParams={{}} {...pageInfo} />
    </div>
  );
}
