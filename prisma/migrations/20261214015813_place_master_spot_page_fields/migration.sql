-- スポットごとのページ(/spot/[id])のための列を追加するだけ(docs/specs/20261214-spot-pages.md)。
-- 列を足すだけなので、本番への適用は反映の指示を待ってから行う。
ALTER TABLE "place_master" ADD COLUMN "intro_text" TEXT;
ALTER TABLE "place_master" ADD COLUMN "intro_verified_at" DATE;
ALTER TABLE "place_master" ADD COLUMN "photo_checked_at" DATE;
