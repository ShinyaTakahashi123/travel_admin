"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deletePlannerWebsiteUrl } from "@/lib/actions";

// プランナーのブログ・サイトのURLの表示と削除。クリックできない文字だけで出す
// (コピーはできる)。書き換えはできない(6-2・6-3節)
export function PlannerWebsiteUrlRow({
  plannerId,
  websiteUrl,
}: {
  plannerId: string;
  websiteUrl: string | null;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm("このURLを削除しますか？本人が自分で新しく設定するまで、URLは出なくなります。")) return;
    startTransition(async () => {
      const result = await deletePlannerWebsiteUrl(plannerId);
      if (!result.ok) {
        alert(result.error);
        return;
      }
      router.refresh();
    });
  }

  return (
    <div className="flex justify-between items-start gap-2">
      <span className="text-muted-foreground">ブログ・サイトのURL</span>
      <span className="text-right break-all select-all">
        {websiteUrl ?? "未設定"}
        {websiteUrl && (
          <button
            onClick={handleDelete}
            disabled={isPending}
            className="block ml-auto mt-1 text-xs text-red-600 underline disabled:opacity-50"
          >
            削除する
          </button>
        )}
      </span>
    </div>
  );
}
