-- スポット一覧(案B、docs/specs/20261221-spot-list-b.md)を本番に出す準備。
-- 本番適用はユーザーの了承のうえ、リリースの流れ(docs/dev-handbook.md 4節)のとおり、
-- このファイルを先に適用し、本番に入ったことを確かめてから、プログラムを出す。

-- AlterTable: 台帳(place_master)に、閉館・休業・移転の印と、「名前だけ」の段・詳細画面から
-- 除く理由の印を追加(どちらも制作のスクリプトで付け外しする。管理者の画面は作らない)
ALTER TABLE "place_master" ADD COLUMN     "closed_status" TEXT,
ADD COLUMN     "closed_status_checked_at" DATE,
ADD COLUMN     "spot_list_excluded_checked_at" DATE,
ADD COLUMN     "spot_list_excluded_reason" TEXT;

-- CreateTable: スポットの記事(place_master_master 1件につき0〜1件)
CREATE TABLE "place_master_article" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "place_master_id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "lead_text" TEXT NOT NULL,
    "sections" JSONB NOT NULL,
    "opened_at" TEXT,
    "status" TEXT NOT NULL DEFAULT 'draft',
    "published_at" TIMESTAMPTZ,
    "created_at" TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMPTZ NOT NULL,

    CONSTRAINT "place_master_article_pkey" PRIMARY KEY ("id")
);

-- セキュリティ2026-12-21指摘c: statusはdraft/pending/publishedの3つだけに制限する
ALTER TABLE "place_master_article" ADD CONSTRAINT "place_master_article_status_check"
    CHECK ("status" IN ('draft', 'pending', 'published'));

-- CreateIndex
CREATE UNIQUE INDEX "place_master_article_place_master_id_key" ON "place_master_article"("place_master_id");

-- CreateIndex
CREATE INDEX "place_master_article_status_idx" ON "place_master_article"("status");

-- AddForeignKey
ALTER TABLE "place_master_article" ADD CONSTRAINT "place_master_article_place_master_id_fkey" FOREIGN KEY ("place_master_id") REFERENCES "place_master"("id") ON DELETE CASCADE ON UPDATE CASCADE;
