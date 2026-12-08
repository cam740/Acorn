import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_home_hero" ADD COLUMN "cta_note" varchar;
  ALTER TABLE "pages_blocks_home_hero" ADD COLUMN "rating_text" varchar;
  ALTER TABLE "pages_blocks_home_hero" ADD COLUMN "photo_id" integer;
  ALTER TABLE "_pages_v_blocks_home_hero" ADD COLUMN "cta_note" varchar;
  ALTER TABLE "_pages_v_blocks_home_hero" ADD COLUMN "rating_text" varchar;
  ALTER TABLE "_pages_v_blocks_home_hero" ADD COLUMN "photo_id" integer;
  ALTER TABLE "posts_blocks_home_hero" ADD COLUMN "cta_note" varchar;
  ALTER TABLE "posts_blocks_home_hero" ADD COLUMN "rating_text" varchar;
  ALTER TABLE "posts_blocks_home_hero" ADD COLUMN "photo_id" integer;
  ALTER TABLE "_posts_v_blocks_home_hero" ADD COLUMN "cta_note" varchar;
  ALTER TABLE "_posts_v_blocks_home_hero" ADD COLUMN "rating_text" varchar;
  ALTER TABLE "_posts_v_blocks_home_hero" ADD COLUMN "photo_id" integer;
  ALTER TABLE "pages_blocks_home_hero" ADD CONSTRAINT "pages_blocks_home_hero_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero" ADD CONSTRAINT "_pages_v_blocks_home_hero_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_home_hero" ADD CONSTRAINT "posts_blocks_home_hero_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_home_hero" ADD CONSTRAINT "_posts_v_blocks_home_hero_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_home_hero_photo_idx" ON "pages_blocks_home_hero" USING btree ("photo_id");
  CREATE INDEX "_pages_v_blocks_home_hero_photo_idx" ON "_pages_v_blocks_home_hero" USING btree ("photo_id");
  CREATE INDEX "posts_blocks_home_hero_photo_idx" ON "posts_blocks_home_hero" USING btree ("photo_id");
  CREATE INDEX "_posts_v_blocks_home_hero_photo_idx" ON "_posts_v_blocks_home_hero" USING btree ("photo_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_home_hero" DROP CONSTRAINT "pages_blocks_home_hero_photo_id_media_id_fk";
  
  ALTER TABLE "_pages_v_blocks_home_hero" DROP CONSTRAINT "_pages_v_blocks_home_hero_photo_id_media_id_fk";
  
  ALTER TABLE "posts_blocks_home_hero" DROP CONSTRAINT "posts_blocks_home_hero_photo_id_media_id_fk";
  
  ALTER TABLE "_posts_v_blocks_home_hero" DROP CONSTRAINT "_posts_v_blocks_home_hero_photo_id_media_id_fk";
  
  DROP INDEX "pages_blocks_home_hero_photo_idx";
  DROP INDEX "_pages_v_blocks_home_hero_photo_idx";
  DROP INDEX "posts_blocks_home_hero_photo_idx";
  DROP INDEX "_posts_v_blocks_home_hero_photo_idx";
  ALTER TABLE "pages_blocks_home_hero" DROP COLUMN "cta_note";
  ALTER TABLE "pages_blocks_home_hero" DROP COLUMN "rating_text";
  ALTER TABLE "pages_blocks_home_hero" DROP COLUMN "photo_id";
  ALTER TABLE "_pages_v_blocks_home_hero" DROP COLUMN "cta_note";
  ALTER TABLE "_pages_v_blocks_home_hero" DROP COLUMN "rating_text";
  ALTER TABLE "_pages_v_blocks_home_hero" DROP COLUMN "photo_id";
  ALTER TABLE "posts_blocks_home_hero" DROP COLUMN "cta_note";
  ALTER TABLE "posts_blocks_home_hero" DROP COLUMN "rating_text";
  ALTER TABLE "posts_blocks_home_hero" DROP COLUMN "photo_id";
  ALTER TABLE "_posts_v_blocks_home_hero" DROP COLUMN "cta_note";
  ALTER TABLE "_posts_v_blocks_home_hero" DROP COLUMN "rating_text";
  ALTER TABLE "_posts_v_blocks_home_hero" DROP COLUMN "photo_id";`)
}
