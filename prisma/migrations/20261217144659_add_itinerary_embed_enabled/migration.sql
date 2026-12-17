-- ブログへの埋め込みカード(/embed/itinerary/[id])を、しおりごとに出してよいかの列を
-- 足すだけ(docs/specs/20261217-embed-card.md 追記、ユーザー決定B)。
-- 列を足すだけなので、本番への適用は反映の指示を待ってから行う。
ALTER TABLE "itinerary" ADD COLUMN     "embed_enabled" BOOLEAN NOT NULL DEFAULT false;
