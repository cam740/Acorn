import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_post_grid_parent_crumb_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_svc_reviews_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_grid_sectors_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_panels_panels_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_panels_panels_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_svc_rows_rows_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_rows_rows_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_svc_rows_rows_link_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_rows_rows_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_pages_blocks_svc_icon_cards_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_icon_cards_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_svc_icon_cards_strip_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_icon_cards_strip_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_svc_icon_cards_per_view" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_svc_icon_cards_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum_pages_blocks_svc_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_cta_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_svc_form_phone_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_cards_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_cards_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_svc_cards_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_svc_cards_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_pages_blocks_svc_areas_regions_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_post_grid_parent_crumb_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_reviews_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_grid_sectors_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_panels_panels_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_panels_panels_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_rows_rows_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_rows_rows_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_rows_rows_link_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_rows_rows_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_icon_cards_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_icon_cards_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_icon_cards_strip_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_icon_cards_strip_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_icon_cards_per_view" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_icon_cards_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_cta_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_form_phone_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_cards_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_cards_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_cards_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_cards_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__pages_v_blocks_svc_areas_regions_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_post_grid_parent_crumb_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_svc_reviews_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_grid_sectors_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_panels_panels_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_panels_panels_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_svc_rows_rows_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_rows_rows_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_svc_rows_rows_link_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_rows_rows_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum_posts_blocks_svc_icon_cards_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_icon_cards_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_svc_icon_cards_strip_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_icon_cards_strip_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_svc_icon_cards_per_view" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_posts_blocks_svc_icon_cards_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum_posts_blocks_svc_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_cta_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_svc_form_phone_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_cards_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_cards_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_svc_cards_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_svc_cards_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum_posts_blocks_svc_areas_regions_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_post_grid_parent_crumb_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_reviews_reviews_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_grid_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_grid_sectors_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_panels_panels_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_panels_panels_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_rows_rows_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_rows_rows_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_rows_rows_link_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_rows_rows_heading_level" AS ENUM('h2', 'h3');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_icon_cards_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_icon_cards_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_icon_cards_strip_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_icon_cards_strip_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_icon_cards_per_view" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_icon_cards_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_cta_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_cta_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_form_phone_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_cards_cards_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_cards_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_cards_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_cards_columns" AS ENUM('2', '3', '4');
  CREATE TYPE "public"."enum__posts_v_blocks_svc_areas_regions_link_type" AS ENUM('reference', 'custom');
  CREATE TABLE "pages_blocks_svc_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_svc_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_svc_hero_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_svc_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"photo_id" integer,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"dark" boolean DEFAULT false,
  	"rating_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_trust_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"logo_id" integer,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"kicker" varchar DEFAULT 'What our customers say',
  	"score" varchar,
  	"score_label" varchar,
  	"reviews_link_type" "enum_pages_blocks_svc_reviews_reviews_link_type" DEFAULT 'custom',
  	"reviews_link_new_tab" boolean,
  	"reviews_link_url" varchar,
  	"reviews_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum_pages_blocks_svc_grid_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"variant" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_grid_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"link_type" "enum_pages_blocks_svc_grid_sectors_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"sector_heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_panels_panels_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_svc_panels_panels_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_svc_panels_panels_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_svc_panels_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"content" jsonb
  );
  
  CREATE TABLE "pages_blocks_svc_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"after" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_rows_rows_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb
  );
  
  CREATE TABLE "pages_blocks_svc_rows_rows_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_svc_rows_rows_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_svc_rows_rows_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_svc_rows_rows_link_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"link_type" "enum_pages_blocks_svc_rows_rows_link_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"heading" varchar,
  	"heading_level" "enum_pages_blocks_svc_rows_rows_heading_level" DEFAULT 'h2',
  	"content" jsonb,
  	"more" jsonb,
  	"more_label" varchar,
  	"drop_title" varchar,
  	"drop_list" jsonb,
  	"drop_open" boolean,
  	"after" jsonb,
  	"image_id" integer,
  	"flip" boolean,
  	"anchor" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_icon_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"image_id" integer,
  	"title" varchar,
  	"content" jsonb,
  	"more_title" varchar,
  	"more" jsonb
  );
  
  CREATE TABLE "pages_blocks_svc_icon_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_svc_icon_cards_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_svc_icon_cards_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_svc_icon_cards_strip_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_svc_icon_cards_strip_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_svc_icon_cards_strip_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_svc_icon_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"per_view" "enum_pages_blocks_svc_icon_cards_per_view" DEFAULT '4',
  	"layout" "enum_pages_blocks_svc_icon_cards_layout" DEFAULT 'carousel',
  	"numbered" varchar,
  	"image_id" integer,
  	"after" jsonb,
  	"strip_icon" varchar,
  	"strip_title" varchar,
  	"strip_text" varchar,
  	"accred_heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" jsonb,
  	"content" jsonb,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_svc_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hide_step_label" boolean,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_svc_cta_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_svc_cta_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_svc_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"icon" varchar,
  	"content" jsonb,
  	"grey" boolean DEFAULT false,
  	"dark" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "pages_blocks_svc_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"after" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"phone_link_type" "enum_pages_blocks_svc_form_phone_link_type" DEFAULT 'custom',
  	"phone_link_new_tab" boolean,
  	"phone_link_url" varchar,
  	"phone_link_label" varchar,
  	"form_id" integer,
  	"anchor" varchar DEFAULT 'book',
  	"service" varchar,
  	"submit_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon" varchar,
  	"title" varchar,
  	"text" jsonb,
  	"link_type" "enum_pages_blocks_svc_cards_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_svc_cards_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_svc_cards_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_svc_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"columns" "enum_pages_blocks_svc_cards_columns" DEFAULT '3',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_areas_regions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_svc_areas_regions_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_svc_areas_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region" varchar,
  	"towns" jsonb
  );
  
  CREATE TABLE "pages_blocks_svc_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"towns_label" varchar DEFAULT 'Show all towns we cover',
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_svc_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_svc_hero_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"photo_id" integer,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"dark" boolean DEFAULT false,
  	"rating_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_trust_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"logo_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"kicker" varchar DEFAULT 'What our customers say',
  	"score" varchar,
  	"score_label" varchar,
  	"reviews_link_type" "enum__pages_v_blocks_svc_reviews_reviews_link_type" DEFAULT 'custom',
  	"reviews_link_new_tab" boolean,
  	"reviews_link_url" varchar,
  	"reviews_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum__pages_v_blocks_svc_grid_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"variant" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_grid_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"link_type" "enum__pages_v_blocks_svc_grid_sectors_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"sector_heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_panels_panels_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_svc_panels_panels_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_svc_panels_panels_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_panels_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"after" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_rows_rows_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_rows_rows_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_svc_rows_rows_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_svc_rows_rows_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_rows_rows_link_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"link_type" "enum__pages_v_blocks_svc_rows_rows_link_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"heading" varchar,
  	"heading_level" "enum__pages_v_blocks_svc_rows_rows_heading_level" DEFAULT 'h2',
  	"content" jsonb,
  	"more" jsonb,
  	"more_label" varchar,
  	"drop_title" varchar,
  	"drop_list" jsonb,
  	"drop_open" boolean,
  	"after" jsonb,
  	"image_id" integer,
  	"flip" boolean,
  	"anchor" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_icon_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"image_id" integer,
  	"title" varchar,
  	"content" jsonb,
  	"more_title" varchar,
  	"more" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_icon_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_svc_icon_cards_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_svc_icon_cards_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_icon_cards_strip_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_svc_icon_cards_strip_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_svc_icon_cards_strip_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_icon_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"per_view" "enum__pages_v_blocks_svc_icon_cards_per_view" DEFAULT '4',
  	"layout" "enum__pages_v_blocks_svc_icon_cards_layout" DEFAULT 'carousel',
  	"numbered" varchar,
  	"image_id" integer,
  	"after" jsonb,
  	"strip_icon" varchar,
  	"strip_title" varchar,
  	"strip_text" varchar,
  	"accred_heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" jsonb,
  	"content" jsonb,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hide_step_label" boolean,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_svc_cta_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_svc_cta_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"icon" varchar,
  	"content" jsonb,
  	"grey" boolean DEFAULT false,
  	"dark" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"after" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"phone_link_type" "enum__pages_v_blocks_svc_form_phone_link_type" DEFAULT 'custom',
  	"phone_link_new_tab" boolean,
  	"phone_link_url" varchar,
  	"phone_link_label" varchar,
  	"form_id" integer,
  	"anchor" varchar DEFAULT 'book',
  	"service" varchar,
  	"submit_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon" varchar,
  	"title" varchar,
  	"text" jsonb,
  	"link_type" "enum__pages_v_blocks_svc_cards_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_svc_cards_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_svc_cards_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"columns" "enum__pages_v_blocks_svc_cards_columns" DEFAULT '3',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_areas_regions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_svc_areas_regions_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_areas_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"region" varchar,
  	"towns" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_svc_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"towns_label" varchar DEFAULT 'Show all towns we cover',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_svc_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_svc_hero_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_svc_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"photo_id" integer,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"dark" boolean DEFAULT false,
  	"rating_text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_trust_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"logo_id" integer,
  	"title" varchar,
  	"text" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"kicker" varchar DEFAULT 'What our customers say',
  	"score" varchar,
  	"score_label" varchar,
  	"reviews_link_type" "enum_posts_blocks_svc_reviews_reviews_link_type" DEFAULT 'custom',
  	"reviews_link_new_tab" boolean,
  	"reviews_link_url" varchar,
  	"reviews_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum_posts_blocks_svc_grid_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"variant" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_grid_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"link_type" "enum_posts_blocks_svc_grid_sectors_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"sector_heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_panels_panels_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_svc_panels_panels_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_svc_panels_panels_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_svc_panels_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"content" jsonb
  );
  
  CREATE TABLE "posts_blocks_svc_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"after" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_rows_rows_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb
  );
  
  CREATE TABLE "posts_blocks_svc_rows_rows_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_svc_rows_rows_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_svc_rows_rows_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_svc_rows_rows_link_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"link_type" "enum_posts_blocks_svc_rows_rows_link_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"heading" varchar,
  	"heading_level" "enum_posts_blocks_svc_rows_rows_heading_level" DEFAULT 'h2',
  	"content" jsonb,
  	"more" jsonb,
  	"more_label" varchar,
  	"drop_title" varchar,
  	"drop_list" jsonb,
  	"drop_open" boolean,
  	"after" jsonb,
  	"image_id" integer,
  	"flip" boolean,
  	"anchor" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_icon_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"image_id" integer,
  	"title" varchar,
  	"content" jsonb,
  	"more_title" varchar,
  	"more" jsonb
  );
  
  CREATE TABLE "posts_blocks_svc_icon_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_svc_icon_cards_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_svc_icon_cards_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_svc_icon_cards_strip_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_svc_icon_cards_strip_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_svc_icon_cards_strip_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_svc_icon_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"per_view" "enum_posts_blocks_svc_icon_cards_per_view" DEFAULT '4',
  	"layout" "enum_posts_blocks_svc_icon_cards_layout" DEFAULT 'carousel',
  	"numbered" varchar,
  	"image_id" integer,
  	"after" jsonb,
  	"strip_icon" varchar,
  	"strip_title" varchar,
  	"strip_text" varchar,
  	"accred_heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" jsonb,
  	"content" jsonb,
  	"image_id" integer
  );
  
  CREATE TABLE "posts_blocks_svc_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hide_step_label" boolean,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_svc_cta_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_svc_cta_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_svc_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"icon" varchar,
  	"content" jsonb,
  	"grey" boolean DEFAULT false,
  	"dark" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "posts_blocks_svc_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"after" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"phone_link_type" "enum_posts_blocks_svc_form_phone_link_type" DEFAULT 'custom',
  	"phone_link_new_tab" boolean,
  	"phone_link_url" varchar,
  	"phone_link_label" varchar,
  	"form_id" integer,
  	"anchor" varchar DEFAULT 'book',
  	"service" varchar,
  	"submit_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon" varchar,
  	"title" varchar,
  	"text" jsonb,
  	"link_type" "enum_posts_blocks_svc_cards_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_svc_cards_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_svc_cards_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_svc_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"columns" "enum_posts_blocks_svc_cards_columns" DEFAULT '3',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_areas_regions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_svc_areas_regions_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "posts_blocks_svc_areas_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"region" varchar,
  	"towns" jsonb
  );
  
  CREATE TABLE "posts_blocks_svc_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"towns_label" varchar DEFAULT 'Show all towns we cover',
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_svc_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_svc_hero_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"photo_id" integer,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"dark" boolean DEFAULT false,
  	"rating_text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_trust_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"logo_id" integer,
  	"title" varchar,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_trust" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"kicker" varchar DEFAULT 'What our customers say',
  	"score" varchar,
  	"score_label" varchar,
  	"reviews_link_type" "enum__posts_v_blocks_svc_reviews_reviews_link_type" DEFAULT 'custom',
  	"reviews_link_new_tab" boolean,
  	"reviews_link_url" varchar,
  	"reviews_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_grid_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"text" varchar,
  	"link_type" "enum__posts_v_blocks_svc_grid_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"variant" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_grid_sectors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"link_type" "enum__posts_v_blocks_svc_grid_sectors_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"sector_heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_panels_panels_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_svc_panels_panels_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_svc_panels_panels_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_panels_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"title" varchar,
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_panels" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"after" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_rows_rows_accordion" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_rows_rows_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_svc_rows_rows_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_svc_rows_rows_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_rows_rows_link_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"link_type" "enum__posts_v_blocks_svc_rows_rows_link_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_rows_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kicker" varchar,
  	"heading" varchar,
  	"heading_level" "enum__posts_v_blocks_svc_rows_rows_heading_level" DEFAULT 'h2',
  	"content" jsonb,
  	"more" jsonb,
  	"more_label" varchar,
  	"drop_title" varchar,
  	"drop_list" jsonb,
  	"drop_open" boolean,
  	"after" jsonb,
  	"image_id" integer,
  	"flip" boolean,
  	"anchor" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_icon_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" varchar,
  	"image_id" integer,
  	"title" varchar,
  	"content" jsonb,
  	"more_title" varchar,
  	"more" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_icon_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_svc_icon_cards_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_svc_icon_cards_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_icon_cards_strip_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_svc_icon_cards_strip_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_svc_icon_cards_strip_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_icon_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"per_view" "enum__posts_v_blocks_svc_icon_cards_per_view" DEFAULT '4',
  	"layout" "enum__posts_v_blocks_svc_icon_cards_layout" DEFAULT 'carousel',
  	"numbered" varchar,
  	"image_id" integer,
  	"after" jsonb,
  	"strip_icon" varchar,
  	"strip_title" varchar,
  	"strip_text" varchar,
  	"accred_heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_process_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"lead" jsonb,
  	"content" jsonb,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hide_step_label" boolean,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_cta_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_svc_cta_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_svc_cta_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"icon" varchar,
  	"content" jsonb,
  	"grey" boolean DEFAULT false,
  	"dark" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"after" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"phone_link_type" "enum__posts_v_blocks_svc_form_phone_link_type" DEFAULT 'custom',
  	"phone_link_new_tab" boolean,
  	"phone_link_url" varchar,
  	"phone_link_label" varchar,
  	"form_id" integer,
  	"anchor" varchar DEFAULT 'book',
  	"service" varchar,
  	"submit_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_cards_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"icon" varchar,
  	"title" varchar,
  	"text" jsonb,
  	"link_type" "enum__posts_v_blocks_svc_cards_cards_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_svc_cards_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_svc_cards_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"columns" "enum__posts_v_blocks_svc_cards_columns" DEFAULT '3',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_areas_regions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_svc_areas_regions_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_areas_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"region" varchar,
  	"towns" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_svc_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"anchor" varchar,
  	"intro" jsonb,
  	"grey" boolean DEFAULT false,
  	"towns_label" varchar DEFAULT 'Show all towns we cover',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_post_grid" ALTER COLUMN "per_page" SET DEFAULT 24;
  ALTER TABLE "_pages_v_blocks_post_grid" ALTER COLUMN "per_page" SET DEFAULT 24;
  ALTER TABLE "posts_blocks_post_grid" ALTER COLUMN "per_page" SET DEFAULT 24;
  ALTER TABLE "_posts_v_blocks_post_grid" ALTER COLUMN "per_page" SET DEFAULT 24;
  ALTER TABLE "settings" ALTER COLUMN "blog_breadcrumb_label" SET DEFAULT 'Help and Guidance';
  ALTER TABLE "pages_blocks_post_grid" ADD COLUMN "intro" varchar;
  ALTER TABLE "pages_blocks_post_grid" ADD COLUMN "parent_crumb_type" "enum_pages_blocks_post_grid_parent_crumb_type" DEFAULT 'custom';
  ALTER TABLE "pages_blocks_post_grid" ADD COLUMN "parent_crumb_new_tab" boolean;
  ALTER TABLE "pages_blocks_post_grid" ADD COLUMN "parent_crumb_url" varchar;
  ALTER TABLE "pages_blocks_post_grid" ADD COLUMN "parent_crumb_label" varchar;
  ALTER TABLE "_pages_v_blocks_post_grid" ADD COLUMN "intro" varchar;
  ALTER TABLE "_pages_v_blocks_post_grid" ADD COLUMN "parent_crumb_type" "enum__pages_v_blocks_post_grid_parent_crumb_type" DEFAULT 'custom';
  ALTER TABLE "_pages_v_blocks_post_grid" ADD COLUMN "parent_crumb_new_tab" boolean;
  ALTER TABLE "_pages_v_blocks_post_grid" ADD COLUMN "parent_crumb_url" varchar;
  ALTER TABLE "_pages_v_blocks_post_grid" ADD COLUMN "parent_crumb_label" varchar;
  ALTER TABLE "posts_blocks_post_grid" ADD COLUMN "intro" varchar;
  ALTER TABLE "posts_blocks_post_grid" ADD COLUMN "parent_crumb_type" "enum_posts_blocks_post_grid_parent_crumb_type" DEFAULT 'custom';
  ALTER TABLE "posts_blocks_post_grid" ADD COLUMN "parent_crumb_new_tab" boolean;
  ALTER TABLE "posts_blocks_post_grid" ADD COLUMN "parent_crumb_url" varchar;
  ALTER TABLE "posts_blocks_post_grid" ADD COLUMN "parent_crumb_label" varchar;
  ALTER TABLE "posts" ADD COLUMN "related_heading" varchar;
  ALTER TABLE "posts" ADD COLUMN "cta_heading" varchar;
  ALTER TABLE "posts" ADD COLUMN "cta_text" varchar;
  ALTER TABLE "posts" ADD COLUMN "cta_button_label" varchar;
  ALTER TABLE "posts" ADD COLUMN "cta_service" varchar;
  ALTER TABLE "_posts_v_blocks_post_grid" ADD COLUMN "intro" varchar;
  ALTER TABLE "_posts_v_blocks_post_grid" ADD COLUMN "parent_crumb_type" "enum__posts_v_blocks_post_grid_parent_crumb_type" DEFAULT 'custom';
  ALTER TABLE "_posts_v_blocks_post_grid" ADD COLUMN "parent_crumb_new_tab" boolean;
  ALTER TABLE "_posts_v_blocks_post_grid" ADD COLUMN "parent_crumb_url" varchar;
  ALTER TABLE "_posts_v_blocks_post_grid" ADD COLUMN "parent_crumb_label" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_related_heading" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_cta_heading" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_cta_text" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_cta_button_label" varchar;
  ALTER TABLE "_posts_v" ADD COLUMN "version_cta_service" varchar;
  ALTER TABLE "pages_blocks_svc_hero_links" ADD CONSTRAINT "pages_blocks_svc_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_hero" ADD CONSTRAINT "pages_blocks_svc_hero_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_hero" ADD CONSTRAINT "pages_blocks_svc_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_trust_items" ADD CONSTRAINT "pages_blocks_svc_trust_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_trust_items" ADD CONSTRAINT "pages_blocks_svc_trust_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_trust"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_trust" ADD CONSTRAINT "pages_blocks_svc_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_reviews" ADD CONSTRAINT "pages_blocks_svc_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_grid_items" ADD CONSTRAINT "pages_blocks_svc_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_grid_sectors" ADD CONSTRAINT "pages_blocks_svc_grid_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_grid" ADD CONSTRAINT "pages_blocks_svc_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_panels_panels_links" ADD CONSTRAINT "pages_blocks_svc_panels_panels_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_panels_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_panels_panels" ADD CONSTRAINT "pages_blocks_svc_panels_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_panels" ADD CONSTRAINT "pages_blocks_svc_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_rows_rows_accordion" ADD CONSTRAINT "pages_blocks_svc_rows_rows_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_rows_rows_links" ADD CONSTRAINT "pages_blocks_svc_rows_rows_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_rows_rows_link_cards" ADD CONSTRAINT "pages_blocks_svc_rows_rows_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_rows_rows" ADD CONSTRAINT "pages_blocks_svc_rows_rows_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_rows_rows" ADD CONSTRAINT "pages_blocks_svc_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_rows" ADD CONSTRAINT "pages_blocks_svc_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_icon_cards_cards" ADD CONSTRAINT "pages_blocks_svc_icon_cards_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_icon_cards_cards" ADD CONSTRAINT "pages_blocks_svc_icon_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_icon_cards_links" ADD CONSTRAINT "pages_blocks_svc_icon_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_icon_cards_strip_links" ADD CONSTRAINT "pages_blocks_svc_icon_cards_strip_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_icon_cards" ADD CONSTRAINT "pages_blocks_svc_icon_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_icon_cards" ADD CONSTRAINT "pages_blocks_svc_icon_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_process_steps" ADD CONSTRAINT "pages_blocks_svc_process_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_process_steps" ADD CONSTRAINT "pages_blocks_svc_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_process" ADD CONSTRAINT "pages_blocks_svc_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_cta_links" ADD CONSTRAINT "pages_blocks_svc_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_cta" ADD CONSTRAINT "pages_blocks_svc_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_faq_items" ADD CONSTRAINT "pages_blocks_svc_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_faq" ADD CONSTRAINT "pages_blocks_svc_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_form" ADD CONSTRAINT "pages_blocks_svc_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_form" ADD CONSTRAINT "pages_blocks_svc_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_cards_cards" ADD CONSTRAINT "pages_blocks_svc_cards_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_cards_cards" ADD CONSTRAINT "pages_blocks_svc_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_cards_links" ADD CONSTRAINT "pages_blocks_svc_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_cards" ADD CONSTRAINT "pages_blocks_svc_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_areas_regions" ADD CONSTRAINT "pages_blocks_svc_areas_regions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_areas_groups" ADD CONSTRAINT "pages_blocks_svc_areas_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_svc_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_svc_areas" ADD CONSTRAINT "pages_blocks_svc_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_hero_links" ADD CONSTRAINT "_pages_v_blocks_svc_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_hero" ADD CONSTRAINT "_pages_v_blocks_svc_hero_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_hero" ADD CONSTRAINT "_pages_v_blocks_svc_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_trust_items" ADD CONSTRAINT "_pages_v_blocks_svc_trust_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_trust_items" ADD CONSTRAINT "_pages_v_blocks_svc_trust_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_trust"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_trust" ADD CONSTRAINT "_pages_v_blocks_svc_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_reviews" ADD CONSTRAINT "_pages_v_blocks_svc_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_grid_items" ADD CONSTRAINT "_pages_v_blocks_svc_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_grid_sectors" ADD CONSTRAINT "_pages_v_blocks_svc_grid_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_grid" ADD CONSTRAINT "_pages_v_blocks_svc_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_panels_panels_links" ADD CONSTRAINT "_pages_v_blocks_svc_panels_panels_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_panels_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_panels_panels" ADD CONSTRAINT "_pages_v_blocks_svc_panels_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_panels" ADD CONSTRAINT "_pages_v_blocks_svc_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_rows_rows_accordion" ADD CONSTRAINT "_pages_v_blocks_svc_rows_rows_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_rows_rows_links" ADD CONSTRAINT "_pages_v_blocks_svc_rows_rows_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_rows_rows_link_cards" ADD CONSTRAINT "_pages_v_blocks_svc_rows_rows_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_rows_rows" ADD CONSTRAINT "_pages_v_blocks_svc_rows_rows_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_rows_rows" ADD CONSTRAINT "_pages_v_blocks_svc_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_rows" ADD CONSTRAINT "_pages_v_blocks_svc_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_icon_cards_cards" ADD CONSTRAINT "_pages_v_blocks_svc_icon_cards_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_icon_cards_cards" ADD CONSTRAINT "_pages_v_blocks_svc_icon_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_icon_cards_links" ADD CONSTRAINT "_pages_v_blocks_svc_icon_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_icon_cards_strip_links" ADD CONSTRAINT "_pages_v_blocks_svc_icon_cards_strip_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_icon_cards" ADD CONSTRAINT "_pages_v_blocks_svc_icon_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_icon_cards" ADD CONSTRAINT "_pages_v_blocks_svc_icon_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_process_steps" ADD CONSTRAINT "_pages_v_blocks_svc_process_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_process_steps" ADD CONSTRAINT "_pages_v_blocks_svc_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_process" ADD CONSTRAINT "_pages_v_blocks_svc_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_cta_links" ADD CONSTRAINT "_pages_v_blocks_svc_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_cta" ADD CONSTRAINT "_pages_v_blocks_svc_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_faq_items" ADD CONSTRAINT "_pages_v_blocks_svc_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_faq" ADD CONSTRAINT "_pages_v_blocks_svc_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_form" ADD CONSTRAINT "_pages_v_blocks_svc_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_form" ADD CONSTRAINT "_pages_v_blocks_svc_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_cards_cards" ADD CONSTRAINT "_pages_v_blocks_svc_cards_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_cards_cards" ADD CONSTRAINT "_pages_v_blocks_svc_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_cards_links" ADD CONSTRAINT "_pages_v_blocks_svc_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_cards" ADD CONSTRAINT "_pages_v_blocks_svc_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_areas_regions" ADD CONSTRAINT "_pages_v_blocks_svc_areas_regions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_areas_groups" ADD CONSTRAINT "_pages_v_blocks_svc_areas_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_svc_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_svc_areas" ADD CONSTRAINT "_pages_v_blocks_svc_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_hero_links" ADD CONSTRAINT "posts_blocks_svc_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_hero" ADD CONSTRAINT "posts_blocks_svc_hero_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_hero" ADD CONSTRAINT "posts_blocks_svc_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_trust_items" ADD CONSTRAINT "posts_blocks_svc_trust_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_trust_items" ADD CONSTRAINT "posts_blocks_svc_trust_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_trust"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_trust" ADD CONSTRAINT "posts_blocks_svc_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_reviews" ADD CONSTRAINT "posts_blocks_svc_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_grid_items" ADD CONSTRAINT "posts_blocks_svc_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_grid_sectors" ADD CONSTRAINT "posts_blocks_svc_grid_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_grid" ADD CONSTRAINT "posts_blocks_svc_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_panels_panels_links" ADD CONSTRAINT "posts_blocks_svc_panels_panels_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_panels_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_panels_panels" ADD CONSTRAINT "posts_blocks_svc_panels_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_panels" ADD CONSTRAINT "posts_blocks_svc_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_rows_rows_accordion" ADD CONSTRAINT "posts_blocks_svc_rows_rows_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_rows_rows_links" ADD CONSTRAINT "posts_blocks_svc_rows_rows_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_rows_rows_link_cards" ADD CONSTRAINT "posts_blocks_svc_rows_rows_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_rows_rows" ADD CONSTRAINT "posts_blocks_svc_rows_rows_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_rows_rows" ADD CONSTRAINT "posts_blocks_svc_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_rows" ADD CONSTRAINT "posts_blocks_svc_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_icon_cards_cards" ADD CONSTRAINT "posts_blocks_svc_icon_cards_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_icon_cards_cards" ADD CONSTRAINT "posts_blocks_svc_icon_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_icon_cards_links" ADD CONSTRAINT "posts_blocks_svc_icon_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_icon_cards_strip_links" ADD CONSTRAINT "posts_blocks_svc_icon_cards_strip_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_icon_cards" ADD CONSTRAINT "posts_blocks_svc_icon_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_icon_cards" ADD CONSTRAINT "posts_blocks_svc_icon_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_process_steps" ADD CONSTRAINT "posts_blocks_svc_process_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_process_steps" ADD CONSTRAINT "posts_blocks_svc_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_process" ADD CONSTRAINT "posts_blocks_svc_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_cta_links" ADD CONSTRAINT "posts_blocks_svc_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_cta" ADD CONSTRAINT "posts_blocks_svc_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_faq_items" ADD CONSTRAINT "posts_blocks_svc_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_faq" ADD CONSTRAINT "posts_blocks_svc_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_form" ADD CONSTRAINT "posts_blocks_svc_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_form" ADD CONSTRAINT "posts_blocks_svc_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_cards_cards" ADD CONSTRAINT "posts_blocks_svc_cards_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_cards_cards" ADD CONSTRAINT "posts_blocks_svc_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_cards_links" ADD CONSTRAINT "posts_blocks_svc_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_cards" ADD CONSTRAINT "posts_blocks_svc_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_areas_regions" ADD CONSTRAINT "posts_blocks_svc_areas_regions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_areas_groups" ADD CONSTRAINT "posts_blocks_svc_areas_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_svc_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_svc_areas" ADD CONSTRAINT "posts_blocks_svc_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_hero_links" ADD CONSTRAINT "_posts_v_blocks_svc_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_hero" ADD CONSTRAINT "_posts_v_blocks_svc_hero_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_hero" ADD CONSTRAINT "_posts_v_blocks_svc_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_trust_items" ADD CONSTRAINT "_posts_v_blocks_svc_trust_items_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_trust_items" ADD CONSTRAINT "_posts_v_blocks_svc_trust_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_trust"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_trust" ADD CONSTRAINT "_posts_v_blocks_svc_trust_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_reviews" ADD CONSTRAINT "_posts_v_blocks_svc_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_grid_items" ADD CONSTRAINT "_posts_v_blocks_svc_grid_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_grid_sectors" ADD CONSTRAINT "_posts_v_blocks_svc_grid_sectors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_grid" ADD CONSTRAINT "_posts_v_blocks_svc_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_panels_panels_links" ADD CONSTRAINT "_posts_v_blocks_svc_panels_panels_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_panels_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_panels_panels" ADD CONSTRAINT "_posts_v_blocks_svc_panels_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_panels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_panels" ADD CONSTRAINT "_posts_v_blocks_svc_panels_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_rows_rows_accordion" ADD CONSTRAINT "_posts_v_blocks_svc_rows_rows_accordion_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_rows_rows_links" ADD CONSTRAINT "_posts_v_blocks_svc_rows_rows_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_rows_rows_link_cards" ADD CONSTRAINT "_posts_v_blocks_svc_rows_rows_link_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_rows_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_rows_rows" ADD CONSTRAINT "_posts_v_blocks_svc_rows_rows_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_rows_rows" ADD CONSTRAINT "_posts_v_blocks_svc_rows_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_rows" ADD CONSTRAINT "_posts_v_blocks_svc_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_icon_cards_cards" ADD CONSTRAINT "_posts_v_blocks_svc_icon_cards_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_icon_cards_cards" ADD CONSTRAINT "_posts_v_blocks_svc_icon_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_icon_cards_links" ADD CONSTRAINT "_posts_v_blocks_svc_icon_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_icon_cards_strip_links" ADD CONSTRAINT "_posts_v_blocks_svc_icon_cards_strip_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_icon_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_icon_cards" ADD CONSTRAINT "_posts_v_blocks_svc_icon_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_icon_cards" ADD CONSTRAINT "_posts_v_blocks_svc_icon_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_process_steps" ADD CONSTRAINT "_posts_v_blocks_svc_process_steps_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_process_steps" ADD CONSTRAINT "_posts_v_blocks_svc_process_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_process"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_process" ADD CONSTRAINT "_posts_v_blocks_svc_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_cta_links" ADD CONSTRAINT "_posts_v_blocks_svc_cta_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_cta" ADD CONSTRAINT "_posts_v_blocks_svc_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_faq_items" ADD CONSTRAINT "_posts_v_blocks_svc_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_faq" ADD CONSTRAINT "_posts_v_blocks_svc_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_form" ADD CONSTRAINT "_posts_v_blocks_svc_form_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_form" ADD CONSTRAINT "_posts_v_blocks_svc_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_cards_cards" ADD CONSTRAINT "_posts_v_blocks_svc_cards_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_cards_cards" ADD CONSTRAINT "_posts_v_blocks_svc_cards_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_cards_links" ADD CONSTRAINT "_posts_v_blocks_svc_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_cards" ADD CONSTRAINT "_posts_v_blocks_svc_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_areas_regions" ADD CONSTRAINT "_posts_v_blocks_svc_areas_regions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_areas_groups" ADD CONSTRAINT "_posts_v_blocks_svc_areas_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_svc_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_svc_areas" ADD CONSTRAINT "_posts_v_blocks_svc_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_svc_hero_links_order_idx" ON "pages_blocks_svc_hero_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_hero_links_parent_id_idx" ON "pages_blocks_svc_hero_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_hero_order_idx" ON "pages_blocks_svc_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_hero_parent_id_idx" ON "pages_blocks_svc_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_hero_path_idx" ON "pages_blocks_svc_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_hero_photo_idx" ON "pages_blocks_svc_hero" USING btree ("photo_id");
  CREATE INDEX "pages_blocks_svc_trust_items_order_idx" ON "pages_blocks_svc_trust_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_trust_items_parent_id_idx" ON "pages_blocks_svc_trust_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_trust_items_logo_idx" ON "pages_blocks_svc_trust_items" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_svc_trust_order_idx" ON "pages_blocks_svc_trust" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_trust_parent_id_idx" ON "pages_blocks_svc_trust" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_trust_path_idx" ON "pages_blocks_svc_trust" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_reviews_order_idx" ON "pages_blocks_svc_reviews" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_reviews_parent_id_idx" ON "pages_blocks_svc_reviews" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_reviews_path_idx" ON "pages_blocks_svc_reviews" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_grid_items_order_idx" ON "pages_blocks_svc_grid_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_grid_items_parent_id_idx" ON "pages_blocks_svc_grid_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_grid_sectors_order_idx" ON "pages_blocks_svc_grid_sectors" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_grid_sectors_parent_id_idx" ON "pages_blocks_svc_grid_sectors" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_grid_order_idx" ON "pages_blocks_svc_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_grid_parent_id_idx" ON "pages_blocks_svc_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_grid_path_idx" ON "pages_blocks_svc_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_panels_panels_links_order_idx" ON "pages_blocks_svc_panels_panels_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_panels_panels_links_parent_id_idx" ON "pages_blocks_svc_panels_panels_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_panels_panels_order_idx" ON "pages_blocks_svc_panels_panels" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_panels_panels_parent_id_idx" ON "pages_blocks_svc_panels_panels" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_panels_order_idx" ON "pages_blocks_svc_panels" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_panels_parent_id_idx" ON "pages_blocks_svc_panels" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_panels_path_idx" ON "pages_blocks_svc_panels" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_rows_rows_accordion_order_idx" ON "pages_blocks_svc_rows_rows_accordion" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_rows_rows_accordion_parent_id_idx" ON "pages_blocks_svc_rows_rows_accordion" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_rows_rows_links_order_idx" ON "pages_blocks_svc_rows_rows_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_rows_rows_links_parent_id_idx" ON "pages_blocks_svc_rows_rows_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_rows_rows_link_cards_order_idx" ON "pages_blocks_svc_rows_rows_link_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_rows_rows_link_cards_parent_id_idx" ON "pages_blocks_svc_rows_rows_link_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_rows_rows_order_idx" ON "pages_blocks_svc_rows_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_rows_rows_parent_id_idx" ON "pages_blocks_svc_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_rows_rows_image_idx" ON "pages_blocks_svc_rows_rows" USING btree ("image_id");
  CREATE INDEX "pages_blocks_svc_rows_order_idx" ON "pages_blocks_svc_rows" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_rows_parent_id_idx" ON "pages_blocks_svc_rows" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_rows_path_idx" ON "pages_blocks_svc_rows" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_icon_cards_cards_order_idx" ON "pages_blocks_svc_icon_cards_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_icon_cards_cards_parent_id_idx" ON "pages_blocks_svc_icon_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_icon_cards_cards_image_idx" ON "pages_blocks_svc_icon_cards_cards" USING btree ("image_id");
  CREATE INDEX "pages_blocks_svc_icon_cards_links_order_idx" ON "pages_blocks_svc_icon_cards_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_icon_cards_links_parent_id_idx" ON "pages_blocks_svc_icon_cards_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_icon_cards_strip_links_order_idx" ON "pages_blocks_svc_icon_cards_strip_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_icon_cards_strip_links_parent_id_idx" ON "pages_blocks_svc_icon_cards_strip_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_icon_cards_order_idx" ON "pages_blocks_svc_icon_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_icon_cards_parent_id_idx" ON "pages_blocks_svc_icon_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_icon_cards_path_idx" ON "pages_blocks_svc_icon_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_icon_cards_image_idx" ON "pages_blocks_svc_icon_cards" USING btree ("image_id");
  CREATE INDEX "pages_blocks_svc_process_steps_order_idx" ON "pages_blocks_svc_process_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_process_steps_parent_id_idx" ON "pages_blocks_svc_process_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_process_steps_image_idx" ON "pages_blocks_svc_process_steps" USING btree ("image_id");
  CREATE INDEX "pages_blocks_svc_process_order_idx" ON "pages_blocks_svc_process" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_process_parent_id_idx" ON "pages_blocks_svc_process" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_process_path_idx" ON "pages_blocks_svc_process" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_cta_links_order_idx" ON "pages_blocks_svc_cta_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_cta_links_parent_id_idx" ON "pages_blocks_svc_cta_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_cta_order_idx" ON "pages_blocks_svc_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_cta_parent_id_idx" ON "pages_blocks_svc_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_cta_path_idx" ON "pages_blocks_svc_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_faq_items_order_idx" ON "pages_blocks_svc_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_faq_items_parent_id_idx" ON "pages_blocks_svc_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_faq_order_idx" ON "pages_blocks_svc_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_faq_parent_id_idx" ON "pages_blocks_svc_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_faq_path_idx" ON "pages_blocks_svc_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_form_order_idx" ON "pages_blocks_svc_form" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_form_parent_id_idx" ON "pages_blocks_svc_form" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_form_path_idx" ON "pages_blocks_svc_form" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_form_form_idx" ON "pages_blocks_svc_form" USING btree ("form_id");
  CREATE INDEX "pages_blocks_svc_cards_cards_order_idx" ON "pages_blocks_svc_cards_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_cards_cards_parent_id_idx" ON "pages_blocks_svc_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_cards_cards_image_idx" ON "pages_blocks_svc_cards_cards" USING btree ("image_id");
  CREATE INDEX "pages_blocks_svc_cards_links_order_idx" ON "pages_blocks_svc_cards_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_cards_links_parent_id_idx" ON "pages_blocks_svc_cards_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_cards_order_idx" ON "pages_blocks_svc_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_cards_parent_id_idx" ON "pages_blocks_svc_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_cards_path_idx" ON "pages_blocks_svc_cards" USING btree ("_path");
  CREATE INDEX "pages_blocks_svc_areas_regions_order_idx" ON "pages_blocks_svc_areas_regions" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_areas_regions_parent_id_idx" ON "pages_blocks_svc_areas_regions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_areas_groups_order_idx" ON "pages_blocks_svc_areas_groups" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_areas_groups_parent_id_idx" ON "pages_blocks_svc_areas_groups" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_areas_order_idx" ON "pages_blocks_svc_areas" USING btree ("_order");
  CREATE INDEX "pages_blocks_svc_areas_parent_id_idx" ON "pages_blocks_svc_areas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_svc_areas_path_idx" ON "pages_blocks_svc_areas" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_hero_links_order_idx" ON "_pages_v_blocks_svc_hero_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_hero_links_parent_id_idx" ON "_pages_v_blocks_svc_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_hero_order_idx" ON "_pages_v_blocks_svc_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_hero_parent_id_idx" ON "_pages_v_blocks_svc_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_hero_path_idx" ON "_pages_v_blocks_svc_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_hero_photo_idx" ON "_pages_v_blocks_svc_hero" USING btree ("photo_id");
  CREATE INDEX "_pages_v_blocks_svc_trust_items_order_idx" ON "_pages_v_blocks_svc_trust_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_trust_items_parent_id_idx" ON "_pages_v_blocks_svc_trust_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_trust_items_logo_idx" ON "_pages_v_blocks_svc_trust_items" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_svc_trust_order_idx" ON "_pages_v_blocks_svc_trust" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_trust_parent_id_idx" ON "_pages_v_blocks_svc_trust" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_trust_path_idx" ON "_pages_v_blocks_svc_trust" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_reviews_order_idx" ON "_pages_v_blocks_svc_reviews" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_reviews_parent_id_idx" ON "_pages_v_blocks_svc_reviews" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_reviews_path_idx" ON "_pages_v_blocks_svc_reviews" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_grid_items_order_idx" ON "_pages_v_blocks_svc_grid_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_grid_items_parent_id_idx" ON "_pages_v_blocks_svc_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_grid_sectors_order_idx" ON "_pages_v_blocks_svc_grid_sectors" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_grid_sectors_parent_id_idx" ON "_pages_v_blocks_svc_grid_sectors" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_grid_order_idx" ON "_pages_v_blocks_svc_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_grid_parent_id_idx" ON "_pages_v_blocks_svc_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_grid_path_idx" ON "_pages_v_blocks_svc_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_panels_panels_links_order_idx" ON "_pages_v_blocks_svc_panels_panels_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_panels_panels_links_parent_id_idx" ON "_pages_v_blocks_svc_panels_panels_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_panels_panels_order_idx" ON "_pages_v_blocks_svc_panels_panels" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_panels_panels_parent_id_idx" ON "_pages_v_blocks_svc_panels_panels" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_panels_order_idx" ON "_pages_v_blocks_svc_panels" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_panels_parent_id_idx" ON "_pages_v_blocks_svc_panels" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_panels_path_idx" ON "_pages_v_blocks_svc_panels" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_rows_rows_accordion_order_idx" ON "_pages_v_blocks_svc_rows_rows_accordion" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_rows_rows_accordion_parent_id_idx" ON "_pages_v_blocks_svc_rows_rows_accordion" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_rows_rows_links_order_idx" ON "_pages_v_blocks_svc_rows_rows_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_rows_rows_links_parent_id_idx" ON "_pages_v_blocks_svc_rows_rows_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_rows_rows_link_cards_order_idx" ON "_pages_v_blocks_svc_rows_rows_link_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_rows_rows_link_cards_parent_id_idx" ON "_pages_v_blocks_svc_rows_rows_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_rows_rows_order_idx" ON "_pages_v_blocks_svc_rows_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_rows_rows_parent_id_idx" ON "_pages_v_blocks_svc_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_rows_rows_image_idx" ON "_pages_v_blocks_svc_rows_rows" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_svc_rows_order_idx" ON "_pages_v_blocks_svc_rows" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_rows_parent_id_idx" ON "_pages_v_blocks_svc_rows" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_rows_path_idx" ON "_pages_v_blocks_svc_rows" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_cards_order_idx" ON "_pages_v_blocks_svc_icon_cards_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_cards_parent_id_idx" ON "_pages_v_blocks_svc_icon_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_cards_image_idx" ON "_pages_v_blocks_svc_icon_cards_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_links_order_idx" ON "_pages_v_blocks_svc_icon_cards_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_links_parent_id_idx" ON "_pages_v_blocks_svc_icon_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_strip_links_order_idx" ON "_pages_v_blocks_svc_icon_cards_strip_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_strip_links_parent_id_idx" ON "_pages_v_blocks_svc_icon_cards_strip_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_order_idx" ON "_pages_v_blocks_svc_icon_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_parent_id_idx" ON "_pages_v_blocks_svc_icon_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_path_idx" ON "_pages_v_blocks_svc_icon_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_icon_cards_image_idx" ON "_pages_v_blocks_svc_icon_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_svc_process_steps_order_idx" ON "_pages_v_blocks_svc_process_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_process_steps_parent_id_idx" ON "_pages_v_blocks_svc_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_process_steps_image_idx" ON "_pages_v_blocks_svc_process_steps" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_svc_process_order_idx" ON "_pages_v_blocks_svc_process" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_process_parent_id_idx" ON "_pages_v_blocks_svc_process" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_process_path_idx" ON "_pages_v_blocks_svc_process" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_cta_links_order_idx" ON "_pages_v_blocks_svc_cta_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_cta_links_parent_id_idx" ON "_pages_v_blocks_svc_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_cta_order_idx" ON "_pages_v_blocks_svc_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_cta_parent_id_idx" ON "_pages_v_blocks_svc_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_cta_path_idx" ON "_pages_v_blocks_svc_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_faq_items_order_idx" ON "_pages_v_blocks_svc_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_faq_items_parent_id_idx" ON "_pages_v_blocks_svc_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_faq_order_idx" ON "_pages_v_blocks_svc_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_faq_parent_id_idx" ON "_pages_v_blocks_svc_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_faq_path_idx" ON "_pages_v_blocks_svc_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_form_order_idx" ON "_pages_v_blocks_svc_form" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_form_parent_id_idx" ON "_pages_v_blocks_svc_form" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_form_path_idx" ON "_pages_v_blocks_svc_form" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_form_form_idx" ON "_pages_v_blocks_svc_form" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_svc_cards_cards_order_idx" ON "_pages_v_blocks_svc_cards_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_cards_cards_parent_id_idx" ON "_pages_v_blocks_svc_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_cards_cards_image_idx" ON "_pages_v_blocks_svc_cards_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_svc_cards_links_order_idx" ON "_pages_v_blocks_svc_cards_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_cards_links_parent_id_idx" ON "_pages_v_blocks_svc_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_cards_order_idx" ON "_pages_v_blocks_svc_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_cards_parent_id_idx" ON "_pages_v_blocks_svc_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_cards_path_idx" ON "_pages_v_blocks_svc_cards" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_svc_areas_regions_order_idx" ON "_pages_v_blocks_svc_areas_regions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_areas_regions_parent_id_idx" ON "_pages_v_blocks_svc_areas_regions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_areas_groups_order_idx" ON "_pages_v_blocks_svc_areas_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_areas_groups_parent_id_idx" ON "_pages_v_blocks_svc_areas_groups" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_areas_order_idx" ON "_pages_v_blocks_svc_areas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_svc_areas_parent_id_idx" ON "_pages_v_blocks_svc_areas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_svc_areas_path_idx" ON "_pages_v_blocks_svc_areas" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_hero_links_order_idx" ON "posts_blocks_svc_hero_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_hero_links_parent_id_idx" ON "posts_blocks_svc_hero_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_hero_order_idx" ON "posts_blocks_svc_hero" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_hero_parent_id_idx" ON "posts_blocks_svc_hero" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_hero_path_idx" ON "posts_blocks_svc_hero" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_hero_photo_idx" ON "posts_blocks_svc_hero" USING btree ("photo_id");
  CREATE INDEX "posts_blocks_svc_trust_items_order_idx" ON "posts_blocks_svc_trust_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_trust_items_parent_id_idx" ON "posts_blocks_svc_trust_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_trust_items_logo_idx" ON "posts_blocks_svc_trust_items" USING btree ("logo_id");
  CREATE INDEX "posts_blocks_svc_trust_order_idx" ON "posts_blocks_svc_trust" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_trust_parent_id_idx" ON "posts_blocks_svc_trust" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_trust_path_idx" ON "posts_blocks_svc_trust" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_reviews_order_idx" ON "posts_blocks_svc_reviews" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_reviews_parent_id_idx" ON "posts_blocks_svc_reviews" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_reviews_path_idx" ON "posts_blocks_svc_reviews" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_grid_items_order_idx" ON "posts_blocks_svc_grid_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_grid_items_parent_id_idx" ON "posts_blocks_svc_grid_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_grid_sectors_order_idx" ON "posts_blocks_svc_grid_sectors" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_grid_sectors_parent_id_idx" ON "posts_blocks_svc_grid_sectors" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_grid_order_idx" ON "posts_blocks_svc_grid" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_grid_parent_id_idx" ON "posts_blocks_svc_grid" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_grid_path_idx" ON "posts_blocks_svc_grid" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_panels_panels_links_order_idx" ON "posts_blocks_svc_panels_panels_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_panels_panels_links_parent_id_idx" ON "posts_blocks_svc_panels_panels_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_panels_panels_order_idx" ON "posts_blocks_svc_panels_panels" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_panels_panels_parent_id_idx" ON "posts_blocks_svc_panels_panels" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_panels_order_idx" ON "posts_blocks_svc_panels" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_panels_parent_id_idx" ON "posts_blocks_svc_panels" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_panels_path_idx" ON "posts_blocks_svc_panels" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_rows_rows_accordion_order_idx" ON "posts_blocks_svc_rows_rows_accordion" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_rows_rows_accordion_parent_id_idx" ON "posts_blocks_svc_rows_rows_accordion" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_rows_rows_links_order_idx" ON "posts_blocks_svc_rows_rows_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_rows_rows_links_parent_id_idx" ON "posts_blocks_svc_rows_rows_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_rows_rows_link_cards_order_idx" ON "posts_blocks_svc_rows_rows_link_cards" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_rows_rows_link_cards_parent_id_idx" ON "posts_blocks_svc_rows_rows_link_cards" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_rows_rows_order_idx" ON "posts_blocks_svc_rows_rows" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_rows_rows_parent_id_idx" ON "posts_blocks_svc_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_rows_rows_image_idx" ON "posts_blocks_svc_rows_rows" USING btree ("image_id");
  CREATE INDEX "posts_blocks_svc_rows_order_idx" ON "posts_blocks_svc_rows" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_rows_parent_id_idx" ON "posts_blocks_svc_rows" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_rows_path_idx" ON "posts_blocks_svc_rows" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_icon_cards_cards_order_idx" ON "posts_blocks_svc_icon_cards_cards" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_icon_cards_cards_parent_id_idx" ON "posts_blocks_svc_icon_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_icon_cards_cards_image_idx" ON "posts_blocks_svc_icon_cards_cards" USING btree ("image_id");
  CREATE INDEX "posts_blocks_svc_icon_cards_links_order_idx" ON "posts_blocks_svc_icon_cards_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_icon_cards_links_parent_id_idx" ON "posts_blocks_svc_icon_cards_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_icon_cards_strip_links_order_idx" ON "posts_blocks_svc_icon_cards_strip_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_icon_cards_strip_links_parent_id_idx" ON "posts_blocks_svc_icon_cards_strip_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_icon_cards_order_idx" ON "posts_blocks_svc_icon_cards" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_icon_cards_parent_id_idx" ON "posts_blocks_svc_icon_cards" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_icon_cards_path_idx" ON "posts_blocks_svc_icon_cards" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_icon_cards_image_idx" ON "posts_blocks_svc_icon_cards" USING btree ("image_id");
  CREATE INDEX "posts_blocks_svc_process_steps_order_idx" ON "posts_blocks_svc_process_steps" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_process_steps_parent_id_idx" ON "posts_blocks_svc_process_steps" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_process_steps_image_idx" ON "posts_blocks_svc_process_steps" USING btree ("image_id");
  CREATE INDEX "posts_blocks_svc_process_order_idx" ON "posts_blocks_svc_process" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_process_parent_id_idx" ON "posts_blocks_svc_process" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_process_path_idx" ON "posts_blocks_svc_process" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_cta_links_order_idx" ON "posts_blocks_svc_cta_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_cta_links_parent_id_idx" ON "posts_blocks_svc_cta_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_cta_order_idx" ON "posts_blocks_svc_cta" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_cta_parent_id_idx" ON "posts_blocks_svc_cta" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_cta_path_idx" ON "posts_blocks_svc_cta" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_faq_items_order_idx" ON "posts_blocks_svc_faq_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_faq_items_parent_id_idx" ON "posts_blocks_svc_faq_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_faq_order_idx" ON "posts_blocks_svc_faq" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_faq_parent_id_idx" ON "posts_blocks_svc_faq" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_faq_path_idx" ON "posts_blocks_svc_faq" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_form_order_idx" ON "posts_blocks_svc_form" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_form_parent_id_idx" ON "posts_blocks_svc_form" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_form_path_idx" ON "posts_blocks_svc_form" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_form_form_idx" ON "posts_blocks_svc_form" USING btree ("form_id");
  CREATE INDEX "posts_blocks_svc_cards_cards_order_idx" ON "posts_blocks_svc_cards_cards" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_cards_cards_parent_id_idx" ON "posts_blocks_svc_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_cards_cards_image_idx" ON "posts_blocks_svc_cards_cards" USING btree ("image_id");
  CREATE INDEX "posts_blocks_svc_cards_links_order_idx" ON "posts_blocks_svc_cards_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_cards_links_parent_id_idx" ON "posts_blocks_svc_cards_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_cards_order_idx" ON "posts_blocks_svc_cards" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_cards_parent_id_idx" ON "posts_blocks_svc_cards" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_cards_path_idx" ON "posts_blocks_svc_cards" USING btree ("_path");
  CREATE INDEX "posts_blocks_svc_areas_regions_order_idx" ON "posts_blocks_svc_areas_regions" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_areas_regions_parent_id_idx" ON "posts_blocks_svc_areas_regions" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_areas_groups_order_idx" ON "posts_blocks_svc_areas_groups" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_areas_groups_parent_id_idx" ON "posts_blocks_svc_areas_groups" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_areas_order_idx" ON "posts_blocks_svc_areas" USING btree ("_order");
  CREATE INDEX "posts_blocks_svc_areas_parent_id_idx" ON "posts_blocks_svc_areas" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_svc_areas_path_idx" ON "posts_blocks_svc_areas" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_hero_links_order_idx" ON "_posts_v_blocks_svc_hero_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_hero_links_parent_id_idx" ON "_posts_v_blocks_svc_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_hero_order_idx" ON "_posts_v_blocks_svc_hero" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_hero_parent_id_idx" ON "_posts_v_blocks_svc_hero" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_hero_path_idx" ON "_posts_v_blocks_svc_hero" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_hero_photo_idx" ON "_posts_v_blocks_svc_hero" USING btree ("photo_id");
  CREATE INDEX "_posts_v_blocks_svc_trust_items_order_idx" ON "_posts_v_blocks_svc_trust_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_trust_items_parent_id_idx" ON "_posts_v_blocks_svc_trust_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_trust_items_logo_idx" ON "_posts_v_blocks_svc_trust_items" USING btree ("logo_id");
  CREATE INDEX "_posts_v_blocks_svc_trust_order_idx" ON "_posts_v_blocks_svc_trust" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_trust_parent_id_idx" ON "_posts_v_blocks_svc_trust" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_trust_path_idx" ON "_posts_v_blocks_svc_trust" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_reviews_order_idx" ON "_posts_v_blocks_svc_reviews" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_reviews_parent_id_idx" ON "_posts_v_blocks_svc_reviews" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_reviews_path_idx" ON "_posts_v_blocks_svc_reviews" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_grid_items_order_idx" ON "_posts_v_blocks_svc_grid_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_grid_items_parent_id_idx" ON "_posts_v_blocks_svc_grid_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_grid_sectors_order_idx" ON "_posts_v_blocks_svc_grid_sectors" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_grid_sectors_parent_id_idx" ON "_posts_v_blocks_svc_grid_sectors" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_grid_order_idx" ON "_posts_v_blocks_svc_grid" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_grid_parent_id_idx" ON "_posts_v_blocks_svc_grid" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_grid_path_idx" ON "_posts_v_blocks_svc_grid" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_panels_panels_links_order_idx" ON "_posts_v_blocks_svc_panels_panels_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_panels_panels_links_parent_id_idx" ON "_posts_v_blocks_svc_panels_panels_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_panels_panels_order_idx" ON "_posts_v_blocks_svc_panels_panels" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_panels_panels_parent_id_idx" ON "_posts_v_blocks_svc_panels_panels" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_panels_order_idx" ON "_posts_v_blocks_svc_panels" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_panels_parent_id_idx" ON "_posts_v_blocks_svc_panels" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_panels_path_idx" ON "_posts_v_blocks_svc_panels" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_rows_rows_accordion_order_idx" ON "_posts_v_blocks_svc_rows_rows_accordion" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_rows_rows_accordion_parent_id_idx" ON "_posts_v_blocks_svc_rows_rows_accordion" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_rows_rows_links_order_idx" ON "_posts_v_blocks_svc_rows_rows_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_rows_rows_links_parent_id_idx" ON "_posts_v_blocks_svc_rows_rows_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_rows_rows_link_cards_order_idx" ON "_posts_v_blocks_svc_rows_rows_link_cards" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_rows_rows_link_cards_parent_id_idx" ON "_posts_v_blocks_svc_rows_rows_link_cards" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_rows_rows_order_idx" ON "_posts_v_blocks_svc_rows_rows" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_rows_rows_parent_id_idx" ON "_posts_v_blocks_svc_rows_rows" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_rows_rows_image_idx" ON "_posts_v_blocks_svc_rows_rows" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_svc_rows_order_idx" ON "_posts_v_blocks_svc_rows" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_rows_parent_id_idx" ON "_posts_v_blocks_svc_rows" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_rows_path_idx" ON "_posts_v_blocks_svc_rows" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_cards_order_idx" ON "_posts_v_blocks_svc_icon_cards_cards" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_cards_parent_id_idx" ON "_posts_v_blocks_svc_icon_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_cards_image_idx" ON "_posts_v_blocks_svc_icon_cards_cards" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_links_order_idx" ON "_posts_v_blocks_svc_icon_cards_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_links_parent_id_idx" ON "_posts_v_blocks_svc_icon_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_strip_links_order_idx" ON "_posts_v_blocks_svc_icon_cards_strip_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_strip_links_parent_id_idx" ON "_posts_v_blocks_svc_icon_cards_strip_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_order_idx" ON "_posts_v_blocks_svc_icon_cards" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_parent_id_idx" ON "_posts_v_blocks_svc_icon_cards" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_path_idx" ON "_posts_v_blocks_svc_icon_cards" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_icon_cards_image_idx" ON "_posts_v_blocks_svc_icon_cards" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_svc_process_steps_order_idx" ON "_posts_v_blocks_svc_process_steps" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_process_steps_parent_id_idx" ON "_posts_v_blocks_svc_process_steps" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_process_steps_image_idx" ON "_posts_v_blocks_svc_process_steps" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_svc_process_order_idx" ON "_posts_v_blocks_svc_process" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_process_parent_id_idx" ON "_posts_v_blocks_svc_process" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_process_path_idx" ON "_posts_v_blocks_svc_process" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_cta_links_order_idx" ON "_posts_v_blocks_svc_cta_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_cta_links_parent_id_idx" ON "_posts_v_blocks_svc_cta_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_cta_order_idx" ON "_posts_v_blocks_svc_cta" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_cta_parent_id_idx" ON "_posts_v_blocks_svc_cta" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_cta_path_idx" ON "_posts_v_blocks_svc_cta" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_faq_items_order_idx" ON "_posts_v_blocks_svc_faq_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_faq_items_parent_id_idx" ON "_posts_v_blocks_svc_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_faq_order_idx" ON "_posts_v_blocks_svc_faq" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_faq_parent_id_idx" ON "_posts_v_blocks_svc_faq" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_faq_path_idx" ON "_posts_v_blocks_svc_faq" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_form_order_idx" ON "_posts_v_blocks_svc_form" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_form_parent_id_idx" ON "_posts_v_blocks_svc_form" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_form_path_idx" ON "_posts_v_blocks_svc_form" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_form_form_idx" ON "_posts_v_blocks_svc_form" USING btree ("form_id");
  CREATE INDEX "_posts_v_blocks_svc_cards_cards_order_idx" ON "_posts_v_blocks_svc_cards_cards" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_cards_cards_parent_id_idx" ON "_posts_v_blocks_svc_cards_cards" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_cards_cards_image_idx" ON "_posts_v_blocks_svc_cards_cards" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_svc_cards_links_order_idx" ON "_posts_v_blocks_svc_cards_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_cards_links_parent_id_idx" ON "_posts_v_blocks_svc_cards_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_cards_order_idx" ON "_posts_v_blocks_svc_cards" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_cards_parent_id_idx" ON "_posts_v_blocks_svc_cards" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_cards_path_idx" ON "_posts_v_blocks_svc_cards" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_svc_areas_regions_order_idx" ON "_posts_v_blocks_svc_areas_regions" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_areas_regions_parent_id_idx" ON "_posts_v_blocks_svc_areas_regions" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_areas_groups_order_idx" ON "_posts_v_blocks_svc_areas_groups" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_areas_groups_parent_id_idx" ON "_posts_v_blocks_svc_areas_groups" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_areas_order_idx" ON "_posts_v_blocks_svc_areas" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_svc_areas_parent_id_idx" ON "_posts_v_blocks_svc_areas" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_svc_areas_path_idx" ON "_posts_v_blocks_svc_areas" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_svc_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_trust_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_grid_sectors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_panels_panels_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_panels_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_rows_rows_accordion" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_rows_rows_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_rows_rows_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_rows_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_icon_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_icon_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_icon_cards_strip_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_icon_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_areas_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_areas_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_svc_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_trust_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_grid_sectors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_panels_panels_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_panels_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_rows_rows_accordion" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_rows_rows_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_rows_rows_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_rows_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_icon_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_icon_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_icon_cards_strip_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_icon_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_areas_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_areas_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_svc_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_trust_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_grid_sectors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_panels_panels_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_panels_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_rows_rows_accordion" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_rows_rows_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_rows_rows_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_rows_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_icon_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_icon_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_icon_cards_strip_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_icon_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_areas_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_areas_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "posts_blocks_svc_areas" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_hero_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_hero" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_trust_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_trust" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_reviews" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_grid_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_grid_sectors" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_panels_panels_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_panels_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_panels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_rows_rows_accordion" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_rows_rows_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_rows_rows_link_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_rows_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_rows" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_icon_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_icon_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_icon_cards_strip_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_icon_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_process_steps" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_cta_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_cta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_faq_items" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_faq" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_form" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_cards_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_cards_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_areas_regions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_areas_groups" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_posts_v_blocks_svc_areas" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_svc_hero_links" CASCADE;
  DROP TABLE "pages_blocks_svc_hero" CASCADE;
  DROP TABLE "pages_blocks_svc_trust_items" CASCADE;
  DROP TABLE "pages_blocks_svc_trust" CASCADE;
  DROP TABLE "pages_blocks_svc_reviews" CASCADE;
  DROP TABLE "pages_blocks_svc_grid_items" CASCADE;
  DROP TABLE "pages_blocks_svc_grid_sectors" CASCADE;
  DROP TABLE "pages_blocks_svc_grid" CASCADE;
  DROP TABLE "pages_blocks_svc_panels_panels_links" CASCADE;
  DROP TABLE "pages_blocks_svc_panels_panels" CASCADE;
  DROP TABLE "pages_blocks_svc_panels" CASCADE;
  DROP TABLE "pages_blocks_svc_rows_rows_accordion" CASCADE;
  DROP TABLE "pages_blocks_svc_rows_rows_links" CASCADE;
  DROP TABLE "pages_blocks_svc_rows_rows_link_cards" CASCADE;
  DROP TABLE "pages_blocks_svc_rows_rows" CASCADE;
  DROP TABLE "pages_blocks_svc_rows" CASCADE;
  DROP TABLE "pages_blocks_svc_icon_cards_cards" CASCADE;
  DROP TABLE "pages_blocks_svc_icon_cards_links" CASCADE;
  DROP TABLE "pages_blocks_svc_icon_cards_strip_links" CASCADE;
  DROP TABLE "pages_blocks_svc_icon_cards" CASCADE;
  DROP TABLE "pages_blocks_svc_process_steps" CASCADE;
  DROP TABLE "pages_blocks_svc_process" CASCADE;
  DROP TABLE "pages_blocks_svc_cta_links" CASCADE;
  DROP TABLE "pages_blocks_svc_cta" CASCADE;
  DROP TABLE "pages_blocks_svc_faq_items" CASCADE;
  DROP TABLE "pages_blocks_svc_faq" CASCADE;
  DROP TABLE "pages_blocks_svc_form" CASCADE;
  DROP TABLE "pages_blocks_svc_cards_cards" CASCADE;
  DROP TABLE "pages_blocks_svc_cards_links" CASCADE;
  DROP TABLE "pages_blocks_svc_cards" CASCADE;
  DROP TABLE "pages_blocks_svc_areas_regions" CASCADE;
  DROP TABLE "pages_blocks_svc_areas_groups" CASCADE;
  DROP TABLE "pages_blocks_svc_areas" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_hero_links" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_trust_items" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_trust" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_reviews" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_grid_items" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_grid_sectors" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_panels_panels_links" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_panels_panels" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_panels" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_rows_rows_accordion" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_rows_rows_links" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_rows_rows_link_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_rows_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_rows" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_icon_cards_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_icon_cards_links" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_icon_cards_strip_links" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_icon_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_process_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_process" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_cta_links" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_form" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_cards_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_cards_links" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_areas_regions" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_areas_groups" CASCADE;
  DROP TABLE "_pages_v_blocks_svc_areas" CASCADE;
  DROP TABLE "posts_blocks_svc_hero_links" CASCADE;
  DROP TABLE "posts_blocks_svc_hero" CASCADE;
  DROP TABLE "posts_blocks_svc_trust_items" CASCADE;
  DROP TABLE "posts_blocks_svc_trust" CASCADE;
  DROP TABLE "posts_blocks_svc_reviews" CASCADE;
  DROP TABLE "posts_blocks_svc_grid_items" CASCADE;
  DROP TABLE "posts_blocks_svc_grid_sectors" CASCADE;
  DROP TABLE "posts_blocks_svc_grid" CASCADE;
  DROP TABLE "posts_blocks_svc_panels_panels_links" CASCADE;
  DROP TABLE "posts_blocks_svc_panels_panels" CASCADE;
  DROP TABLE "posts_blocks_svc_panels" CASCADE;
  DROP TABLE "posts_blocks_svc_rows_rows_accordion" CASCADE;
  DROP TABLE "posts_blocks_svc_rows_rows_links" CASCADE;
  DROP TABLE "posts_blocks_svc_rows_rows_link_cards" CASCADE;
  DROP TABLE "posts_blocks_svc_rows_rows" CASCADE;
  DROP TABLE "posts_blocks_svc_rows" CASCADE;
  DROP TABLE "posts_blocks_svc_icon_cards_cards" CASCADE;
  DROP TABLE "posts_blocks_svc_icon_cards_links" CASCADE;
  DROP TABLE "posts_blocks_svc_icon_cards_strip_links" CASCADE;
  DROP TABLE "posts_blocks_svc_icon_cards" CASCADE;
  DROP TABLE "posts_blocks_svc_process_steps" CASCADE;
  DROP TABLE "posts_blocks_svc_process" CASCADE;
  DROP TABLE "posts_blocks_svc_cta_links" CASCADE;
  DROP TABLE "posts_blocks_svc_cta" CASCADE;
  DROP TABLE "posts_blocks_svc_faq_items" CASCADE;
  DROP TABLE "posts_blocks_svc_faq" CASCADE;
  DROP TABLE "posts_blocks_svc_form" CASCADE;
  DROP TABLE "posts_blocks_svc_cards_cards" CASCADE;
  DROP TABLE "posts_blocks_svc_cards_links" CASCADE;
  DROP TABLE "posts_blocks_svc_cards" CASCADE;
  DROP TABLE "posts_blocks_svc_areas_regions" CASCADE;
  DROP TABLE "posts_blocks_svc_areas_groups" CASCADE;
  DROP TABLE "posts_blocks_svc_areas" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_hero_links" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_hero" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_trust_items" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_trust" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_reviews" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_grid_items" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_grid_sectors" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_grid" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_panels_panels_links" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_panels_panels" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_panels" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_rows_rows_accordion" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_rows_rows_links" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_rows_rows_link_cards" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_rows_rows" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_rows" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_icon_cards_cards" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_icon_cards_links" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_icon_cards_strip_links" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_icon_cards" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_process_steps" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_process" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_cta_links" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_cta" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_faq_items" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_faq" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_form" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_cards_cards" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_cards_links" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_cards" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_areas_regions" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_areas_groups" CASCADE;
  DROP TABLE "_posts_v_blocks_svc_areas" CASCADE;
  ALTER TABLE "pages_blocks_post_grid" ALTER COLUMN "per_page" SET DEFAULT 12;
  ALTER TABLE "_pages_v_blocks_post_grid" ALTER COLUMN "per_page" SET DEFAULT 12;
  ALTER TABLE "posts_blocks_post_grid" ALTER COLUMN "per_page" SET DEFAULT 12;
  ALTER TABLE "_posts_v_blocks_post_grid" ALTER COLUMN "per_page" SET DEFAULT 12;
  ALTER TABLE "settings" ALTER COLUMN "blog_breadcrumb_label" SET DEFAULT 'Help & Advice';
  ALTER TABLE "pages_blocks_post_grid" DROP COLUMN "intro";
  ALTER TABLE "pages_blocks_post_grid" DROP COLUMN "parent_crumb_type";
  ALTER TABLE "pages_blocks_post_grid" DROP COLUMN "parent_crumb_new_tab";
  ALTER TABLE "pages_blocks_post_grid" DROP COLUMN "parent_crumb_url";
  ALTER TABLE "pages_blocks_post_grid" DROP COLUMN "parent_crumb_label";
  ALTER TABLE "_pages_v_blocks_post_grid" DROP COLUMN "intro";
  ALTER TABLE "_pages_v_blocks_post_grid" DROP COLUMN "parent_crumb_type";
  ALTER TABLE "_pages_v_blocks_post_grid" DROP COLUMN "parent_crumb_new_tab";
  ALTER TABLE "_pages_v_blocks_post_grid" DROP COLUMN "parent_crumb_url";
  ALTER TABLE "_pages_v_blocks_post_grid" DROP COLUMN "parent_crumb_label";
  ALTER TABLE "posts_blocks_post_grid" DROP COLUMN "intro";
  ALTER TABLE "posts_blocks_post_grid" DROP COLUMN "parent_crumb_type";
  ALTER TABLE "posts_blocks_post_grid" DROP COLUMN "parent_crumb_new_tab";
  ALTER TABLE "posts_blocks_post_grid" DROP COLUMN "parent_crumb_url";
  ALTER TABLE "posts_blocks_post_grid" DROP COLUMN "parent_crumb_label";
  ALTER TABLE "posts" DROP COLUMN "related_heading";
  ALTER TABLE "posts" DROP COLUMN "cta_heading";
  ALTER TABLE "posts" DROP COLUMN "cta_text";
  ALTER TABLE "posts" DROP COLUMN "cta_button_label";
  ALTER TABLE "posts" DROP COLUMN "cta_service";
  ALTER TABLE "_posts_v_blocks_post_grid" DROP COLUMN "intro";
  ALTER TABLE "_posts_v_blocks_post_grid" DROP COLUMN "parent_crumb_type";
  ALTER TABLE "_posts_v_blocks_post_grid" DROP COLUMN "parent_crumb_new_tab";
  ALTER TABLE "_posts_v_blocks_post_grid" DROP COLUMN "parent_crumb_url";
  ALTER TABLE "_posts_v_blocks_post_grid" DROP COLUMN "parent_crumb_label";
  ALTER TABLE "_posts_v" DROP COLUMN "version_related_heading";
  ALTER TABLE "_posts_v" DROP COLUMN "version_cta_heading";
  ALTER TABLE "_posts_v" DROP COLUMN "version_cta_text";
  ALTER TABLE "_posts_v" DROP COLUMN "version_cta_button_label";
  ALTER TABLE "_posts_v" DROP COLUMN "version_cta_service";
  DROP TYPE "public"."enum_pages_blocks_post_grid_parent_crumb_type";
  DROP TYPE "public"."enum_pages_blocks_svc_hero_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_hero_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_svc_reviews_reviews_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_grid_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_grid_sectors_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_panels_panels_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_panels_panels_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_svc_rows_rows_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_rows_rows_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_svc_rows_rows_link_cards_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_rows_rows_heading_level";
  DROP TYPE "public"."enum_pages_blocks_svc_icon_cards_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_icon_cards_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_svc_icon_cards_strip_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_icon_cards_strip_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_svc_icon_cards_per_view";
  DROP TYPE "public"."enum_pages_blocks_svc_icon_cards_layout";
  DROP TYPE "public"."enum_pages_blocks_svc_cta_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_cta_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_svc_form_phone_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_cards_cards_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_cards_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_svc_cards_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_svc_cards_columns";
  DROP TYPE "public"."enum_pages_blocks_svc_areas_regions_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_post_grid_parent_crumb_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_hero_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_hero_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_svc_reviews_reviews_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_grid_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_grid_sectors_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_panels_panels_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_panels_panels_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_svc_rows_rows_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_rows_rows_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_svc_rows_rows_link_cards_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_rows_rows_heading_level";
  DROP TYPE "public"."enum__pages_v_blocks_svc_icon_cards_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_icon_cards_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_svc_icon_cards_strip_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_icon_cards_strip_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_svc_icon_cards_per_view";
  DROP TYPE "public"."enum__pages_v_blocks_svc_icon_cards_layout";
  DROP TYPE "public"."enum__pages_v_blocks_svc_cta_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_cta_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_svc_form_phone_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_cards_cards_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_cards_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_svc_cards_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_svc_cards_columns";
  DROP TYPE "public"."enum__pages_v_blocks_svc_areas_regions_link_type";
  DROP TYPE "public"."enum_posts_blocks_post_grid_parent_crumb_type";
  DROP TYPE "public"."enum_posts_blocks_svc_hero_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_hero_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_svc_reviews_reviews_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_grid_items_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_grid_sectors_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_panels_panels_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_panels_panels_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_svc_rows_rows_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_rows_rows_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_svc_rows_rows_link_cards_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_rows_rows_heading_level";
  DROP TYPE "public"."enum_posts_blocks_svc_icon_cards_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_icon_cards_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_svc_icon_cards_strip_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_icon_cards_strip_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_svc_icon_cards_per_view";
  DROP TYPE "public"."enum_posts_blocks_svc_icon_cards_layout";
  DROP TYPE "public"."enum_posts_blocks_svc_cta_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_cta_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_svc_form_phone_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_cards_cards_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_cards_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_svc_cards_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_svc_cards_columns";
  DROP TYPE "public"."enum_posts_blocks_svc_areas_regions_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_post_grid_parent_crumb_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_hero_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_hero_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_svc_reviews_reviews_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_grid_items_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_grid_sectors_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_panels_panels_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_panels_panels_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_svc_rows_rows_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_rows_rows_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_svc_rows_rows_link_cards_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_rows_rows_heading_level";
  DROP TYPE "public"."enum__posts_v_blocks_svc_icon_cards_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_icon_cards_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_svc_icon_cards_strip_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_icon_cards_strip_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_svc_icon_cards_per_view";
  DROP TYPE "public"."enum__posts_v_blocks_svc_icon_cards_layout";
  DROP TYPE "public"."enum__posts_v_blocks_svc_cta_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_cta_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_svc_form_phone_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_cards_cards_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_cards_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_svc_cards_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_svc_cards_columns";
  DROP TYPE "public"."enum__posts_v_blocks_svc_areas_regions_link_type";`)
}
