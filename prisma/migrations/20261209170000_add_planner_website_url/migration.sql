-- AlterTable
ALTER TABLE "user_account" ADD COLUMN     "planner_website_url" TEXT,
ADD COLUMN     "planner_website_url_deleted_by_admin_at" TIMESTAMPTZ,
ADD COLUMN     "planner_website_url_previous_url" TEXT,
ADD COLUMN     "planner_website_url_updated_at" TIMESTAMPTZ;
