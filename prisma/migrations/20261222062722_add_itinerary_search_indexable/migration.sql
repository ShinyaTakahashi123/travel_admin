-- しおりを、Googleなどの検索サイトに載せるかどうかを管理者が決める印を足すだけ
-- (docs/specs/20261222-review-index-decision.md、ユーザー決定2026-12-22)。
-- 初めはtrue(「載せる」)。列を足すだけなので、本番への適用は反映の指示を待ってから行う。
ALTER TABLE "itinerary" ADD COLUMN     "search_indexable" BOOLEAN NOT NULL DEFAULT true;
