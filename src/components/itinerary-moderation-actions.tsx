"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { hideItinerary, deleteItineraryAsAdmin, setSearchIndexable } from "@/lib/actions";

export function ItineraryModerationActions({
  itineraryId,
  status,
  searchIndexable,
}: {
  itineraryId: string;
  status: string;
  // 承認後に「検索に載せる」を切り替える機能
  // (docs/specs/20261222-review-index-decision.md 決まったこと2)
  searchIndexable: boolean;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [nextValue, setNextValue] = useState(!searchIndexable);
  const [reason, setReason] = useState("");

  function handleHide() {
    if (!confirm("このしおりを非公開にしますか？ユーザーサイトに表示されなくなります。")) return;
    startTransition(async () => {
      const result = await hideItinerary(itineraryId);
      if (!result.ok) {
        alert(result.error);
        return;
      }
      router.refresh();
    });
  }

  function handleDelete() {
    if (!confirm("このしおりを削除しますか？この操作は取り消せません。")) return;
    startTransition(async () => {
      const result = await deleteItineraryAsAdmin(itineraryId);
      if (!result.ok) {
        alert(result.error);
        return;
      }
      router.push("/itineraries");
    });
  }

  function handleToggleSearchIndexable() {
    startTransition(async () => {
      const result = await setSearchIndexable(itineraryId, nextValue, reason);
      if (!result.ok) {
        alert(result.error);
        return;
      }
      setReason("");
      router.refresh();
    });
  }

  return (
    <div className="flex gap-2.5">
      {status !== "private" && status !== "deleted" && (
        <button
          onClick={handleHide}
          disabled={isPending}
          className="bg-red-600 text-white rounded-lg px-4.5 py-2.5 font-bold text-sm disabled:opacity-50"
        >
          非公開にする
        </button>
      )}
      <Dialog onOpenChange={(open) => open && setNextValue(!searchIndexable)}>
        <DialogTrigger className="bg-white border border-border rounded-lg px-4.5 py-2.5 font-bold text-sm">
          検索設定: {searchIndexable ? "載せる" : "載せない"}
        </DialogTrigger>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>検索に載せるかどうかを変える</DialogTitle>
            <DialogDescription>
              Googleなどの検索サイトに載せるかどうかです。しおりえの中の検索・一覧には今までどおり表示されます。
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setNextValue(true)}
                className={`flex-1 text-sm font-bold px-3 py-2 rounded-lg border ${
                  nextValue ? "bg-secondary border-[#C7CBFA] text-secondary-foreground" : "border-border bg-white"
                }`}
              >
                載せる
              </button>
              <button
                type="button"
                onClick={() => setNextValue(false)}
                className={`flex-1 text-sm font-bold px-3 py-2 rounded-lg border ${
                  !nextValue ? "bg-secondary border-[#C7CBFA] text-secondary-foreground" : "border-border bg-white"
                }`}
              >
                載せない
              </button>
            </div>
            <div>
              <div className="text-sm font-bold text-muted-foreground mb-2">理由のメモ（任意、記録に残ります）</div>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                maxLength={200}
                rows={3}
                className="w-full border border-input rounded-lg px-3 py-2.5 text-base"
              />
            </div>
            <DialogFooter>
              <button
                onClick={handleToggleSearchIndexable}
                disabled={isPending || nextValue === searchIndexable}
                className="bg-primary text-primary-foreground rounded-lg px-5.5 py-2.5 font-bold text-base disabled:opacity-50"
              >
                この内容で変更する
              </button>
            </DialogFooter>
          </div>
        </DialogContent>
      </Dialog>
      <button
        onClick={handleDelete}
        disabled={isPending}
        className="bg-white border border-red-300 text-red-600 rounded-lg px-4.5 py-2.5 font-bold text-sm disabled:opacity-50"
      >
        削除する
      </button>
    </div>
  );
}
