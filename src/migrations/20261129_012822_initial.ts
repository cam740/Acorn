import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_home_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_home_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_home_hero_mobile_call_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_page_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_text_image_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_text_image_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_text_image_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_text_image_style" AS ENUM('contained', 'fullBleed');
  CREATE TYPE "public"."enum_pages_blocks_text_image_background" AS ENUM('white', 'grey', 'tertiary');
  CREATE TYPE "public"."enum_pages_blocks_text_block_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_text_block_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_heading_text_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_heading_text_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_columns_items_colour" AS ENUM('primary', 'tertiary', 'light');
  CREATE TYPE "public"."enum_pages_blocks_columns_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_columns_style" AS ENUM('cards', 'imageCards', 'locations');
  CREATE TYPE "public"."enum_pages_blocks_columns_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_columns_footer_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_logos_heading_size" AS ENUM('small', 'large');
  CREATE TYPE "public"."enum_pages_blocks_form_block_style" AS ENUM('dark', 'light', 'horizontal');
  CREATE TYPE "public"."enum_pages_blocks_form_block_phone_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_cta_banner_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_fullwidth_cta_variant" AS ENUM('overlay', 'large');
  CREATE TYPE "public"."enum_pages_blocks_fullwidth_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_fullwidth_cta_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_team_profile_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_team_profile_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_pages_blocks_team_profile_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_team_profile_background" AS ENUM('white', 'grey');
  CREATE TYPE "public"."enum_pages_blocks_stacked_items_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_home_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_home_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_home_hero_mobile_call_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_page_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_style" AS ENUM('contained', 'fullBleed');
  CREATE TYPE "public"."enum__pages_v_blocks_text_image_background" AS ENUM('white', 'grey', 'tertiary');
  CREATE TYPE "public"."enum__pages_v_blocks_text_block_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_text_block_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_heading_text_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_heading_text_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_items_colour" AS ENUM('primary', 'tertiary', 'light');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_style" AS ENUM('cards', 'imageCards', 'locations');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_columns_footer_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_logos_heading_size" AS ENUM('small', 'large');
  CREATE TYPE "public"."enum__pages_v_blocks_form_block_style" AS ENUM('dark', 'light', 'horizontal');
  CREATE TYPE "public"."enum__pages_v_blocks_form_block_phone_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_banner_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_fullwidth_cta_variant" AS ENUM('overlay', 'large');
  CREATE TYPE "public"."enum__pages_v_blocks_fullwidth_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_fullwidth_cta_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_team_profile_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_team_profile_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__pages_v_blocks_team_profile_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_team_profile_background" AS ENUM('white', 'grey');
  CREATE TYPE "public"."enum__pages_v_blocks_stacked_items_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_posts_blocks_home_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_home_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_home_hero_mobile_call_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_page_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_page_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_text_image_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_text_image_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_text_image_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_posts_blocks_text_image_style" AS ENUM('contained', 'fullBleed');
  CREATE TYPE "public"."enum_posts_blocks_text_image_background" AS ENUM('white', 'grey', 'tertiary');
  CREATE TYPE "public"."enum_posts_blocks_text_block_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_text_block_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_heading_text_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_heading_text_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_columns_items_colour" AS ENUM('primary', 'tertiary', 'light');
  CREATE TYPE "public"."enum_posts_blocks_columns_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_columns_style" AS ENUM('cards', 'imageCards', 'locations');
  CREATE TYPE "public"."enum_posts_blocks_columns_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_columns_footer_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_logos_heading_size" AS ENUM('small', 'large');
  CREATE TYPE "public"."enum_posts_blocks_form_block_style" AS ENUM('dark', 'light', 'horizontal');
  CREATE TYPE "public"."enum_posts_blocks_form_block_phone_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_cta_banner_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_cta_banner_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_fullwidth_cta_variant" AS ENUM('overlay', 'large');
  CREATE TYPE "public"."enum_posts_blocks_fullwidth_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_fullwidth_cta_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_team_profile_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_posts_blocks_team_profile_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum_posts_blocks_team_profile_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_posts_blocks_team_profile_background" AS ENUM('white', 'grey');
  CREATE TYPE "public"."enum_posts_blocks_stacked_items_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_blocks_home_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_home_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_home_hero_mobile_call_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_page_hero_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_page_hero_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_text_image_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_text_image_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_text_image_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_text_image_style" AS ENUM('contained', 'fullBleed');
  CREATE TYPE "public"."enum__posts_v_blocks_text_image_background" AS ENUM('white', 'grey', 'tertiary');
  CREATE TYPE "public"."enum__posts_v_blocks_text_block_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_text_block_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_heading_text_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_heading_text_links_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_columns_items_colour" AS ENUM('primary', 'tertiary', 'light');
  CREATE TYPE "public"."enum__posts_v_blocks_columns_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_columns_style" AS ENUM('cards', 'imageCards', 'locations');
  CREATE TYPE "public"."enum__posts_v_blocks_columns_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_columns_footer_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_logos_heading_size" AS ENUM('small', 'large');
  CREATE TYPE "public"."enum__posts_v_blocks_form_block_style" AS ENUM('dark', 'light', 'horizontal');
  CREATE TYPE "public"."enum__posts_v_blocks_form_block_phone_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_cta_banner_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_cta_banner_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_fullwidth_cta_variant" AS ENUM('overlay', 'large');
  CREATE TYPE "public"."enum__posts_v_blocks_fullwidth_cta_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_fullwidth_cta_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_team_profile_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__posts_v_blocks_team_profile_link_appearance" AS ENUM('primary', 'secondary', 'outline', 'white');
  CREATE TYPE "public"."enum__posts_v_blocks_team_profile_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__posts_v_blocks_team_profile_background" AS ENUM('white', 'grey');
  CREATE TYPE "public"."enum__posts_v_blocks_stacked_items_image_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_forms_confirmation_type" AS ENUM('message', 'redirect');
  CREATE TYPE "public"."enum_header_top_links_icon" AS ENUM('pin', 'phone', 'email', 'none');
  CREATE TYPE "public"."enum_header_cta_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_socials_platform" AS ENUM('facebook', 'linkedin', 'x', 'instagram', 'google', 'youtube', 'tiktok');
  CREATE TABLE "pages_blocks_home_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_home_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_home_hero_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_home_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading_line1" varchar,
  	"heading_line2" varchar,
  	"subheading" varchar,
  	"mobile_call_type" "enum_pages_blocks_home_hero_mobile_call_type" DEFAULT 'custom',
  	"mobile_call_new_tab" boolean,
  	"mobile_call_url" varchar,
  	"mobile_call_label" varchar,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_page_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_page_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_page_hero_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_text_image_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"content" jsonb
  );
  
  CREATE TABLE "pages_blocks_text_image_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_text_image_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_text_image_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum_pages_blocks_text_image_image_position" DEFAULT 'left',
  	"style" "enum_pages_blocks_text_image_style" DEFAULT 'contained',
  	"background" "enum_pages_blocks_text_image_background" DEFAULT 'white',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_text_block_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_text_block_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_text_block_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_heading_text_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_pages_blocks_heading_text_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_heading_text_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "pages_blocks_heading_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"colour" "enum_pages_blocks_columns_items_colour" DEFAULT 'primary',
  	"image_id" integer,
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_columns_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "pages_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_columns_style" DEFAULT 'cards',
  	"heading" varchar,
  	"subheading" varchar,
  	"intro" jsonb,
  	"show_cta" boolean DEFAULT false,
  	"cta_heading" varchar,
  	"cta_content" jsonb,
  	"cta_link_type" "enum_pages_blocks_columns_cta_link_type" DEFAULT 'custom',
  	"cta_link_new_tab" boolean,
  	"cta_link_url" varchar,
  	"cta_link_label" varchar,
  	"footer_link_type" "enum_pages_blocks_columns_footer_link_type" DEFAULT 'custom',
  	"footer_link_new_tab" boolean,
  	"footer_link_url" varchar,
  	"footer_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_usps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"content" varchar
  );
  
  CREATE TABLE "pages_blocks_usps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_size" "enum_pages_blocks_logos_heading_size" DEFAULT 'small',
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"logo_id" integer,
  	"background_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_pages_blocks_form_block_style" DEFAULT 'dark',
  	"content" jsonb,
  	"phone_link_type" "enum_pages_blocks_form_block_phone_link_type" DEFAULT 'custom',
  	"phone_link_new_tab" boolean,
  	"phone_link_url" varchar,
  	"phone_link_label" varchar,
  	"side_label" varchar,
  	"form_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum_pages_blocks_cta_banner_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_cta_banner_link_appearance" DEFAULT 'primary',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_fullwidth_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_fullwidth_cta_variant" DEFAULT 'overlay',
  	"content" jsonb,
  	"link_type" "enum_pages_blocks_fullwidth_cta_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_fullwidth_cta_link_appearance" DEFAULT 'primary',
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_areas_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"filter_label" varchar DEFAULT 'Find your town:',
  	"filter_url" varchar,
  	"placeholder" varchar DEFAULT 'Filter by place name',
  	"load_more_label" varchar DEFAULT 'Load more',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_team_profile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"bio" jsonb,
  	"link_type" "enum_pages_blocks_team_profile_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_pages_blocks_team_profile_link_appearance" DEFAULT 'primary',
  	"image_position" "enum_pages_blocks_team_profile_image_position" DEFAULT 'left',
  	"background" "enum_pages_blocks_team_profile_background" DEFAULT 'white',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stacked_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum_pages_blocks_stacked_items_image_position" DEFAULT 'left'
  );
  
  CREATE TABLE "pages_blocks_stacked" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"intro" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_sponsor" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"background_image_id" integer,
  	"crest_id" integer,
  	"kit_id" integer,
  	"sponsored_by_label" varchar DEFAULT 'Sponsored by',
  	"sponsor_logo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_image_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"intro" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"embed_url" varchar,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_latest_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Industry news',
  	"limit" numeric DEFAULT 8,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_post_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Help and Guidance',
  	"per_page" numeric DEFAULT 12,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"slug" varchar,
  	"path" varchar,
  	"parent_id" integer,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"media_id" integer,
  	"testimonials_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_home_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_home_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_home_hero_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_home_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading_line1" varchar,
  	"heading_line2" varchar,
  	"subheading" varchar,
  	"mobile_call_type" "enum__pages_v_blocks_home_hero_mobile_call_type" DEFAULT 'custom',
  	"mobile_call_new_tab" boolean,
  	"mobile_call_url" varchar,
  	"mobile_call_label" varchar,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_page_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_page_hero_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_image_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_image_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_text_image_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_text_image_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum__pages_v_blocks_text_image_image_position" DEFAULT 'left',
  	"style" "enum__pages_v_blocks_text_image_style" DEFAULT 'contained',
  	"background" "enum__pages_v_blocks_text_image_background" DEFAULT 'white',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_block_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_text_block_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_text_block_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_heading_text_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__pages_v_blocks_heading_text_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_heading_text_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_heading_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"colour" "enum__pages_v_blocks_columns_items_colour" DEFAULT 'primary',
  	"image_id" integer,
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_columns_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_columns_style" DEFAULT 'cards',
  	"heading" varchar,
  	"subheading" varchar,
  	"intro" jsonb,
  	"show_cta" boolean DEFAULT false,
  	"cta_heading" varchar,
  	"cta_content" jsonb,
  	"cta_link_type" "enum__pages_v_blocks_columns_cta_link_type" DEFAULT 'custom',
  	"cta_link_new_tab" boolean,
  	"cta_link_url" varchar,
  	"cta_link_label" varchar,
  	"footer_link_type" "enum__pages_v_blocks_columns_footer_link_type" DEFAULT 'custom',
  	"footer_link_new_tab" boolean,
  	"footer_link_url" varchar,
  	"footer_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_usps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"content" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_usps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_size" "enum__pages_v_blocks_logos_heading_size" DEFAULT 'small',
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"logo_id" integer,
  	"background_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__pages_v_blocks_form_block_style" DEFAULT 'dark',
  	"content" jsonb,
  	"phone_link_type" "enum__pages_v_blocks_form_block_phone_link_type" DEFAULT 'custom',
  	"phone_link_new_tab" boolean,
  	"phone_link_url" varchar,
  	"phone_link_label" varchar,
  	"side_label" varchar,
  	"form_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum__pages_v_blocks_cta_banner_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_cta_banner_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_fullwidth_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_fullwidth_cta_variant" DEFAULT 'overlay',
  	"content" jsonb,
  	"link_type" "enum__pages_v_blocks_fullwidth_cta_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_fullwidth_cta_link_appearance" DEFAULT 'primary',
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_areas_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"filter_label" varchar DEFAULT 'Find your town:',
  	"filter_url" varchar,
  	"placeholder" varchar DEFAULT 'Filter by place name',
  	"load_more_label" varchar DEFAULT 'Load more',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_profile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"bio" jsonb,
  	"link_type" "enum__pages_v_blocks_team_profile_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__pages_v_blocks_team_profile_link_appearance" DEFAULT 'primary',
  	"image_position" "enum__pages_v_blocks_team_profile_image_position" DEFAULT 'left',
  	"background" "enum__pages_v_blocks_team_profile_background" DEFAULT 'white',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stacked_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum__pages_v_blocks_stacked_items_image_position" DEFAULT 'left',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stacked" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"intro" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_sponsor" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"background_image_id" integer,
  	"crest_id" integer,
  	"kit_id" integer,
  	"sponsored_by_label" varchar DEFAULT 'Sponsored by',
  	"sponsor_logo_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_image_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"intro" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"embed_url" varchar,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_latest_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Industry news',
  	"limit" numeric DEFAULT 8,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_post_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Help and Guidance',
  	"per_page" numeric DEFAULT 12,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_version_breadcrumbs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"doc_id" integer,
  	"url" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_slug" varchar,
  	"version_path" varchar,
  	"version_parent_id" integer,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"media_id" integer,
  	"testimonials_id" integer
  );
  
  CREATE TABLE "posts_blocks_home_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_home_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_home_hero_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_home_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading_line1" varchar,
  	"heading_line2" varchar,
  	"subheading" varchar,
  	"mobile_call_type" "enum_posts_blocks_home_hero_mobile_call_type" DEFAULT 'custom',
  	"mobile_call_new_tab" boolean,
  	"mobile_call_url" varchar,
  	"mobile_call_label" varchar,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_page_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_page_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_page_hero_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_text_image_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"content" jsonb
  );
  
  CREATE TABLE "posts_blocks_text_image_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_text_image_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_text_image_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum_posts_blocks_text_image_image_position" DEFAULT 'left',
  	"style" "enum_posts_blocks_text_image_style" DEFAULT 'contained',
  	"background" "enum_posts_blocks_text_image_background" DEFAULT 'white',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_text_block_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_text_block_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_text_block_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_heading_text_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_posts_blocks_heading_text_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_heading_text_links_link_appearance" DEFAULT 'primary'
  );
  
  CREATE TABLE "posts_blocks_heading_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"colour" "enum_posts_blocks_columns_items_colour" DEFAULT 'primary',
  	"image_id" integer,
  	"content" jsonb,
  	"link_type" "enum_posts_blocks_columns_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "posts_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_posts_blocks_columns_style" DEFAULT 'cards',
  	"heading" varchar,
  	"subheading" varchar,
  	"intro" jsonb,
  	"show_cta" boolean DEFAULT false,
  	"cta_heading" varchar,
  	"cta_content" jsonb,
  	"cta_link_type" "enum_posts_blocks_columns_cta_link_type" DEFAULT 'custom',
  	"cta_link_new_tab" boolean,
  	"cta_link_url" varchar,
  	"cta_link_label" varchar,
  	"footer_link_type" "enum_posts_blocks_columns_footer_link_type" DEFAULT 'custom',
  	"footer_link_new_tab" boolean,
  	"footer_link_url" varchar,
  	"footer_link_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_usps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"content" varchar
  );
  
  CREATE TABLE "posts_blocks_usps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "posts_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_size" "enum_posts_blocks_logos_heading_size" DEFAULT 'small',
  	"intro" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "posts_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"logo_id" integer,
  	"background_image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_posts_blocks_form_block_style" DEFAULT 'dark',
  	"content" jsonb,
  	"phone_link_type" "enum_posts_blocks_form_block_phone_link_type" DEFAULT 'custom',
  	"phone_link_new_tab" boolean,
  	"phone_link_url" varchar,
  	"phone_link_label" varchar,
  	"side_label" varchar,
  	"form_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum_posts_blocks_cta_banner_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_cta_banner_link_appearance" DEFAULT 'primary',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_fullwidth_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_posts_blocks_fullwidth_cta_variant" DEFAULT 'overlay',
  	"content" jsonb,
  	"link_type" "enum_posts_blocks_fullwidth_cta_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_fullwidth_cta_link_appearance" DEFAULT 'primary',
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_areas_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "posts_blocks_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"filter_label" varchar DEFAULT 'Find your town:',
  	"filter_url" varchar,
  	"placeholder" varchar DEFAULT 'Filter by place name',
  	"load_more_label" varchar DEFAULT 'Load more',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_team_profile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"bio" jsonb,
  	"link_type" "enum_posts_blocks_team_profile_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum_posts_blocks_team_profile_link_appearance" DEFAULT 'primary',
  	"image_position" "enum_posts_blocks_team_profile_image_position" DEFAULT 'left',
  	"background" "enum_posts_blocks_team_profile_background" DEFAULT 'white',
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_stacked_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum_posts_blocks_stacked_items_image_position" DEFAULT 'left'
  );
  
  CREATE TABLE "posts_blocks_stacked" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"intro" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_sponsor" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"background_image_id" integer,
  	"crest_id" integer,
  	"kit_id" integer,
  	"sponsored_by_label" varchar DEFAULT 'Sponsored by',
  	"sponsor_logo_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_image_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "posts_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"intro" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"embed_url" varchar,
  	"title" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_latest_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Industry news',
  	"limit" numeric DEFAULT 8,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts_blocks_post_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Help and Guidance',
  	"per_page" numeric DEFAULT 12,
  	"block_name" varchar
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"featured_image_id" integer,
  	"excerpt" varchar,
  	"reading_time" varchar,
  	"slug" varchar,
  	"published_at" timestamp(3) with time zone,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_no_index" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"media_id" integer,
  	"testimonials_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "_posts_v_blocks_home_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_home_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_home_hero_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_home_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading_line1" varchar,
  	"heading_line2" varchar,
  	"subheading" varchar,
  	"mobile_call_type" "enum__posts_v_blocks_home_hero_mobile_call_type" DEFAULT 'custom',
  	"mobile_call_new_tab" boolean,
  	"mobile_call_url" varchar,
  	"mobile_call_label" varchar,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_page_hero_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_page_hero_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_page_hero_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_page_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"image_id" integer,
  	"show_breadcrumbs" boolean DEFAULT true,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text_image_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"content" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text_image_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_text_image_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_text_image_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text_image" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum__posts_v_blocks_text_image_image_position" DEFAULT 'left',
  	"style" "enum__posts_v_blocks_text_image_style" DEFAULT 'contained',
  	"background" "enum__posts_v_blocks_text_image_background" DEFAULT 'white',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text_block_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_text_block_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_text_block_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_text_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_heading_text_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"link_type" "enum__posts_v_blocks_heading_text_links_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_heading_text_links_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_heading_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_columns_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"colour" "enum__posts_v_blocks_columns_items_colour" DEFAULT 'primary',
  	"image_id" integer,
  	"content" jsonb,
  	"link_type" "enum__posts_v_blocks_columns_items_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__posts_v_blocks_columns_style" DEFAULT 'cards',
  	"heading" varchar,
  	"subheading" varchar,
  	"intro" jsonb,
  	"show_cta" boolean DEFAULT false,
  	"cta_heading" varchar,
  	"cta_content" jsonb,
  	"cta_link_type" "enum__posts_v_blocks_columns_cta_link_type" DEFAULT 'custom',
  	"cta_link_new_tab" boolean,
  	"cta_link_url" varchar,
  	"cta_link_label" varchar,
  	"footer_link_type" "enum__posts_v_blocks_columns_footer_link_type" DEFAULT 'custom',
  	"footer_link_new_tab" boolean,
  	"footer_link_url" varchar,
  	"footer_link_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_usps_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"content" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_usps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_logos_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"heading_size" "enum__posts_v_blocks_logos_heading_size" DEFAULT 'small',
  	"intro" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_reviews" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"logo_id" integer,
  	"background_image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"style" "enum__posts_v_blocks_form_block_style" DEFAULT 'dark',
  	"content" jsonb,
  	"phone_link_type" "enum__posts_v_blocks_form_block_phone_link_type" DEFAULT 'custom',
  	"phone_link_new_tab" boolean,
  	"phone_link_url" varchar,
  	"phone_link_label" varchar,
  	"side_label" varchar,
  	"form_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_cta_banner" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"text" varchar,
  	"link_type" "enum__posts_v_blocks_cta_banner_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_cta_banner_link_appearance" DEFAULT 'primary',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_fullwidth_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__posts_v_blocks_fullwidth_cta_variant" DEFAULT 'overlay',
  	"content" jsonb,
  	"link_type" "enum__posts_v_blocks_fullwidth_cta_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_fullwidth_cta_link_appearance" DEFAULT 'primary',
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_areas_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_areas" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"intro" varchar,
  	"filter_label" varchar DEFAULT 'Find your town:',
  	"filter_url" varchar,
  	"placeholder" varchar DEFAULT 'Filter by place name',
  	"load_more_label" varchar DEFAULT 'Load more',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_team_profile" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"image_id" integer,
  	"bio" jsonb,
  	"link_type" "enum__posts_v_blocks_team_profile_link_type" DEFAULT 'custom',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"link_appearance" "enum__posts_v_blocks_team_profile_link_appearance" DEFAULT 'primary',
  	"image_position" "enum__posts_v_blocks_team_profile_image_position" DEFAULT 'left',
  	"background" "enum__posts_v_blocks_team_profile_background" DEFAULT 'white',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_stacked_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"image_id" integer,
  	"image_position" "enum__posts_v_blocks_stacked_items_image_position" DEFAULT 'left',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_stacked" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"intro" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_sponsor" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"content" jsonb,
  	"background_image_id" integer,
  	"crest_id" integer,
  	"kit_id" integer,
  	"sponsored_by_label" varchar DEFAULT 'Sponsored by',
  	"sponsor_logo_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_image_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_gallery_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"intro" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"embed_url" varchar,
  	"title" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_latest_posts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Industry news',
  	"limit" numeric DEFAULT 8,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v_blocks_post_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar DEFAULT 'Help and Guidance',
  	"per_page" numeric DEFAULT 12,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_featured_image_id" integer,
  	"version_excerpt" varchar,
  	"version_reading_time" varchar,
  	"version_slug" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"media_id" integer,
  	"testimonials_id" integer,
  	"categories_id" integer
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"content" varchar NOT NULL,
  	"rating" numeric DEFAULT 5,
  	"sort_order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"source_url" varchar,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "forms_blocks_checkbox" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"default_value" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_email" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_message" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"message" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_select_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"placeholder" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email_to" varchar,
  	"cc" varchar,
  	"bcc" varchar,
  	"reply_to" varchar,
  	"email_from" varchar,
  	"subject" varchar DEFAULT 'You''ve received a new message.' NOT NULL,
  	"message" jsonb
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"submit_button_label" varchar,
  	"confirmation_type" "enum_forms_confirmation_type" DEFAULT 'message',
  	"confirmation_message" jsonb,
  	"redirect_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_submissions_submission_data" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer,
  	"categories_id" integer,
  	"testimonials_id" integer,
  	"media_id" integer,
  	"users_id" integer,
  	"redirects_id" integer,
  	"forms_id" integer,
  	"form_submissions_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_top_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_header_top_links_icon" DEFAULT 'pin',
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "header_nav_items_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"show_top_bar" boolean DEFAULT true,
  	"rating_image_id" integer,
  	"logo_id" integer,
  	"cta_button_type" "enum_header_cta_button_type" DEFAULT 'custom',
  	"cta_button_new_tab" boolean,
  	"cta_button_url" varchar,
  	"cta_button_label" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"posts_id" integer
  );
  
  CREATE TABLE "footer_menu" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_socials" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_footer_socials_platform" NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "footer_group_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_link_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"address" varchar,
  	"phone" varchar,
  	"email" varchar,
  	"copyright" varchar,
  	"credit_text" varchar DEFAULT 'Website created by',
  	"credit_label" varchar DEFAULT 'Own Your Space',
  	"credit_url" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'Acorn Environment Services Ltd',
  	"phone" varchar DEFAULT '0161 483 7112',
  	"email" varchar DEFAULT 'sales@acornenvironment.com',
  	"address" varchar,
  	"show_call_button" boolean DEFAULT true,
  	"title_suffix" varchar DEFAULT ' - Acorn Environment Services Ltd',
  	"default_meta_description" varchar DEFAULT 'Pest control, pest proofing and water hygiene specialists covering the North West and Yorkshire. Call Acorn Environment Services 24/7.',
  	"default_meta_image_id" integer,
  	"blog_breadcrumb_label" varchar DEFAULT 'Help & Advice',
  	"blog_index_path" varchar DEFAULT '/help-and-advice',
  	"blog_category_badge" varchar DEFAULT 'News',
  	"blog_read_more" varchar DEFAULT 'Read more',
  	"blog_reading_time_label" varchar DEFAULT 'Estimated reading time:',
  	"blog_by_label" varchar DEFAULT '',
  	"not_found_heading" varchar DEFAULT 'Sorry, we couldn’t find that page',
  	"not_found_text" varchar DEFAULT 'The page may have moved. Try our homepage, or call us and we will point you in the right direction.',
  	"not_found_button_label" varchar DEFAULT 'Back to home',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_blocks_home_hero_links" ADD CONSTRAINT "pages_blocks_home_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_home_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero" ADD CONSTRAINT "pages_blocks_home_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_home_hero" ADD CONSTRAINT "pages_blocks_home_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero_links" ADD CONSTRAINT "pages_blocks_page_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero" ADD CONSTRAINT "pages_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_page_hero" ADD CONSTRAINT "pages_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image_features" ADD CONSTRAINT "pages_blocks_text_image_features_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image_features" ADD CONSTRAINT "pages_blocks_text_image_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image_links" ADD CONSTRAINT "pages_blocks_text_image_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_image" ADD CONSTRAINT "pages_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_block_links" ADD CONSTRAINT "pages_blocks_text_block_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_text_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_text_block" ADD CONSTRAINT "pages_blocks_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_heading_text_links" ADD CONSTRAINT "pages_blocks_heading_text_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_heading_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_heading_text" ADD CONSTRAINT "pages_blocks_heading_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns_items" ADD CONSTRAINT "pages_blocks_columns_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns_items" ADD CONSTRAINT "pages_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_columns" ADD CONSTRAINT "pages_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_usps_items" ADD CONSTRAINT "pages_blocks_usps_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_usps_items" ADD CONSTRAINT "pages_blocks_usps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_usps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_usps" ADD CONSTRAINT "pages_blocks_usps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logos_logos" ADD CONSTRAINT "pages_blocks_logos_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_logos_logos" ADD CONSTRAINT "pages_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logos" ADD CONSTRAINT "pages_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_reviews" ADD CONSTRAINT "pages_blocks_reviews_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_reviews" ADD CONSTRAINT "pages_blocks_reviews_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_reviews" ADD CONSTRAINT "pages_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta_banner" ADD CONSTRAINT "pages_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_fullwidth_cta" ADD CONSTRAINT "pages_blocks_fullwidth_cta_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_fullwidth_cta" ADD CONSTRAINT "pages_blocks_fullwidth_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_areas_items" ADD CONSTRAINT "pages_blocks_areas_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_areas" ADD CONSTRAINT "pages_blocks_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_profile" ADD CONSTRAINT "pages_blocks_team_profile_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_profile" ADD CONSTRAINT "pages_blocks_team_profile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stacked_items" ADD CONSTRAINT "pages_blocks_stacked_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_stacked_items" ADD CONSTRAINT "pages_blocks_stacked_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stacked"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stacked" ADD CONSTRAINT "pages_blocks_stacked_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_sponsor" ADD CONSTRAINT "pages_blocks_sponsor_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_sponsor" ADD CONSTRAINT "pages_blocks_sponsor_crest_id_media_id_fk" FOREIGN KEY ("crest_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_sponsor" ADD CONSTRAINT "pages_blocks_sponsor_kit_id_media_id_fk" FOREIGN KEY ("kit_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_sponsor" ADD CONSTRAINT "pages_blocks_sponsor_sponsor_logo_id_media_id_fk" FOREIGN KEY ("sponsor_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_sponsor" ADD CONSTRAINT "pages_blocks_sponsor_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_block" ADD CONSTRAINT "pages_blocks_image_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_image_block" ADD CONSTRAINT "pages_blocks_image_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery_images" ADD CONSTRAINT "pages_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gallery" ADD CONSTRAINT "pages_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_map" ADD CONSTRAINT "pages_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_latest_posts" ADD CONSTRAINT "pages_blocks_latest_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_post_grid" ADD CONSTRAINT "pages_blocks_post_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_breadcrumbs" ADD CONSTRAINT "pages_breadcrumbs_doc_id_pages_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_breadcrumbs" ADD CONSTRAINT "pages_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero_links" ADD CONSTRAINT "_pages_v_blocks_home_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_home_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero" ADD CONSTRAINT "_pages_v_blocks_home_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_home_hero" ADD CONSTRAINT "_pages_v_blocks_home_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero_links" ADD CONSTRAINT "_pages_v_blocks_page_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero" ADD CONSTRAINT "_pages_v_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_page_hero" ADD CONSTRAINT "_pages_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image_features" ADD CONSTRAINT "_pages_v_blocks_text_image_features_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image_features" ADD CONSTRAINT "_pages_v_blocks_text_image_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image_links" ADD CONSTRAINT "_pages_v_blocks_text_image_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_image" ADD CONSTRAINT "_pages_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_block_links" ADD CONSTRAINT "_pages_v_blocks_text_block_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_text_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_text_block" ADD CONSTRAINT "_pages_v_blocks_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_heading_text_links" ADD CONSTRAINT "_pages_v_blocks_heading_text_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_heading_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_heading_text" ADD CONSTRAINT "_pages_v_blocks_heading_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns_items" ADD CONSTRAINT "_pages_v_blocks_columns_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns_items" ADD CONSTRAINT "_pages_v_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_columns" ADD CONSTRAINT "_pages_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_usps_items" ADD CONSTRAINT "_pages_v_blocks_usps_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_usps_items" ADD CONSTRAINT "_pages_v_blocks_usps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_usps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_usps" ADD CONSTRAINT "_pages_v_blocks_usps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos_logos" ADD CONSTRAINT "_pages_v_blocks_logos_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos_logos" ADD CONSTRAINT "_pages_v_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logos" ADD CONSTRAINT "_pages_v_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_reviews" ADD CONSTRAINT "_pages_v_blocks_reviews_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_reviews" ADD CONSTRAINT "_pages_v_blocks_reviews_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_reviews" ADD CONSTRAINT "_pages_v_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta_banner" ADD CONSTRAINT "_pages_v_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_fullwidth_cta" ADD CONSTRAINT "_pages_v_blocks_fullwidth_cta_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_fullwidth_cta" ADD CONSTRAINT "_pages_v_blocks_fullwidth_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_areas_items" ADD CONSTRAINT "_pages_v_blocks_areas_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_areas" ADD CONSTRAINT "_pages_v_blocks_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_profile" ADD CONSTRAINT "_pages_v_blocks_team_profile_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_profile" ADD CONSTRAINT "_pages_v_blocks_team_profile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stacked_items" ADD CONSTRAINT "_pages_v_blocks_stacked_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stacked_items" ADD CONSTRAINT "_pages_v_blocks_stacked_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stacked"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stacked" ADD CONSTRAINT "_pages_v_blocks_stacked_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sponsor" ADD CONSTRAINT "_pages_v_blocks_sponsor_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sponsor" ADD CONSTRAINT "_pages_v_blocks_sponsor_crest_id_media_id_fk" FOREIGN KEY ("crest_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sponsor" ADD CONSTRAINT "_pages_v_blocks_sponsor_kit_id_media_id_fk" FOREIGN KEY ("kit_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sponsor" ADD CONSTRAINT "_pages_v_blocks_sponsor_sponsor_logo_id_media_id_fk" FOREIGN KEY ("sponsor_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_sponsor" ADD CONSTRAINT "_pages_v_blocks_sponsor_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_block" ADD CONSTRAINT "_pages_v_blocks_image_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_image_block" ADD CONSTRAINT "_pages_v_blocks_image_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery_images" ADD CONSTRAINT "_pages_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gallery" ADD CONSTRAINT "_pages_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_map" ADD CONSTRAINT "_pages_v_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_latest_posts" ADD CONSTRAINT "_pages_v_blocks_latest_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_post_grid" ADD CONSTRAINT "_pages_v_blocks_post_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_breadcrumbs" ADD CONSTRAINT "_pages_v_version_breadcrumbs_doc_id_pages_id_fk" FOREIGN KEY ("doc_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_version_breadcrumbs" ADD CONSTRAINT "_pages_v_version_breadcrumbs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_parent_id_pages_id_fk" FOREIGN KEY ("version_parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_home_hero_links" ADD CONSTRAINT "posts_blocks_home_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_home_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_home_hero" ADD CONSTRAINT "posts_blocks_home_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_home_hero" ADD CONSTRAINT "posts_blocks_home_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_page_hero_links" ADD CONSTRAINT "posts_blocks_page_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_page_hero" ADD CONSTRAINT "posts_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_page_hero" ADD CONSTRAINT "posts_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_image_features" ADD CONSTRAINT "posts_blocks_text_image_features_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_image_features" ADD CONSTRAINT "posts_blocks_text_image_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_image_links" ADD CONSTRAINT "posts_blocks_text_image_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_image" ADD CONSTRAINT "posts_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_image" ADD CONSTRAINT "posts_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_block_links" ADD CONSTRAINT "posts_blocks_text_block_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_text_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_text_block" ADD CONSTRAINT "posts_blocks_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_heading_text_links" ADD CONSTRAINT "posts_blocks_heading_text_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_heading_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_heading_text" ADD CONSTRAINT "posts_blocks_heading_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_columns_items" ADD CONSTRAINT "posts_blocks_columns_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_columns_items" ADD CONSTRAINT "posts_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_columns" ADD CONSTRAINT "posts_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_usps_items" ADD CONSTRAINT "posts_blocks_usps_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_usps_items" ADD CONSTRAINT "posts_blocks_usps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_usps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_usps" ADD CONSTRAINT "posts_blocks_usps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_logos_logos" ADD CONSTRAINT "posts_blocks_logos_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_logos_logos" ADD CONSTRAINT "posts_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_logos" ADD CONSTRAINT "posts_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_faq_items" ADD CONSTRAINT "posts_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_faq" ADD CONSTRAINT "posts_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_reviews" ADD CONSTRAINT "posts_blocks_reviews_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_reviews" ADD CONSTRAINT "posts_blocks_reviews_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_reviews" ADD CONSTRAINT "posts_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_form_block" ADD CONSTRAINT "posts_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_form_block" ADD CONSTRAINT "posts_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_cta_banner" ADD CONSTRAINT "posts_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_fullwidth_cta" ADD CONSTRAINT "posts_blocks_fullwidth_cta_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_fullwidth_cta" ADD CONSTRAINT "posts_blocks_fullwidth_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_areas_items" ADD CONSTRAINT "posts_blocks_areas_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_areas" ADD CONSTRAINT "posts_blocks_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_team_profile" ADD CONSTRAINT "posts_blocks_team_profile_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_team_profile" ADD CONSTRAINT "posts_blocks_team_profile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_stacked_items" ADD CONSTRAINT "posts_blocks_stacked_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_stacked_items" ADD CONSTRAINT "posts_blocks_stacked_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_stacked"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_stacked" ADD CONSTRAINT "posts_blocks_stacked_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_sponsor" ADD CONSTRAINT "posts_blocks_sponsor_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_sponsor" ADD CONSTRAINT "posts_blocks_sponsor_crest_id_media_id_fk" FOREIGN KEY ("crest_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_sponsor" ADD CONSTRAINT "posts_blocks_sponsor_kit_id_media_id_fk" FOREIGN KEY ("kit_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_sponsor" ADD CONSTRAINT "posts_blocks_sponsor_sponsor_logo_id_media_id_fk" FOREIGN KEY ("sponsor_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_sponsor" ADD CONSTRAINT "posts_blocks_sponsor_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_image_block" ADD CONSTRAINT "posts_blocks_image_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_image_block" ADD CONSTRAINT "posts_blocks_image_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_images" ADD CONSTRAINT "posts_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery_images" ADD CONSTRAINT "posts_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_gallery" ADD CONSTRAINT "posts_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_map" ADD CONSTRAINT "posts_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_latest_posts" ADD CONSTRAINT "posts_blocks_latest_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_blocks_post_grid" ADD CONSTRAINT "posts_blocks_post_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_featured_image_id_media_id_fk" FOREIGN KEY ("featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_home_hero_links" ADD CONSTRAINT "_posts_v_blocks_home_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_home_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_home_hero" ADD CONSTRAINT "_posts_v_blocks_home_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_home_hero" ADD CONSTRAINT "_posts_v_blocks_home_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_page_hero_links" ADD CONSTRAINT "_posts_v_blocks_page_hero_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_page_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_page_hero" ADD CONSTRAINT "_posts_v_blocks_page_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_page_hero" ADD CONSTRAINT "_posts_v_blocks_page_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_image_features" ADD CONSTRAINT "_posts_v_blocks_text_image_features_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_image_features" ADD CONSTRAINT "_posts_v_blocks_text_image_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_image_links" ADD CONSTRAINT "_posts_v_blocks_text_image_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_text_image"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_image" ADD CONSTRAINT "_posts_v_blocks_text_image_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_image" ADD CONSTRAINT "_posts_v_blocks_text_image_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_block_links" ADD CONSTRAINT "_posts_v_blocks_text_block_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_text_block"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_text_block" ADD CONSTRAINT "_posts_v_blocks_text_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_heading_text_links" ADD CONSTRAINT "_posts_v_blocks_heading_text_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_heading_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_heading_text" ADD CONSTRAINT "_posts_v_blocks_heading_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_columns_items" ADD CONSTRAINT "_posts_v_blocks_columns_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_columns_items" ADD CONSTRAINT "_posts_v_blocks_columns_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_columns" ADD CONSTRAINT "_posts_v_blocks_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_usps_items" ADD CONSTRAINT "_posts_v_blocks_usps_items_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_usps_items" ADD CONSTRAINT "_posts_v_blocks_usps_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_usps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_usps" ADD CONSTRAINT "_posts_v_blocks_usps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_logos_logos" ADD CONSTRAINT "_posts_v_blocks_logos_logos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_logos_logos" ADD CONSTRAINT "_posts_v_blocks_logos_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_logos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_logos" ADD CONSTRAINT "_posts_v_blocks_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_faq_items" ADD CONSTRAINT "_posts_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_faq" ADD CONSTRAINT "_posts_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_reviews" ADD CONSTRAINT "_posts_v_blocks_reviews_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_reviews" ADD CONSTRAINT "_posts_v_blocks_reviews_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_reviews" ADD CONSTRAINT "_posts_v_blocks_reviews_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_form_block" ADD CONSTRAINT "_posts_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_form_block" ADD CONSTRAINT "_posts_v_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_cta_banner" ADD CONSTRAINT "_posts_v_blocks_cta_banner_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_fullwidth_cta" ADD CONSTRAINT "_posts_v_blocks_fullwidth_cta_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_fullwidth_cta" ADD CONSTRAINT "_posts_v_blocks_fullwidth_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_areas_items" ADD CONSTRAINT "_posts_v_blocks_areas_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_areas"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_areas" ADD CONSTRAINT "_posts_v_blocks_areas_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_team_profile" ADD CONSTRAINT "_posts_v_blocks_team_profile_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_team_profile" ADD CONSTRAINT "_posts_v_blocks_team_profile_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_stacked_items" ADD CONSTRAINT "_posts_v_blocks_stacked_items_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_stacked_items" ADD CONSTRAINT "_posts_v_blocks_stacked_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_stacked"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_stacked" ADD CONSTRAINT "_posts_v_blocks_stacked_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_sponsor" ADD CONSTRAINT "_posts_v_blocks_sponsor_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_sponsor" ADD CONSTRAINT "_posts_v_blocks_sponsor_crest_id_media_id_fk" FOREIGN KEY ("crest_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_sponsor" ADD CONSTRAINT "_posts_v_blocks_sponsor_kit_id_media_id_fk" FOREIGN KEY ("kit_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_sponsor" ADD CONSTRAINT "_posts_v_blocks_sponsor_sponsor_logo_id_media_id_fk" FOREIGN KEY ("sponsor_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_sponsor" ADD CONSTRAINT "_posts_v_blocks_sponsor_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_image_block" ADD CONSTRAINT "_posts_v_blocks_image_block_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_image_block" ADD CONSTRAINT "_posts_v_blocks_image_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_images" ADD CONSTRAINT "_posts_v_blocks_gallery_images_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery_images" ADD CONSTRAINT "_posts_v_blocks_gallery_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v_blocks_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_gallery" ADD CONSTRAINT "_posts_v_blocks_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_map" ADD CONSTRAINT "_posts_v_blocks_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_latest_posts" ADD CONSTRAINT "_posts_v_blocks_latest_posts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_blocks_post_grid" ADD CONSTRAINT "_posts_v_blocks_post_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_featured_image_id_media_id_fk" FOREIGN KEY ("version_featured_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkbox" ADD CONSTRAINT "forms_blocks_checkbox_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_email" ADD CONSTRAINT "forms_blocks_email_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_message" ADD CONSTRAINT "forms_blocks_message_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_number" ADD CONSTRAINT "forms_blocks_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_options" ADD CONSTRAINT "forms_blocks_select_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select" ADD CONSTRAINT "forms_blocks_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_text" ADD CONSTRAINT "forms_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_textarea" ADD CONSTRAINT "forms_blocks_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails" ADD CONSTRAINT "forms_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_submission_data" ADD CONSTRAINT "form_submissions_submission_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_top_links" ADD CONSTRAINT "header_top_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_children" ADD CONSTRAINT "header_nav_items_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_rating_image_id_media_id_fk" FOREIGN KEY ("rating_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_menu" ADD CONSTRAINT "footer_menu_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_socials" ADD CONSTRAINT "footer_socials_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_badges" ADD CONSTRAINT "footer_badges_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_badges" ADD CONSTRAINT "footer_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_group_links" ADD CONSTRAINT "footer_group_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_link_groups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_link_groups" ADD CONSTRAINT "footer_link_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings" ADD CONSTRAINT "settings_default_meta_image_id_media_id_fk" FOREIGN KEY ("default_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_home_hero_links_order_idx" ON "pages_blocks_home_hero_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_links_parent_id_idx" ON "pages_blocks_home_hero_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_order_idx" ON "pages_blocks_home_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_home_hero_parent_id_idx" ON "pages_blocks_home_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_home_hero_path_idx" ON "pages_blocks_home_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_home_hero_image_idx" ON "pages_blocks_home_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_page_hero_links_order_idx" ON "pages_blocks_page_hero_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_links_parent_id_idx" ON "pages_blocks_page_hero_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_order_idx" ON "pages_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_page_hero_parent_id_idx" ON "pages_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_page_hero_path_idx" ON "pages_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_page_hero_image_idx" ON "pages_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "pages_blocks_text_image_features_order_idx" ON "pages_blocks_text_image_features" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_features_parent_id_idx" ON "pages_blocks_text_image_features" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_features_icon_idx" ON "pages_blocks_text_image_features" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_text_image_links_order_idx" ON "pages_blocks_text_image_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_links_parent_id_idx" ON "pages_blocks_text_image_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_order_idx" ON "pages_blocks_text_image" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_image_parent_id_idx" ON "pages_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_image_path_idx" ON "pages_blocks_text_image" USING btree ("_path");
  CREATE INDEX "pages_blocks_text_image_image_idx" ON "pages_blocks_text_image" USING btree ("image_id");
  CREATE INDEX "pages_blocks_text_block_links_order_idx" ON "pages_blocks_text_block_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_block_links_parent_id_idx" ON "pages_blocks_text_block_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_block_order_idx" ON "pages_blocks_text_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_text_block_parent_id_idx" ON "pages_blocks_text_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_text_block_path_idx" ON "pages_blocks_text_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_heading_text_links_order_idx" ON "pages_blocks_heading_text_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_heading_text_links_parent_id_idx" ON "pages_blocks_heading_text_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_heading_text_order_idx" ON "pages_blocks_heading_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_heading_text_parent_id_idx" ON "pages_blocks_heading_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_heading_text_path_idx" ON "pages_blocks_heading_text" USING btree ("_path");
  CREATE INDEX "pages_blocks_columns_items_order_idx" ON "pages_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_columns_items_parent_id_idx" ON "pages_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_columns_items_image_idx" ON "pages_blocks_columns_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_columns_order_idx" ON "pages_blocks_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_columns_parent_id_idx" ON "pages_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_columns_path_idx" ON "pages_blocks_columns" USING btree ("_path");
  CREATE INDEX "pages_blocks_usps_items_order_idx" ON "pages_blocks_usps_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_usps_items_parent_id_idx" ON "pages_blocks_usps_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_usps_items_icon_idx" ON "pages_blocks_usps_items" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_usps_order_idx" ON "pages_blocks_usps" USING btree ("_order");
  CREATE INDEX "pages_blocks_usps_parent_id_idx" ON "pages_blocks_usps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_usps_path_idx" ON "pages_blocks_usps" USING btree ("_path");
  CREATE INDEX "pages_blocks_logos_logos_order_idx" ON "pages_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_logos_logos_parent_id_idx" ON "pages_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logos_logos_image_idx" ON "pages_blocks_logos_logos" USING btree ("image_id");
  CREATE INDEX "pages_blocks_logos_order_idx" ON "pages_blocks_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_logos_parent_id_idx" ON "pages_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logos_path_idx" ON "pages_blocks_logos" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_reviews_order_idx" ON "pages_blocks_reviews" USING btree ("_order");
  CREATE INDEX "pages_blocks_reviews_parent_id_idx" ON "pages_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_reviews_path_idx" ON "pages_blocks_reviews" USING btree ("_path");
  CREATE INDEX "pages_blocks_reviews_logo_idx" ON "pages_blocks_reviews" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_reviews_background_image_idx" ON "pages_blocks_reviews" USING btree ("background_image_id");
  CREATE INDEX "pages_blocks_form_block_order_idx" ON "pages_blocks_form_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_block_parent_id_idx" ON "pages_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_block_path_idx" ON "pages_blocks_form_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_block_form_idx" ON "pages_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "pages_blocks_cta_banner_order_idx" ON "pages_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_banner_parent_id_idx" ON "pages_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_banner_path_idx" ON "pages_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "pages_blocks_fullwidth_cta_order_idx" ON "pages_blocks_fullwidth_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_fullwidth_cta_parent_id_idx" ON "pages_blocks_fullwidth_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_fullwidth_cta_path_idx" ON "pages_blocks_fullwidth_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_fullwidth_cta_image_idx" ON "pages_blocks_fullwidth_cta" USING btree ("image_id");
  CREATE INDEX "pages_blocks_areas_items_order_idx" ON "pages_blocks_areas_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_areas_items_parent_id_idx" ON "pages_blocks_areas_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_areas_order_idx" ON "pages_blocks_areas" USING btree ("_order");
  CREATE INDEX "pages_blocks_areas_parent_id_idx" ON "pages_blocks_areas" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_areas_path_idx" ON "pages_blocks_areas" USING btree ("_path");
  CREATE INDEX "pages_blocks_team_profile_order_idx" ON "pages_blocks_team_profile" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_profile_parent_id_idx" ON "pages_blocks_team_profile" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_profile_path_idx" ON "pages_blocks_team_profile" USING btree ("_path");
  CREATE INDEX "pages_blocks_team_profile_image_idx" ON "pages_blocks_team_profile" USING btree ("image_id");
  CREATE INDEX "pages_blocks_stacked_items_order_idx" ON "pages_blocks_stacked_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_stacked_items_parent_id_idx" ON "pages_blocks_stacked_items" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stacked_items_image_idx" ON "pages_blocks_stacked_items" USING btree ("image_id");
  CREATE INDEX "pages_blocks_stacked_order_idx" ON "pages_blocks_stacked" USING btree ("_order");
  CREATE INDEX "pages_blocks_stacked_parent_id_idx" ON "pages_blocks_stacked" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stacked_path_idx" ON "pages_blocks_stacked" USING btree ("_path");
  CREATE INDEX "pages_blocks_sponsor_order_idx" ON "pages_blocks_sponsor" USING btree ("_order");
  CREATE INDEX "pages_blocks_sponsor_parent_id_idx" ON "pages_blocks_sponsor" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_sponsor_path_idx" ON "pages_blocks_sponsor" USING btree ("_path");
  CREATE INDEX "pages_blocks_sponsor_background_image_idx" ON "pages_blocks_sponsor" USING btree ("background_image_id");
  CREATE INDEX "pages_blocks_sponsor_crest_idx" ON "pages_blocks_sponsor" USING btree ("crest_id");
  CREATE INDEX "pages_blocks_sponsor_kit_idx" ON "pages_blocks_sponsor" USING btree ("kit_id");
  CREATE INDEX "pages_blocks_sponsor_sponsor_logo_idx" ON "pages_blocks_sponsor" USING btree ("sponsor_logo_id");
  CREATE INDEX "pages_blocks_image_block_order_idx" ON "pages_blocks_image_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_image_block_parent_id_idx" ON "pages_blocks_image_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_image_block_path_idx" ON "pages_blocks_image_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_image_block_image_idx" ON "pages_blocks_image_block" USING btree ("image_id");
  CREATE INDEX "pages_blocks_gallery_images_order_idx" ON "pages_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_images_parent_id_idx" ON "pages_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_images_image_idx" ON "pages_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "pages_blocks_gallery_order_idx" ON "pages_blocks_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_gallery_parent_id_idx" ON "pages_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gallery_path_idx" ON "pages_blocks_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_map_order_idx" ON "pages_blocks_map" USING btree ("_order");
  CREATE INDEX "pages_blocks_map_parent_id_idx" ON "pages_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_map_path_idx" ON "pages_blocks_map" USING btree ("_path");
  CREATE INDEX "pages_blocks_latest_posts_order_idx" ON "pages_blocks_latest_posts" USING btree ("_order");
  CREATE INDEX "pages_blocks_latest_posts_parent_id_idx" ON "pages_blocks_latest_posts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_latest_posts_path_idx" ON "pages_blocks_latest_posts" USING btree ("_path");
  CREATE INDEX "pages_blocks_post_grid_order_idx" ON "pages_blocks_post_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_post_grid_parent_id_idx" ON "pages_blocks_post_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_post_grid_path_idx" ON "pages_blocks_post_grid" USING btree ("_path");
  CREATE INDEX "pages_breadcrumbs_order_idx" ON "pages_breadcrumbs" USING btree ("_order");
  CREATE INDEX "pages_breadcrumbs_parent_id_idx" ON "pages_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "pages_breadcrumbs_doc_idx" ON "pages_breadcrumbs" USING btree ("doc_id");
  CREATE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE UNIQUE INDEX "pages_path_idx" ON "pages" USING btree ("path");
  CREATE INDEX "pages_parent_idx" ON "pages" USING btree ("parent_id");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "pages_rels_posts_id_idx" ON "pages_rels" USING btree ("posts_id");
  CREATE INDEX "pages_rels_media_id_idx" ON "pages_rels" USING btree ("media_id");
  CREATE INDEX "pages_rels_testimonials_id_idx" ON "pages_rels" USING btree ("testimonials_id");
  CREATE INDEX "_pages_v_blocks_home_hero_links_order_idx" ON "_pages_v_blocks_home_hero_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_hero_links_parent_id_idx" ON "_pages_v_blocks_home_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_hero_order_idx" ON "_pages_v_blocks_home_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_home_hero_parent_id_idx" ON "_pages_v_blocks_home_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_home_hero_path_idx" ON "_pages_v_blocks_home_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_home_hero_image_idx" ON "_pages_v_blocks_home_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_page_hero_links_order_idx" ON "_pages_v_blocks_page_hero_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_hero_links_parent_id_idx" ON "_pages_v_blocks_page_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_hero_order_idx" ON "_pages_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_page_hero_parent_id_idx" ON "_pages_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_page_hero_path_idx" ON "_pages_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_page_hero_image_idx" ON "_pages_v_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_text_image_features_order_idx" ON "_pages_v_blocks_text_image_features" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_features_parent_id_idx" ON "_pages_v_blocks_text_image_features" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_features_icon_idx" ON "_pages_v_blocks_text_image_features" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_text_image_links_order_idx" ON "_pages_v_blocks_text_image_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_links_parent_id_idx" ON "_pages_v_blocks_text_image_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_order_idx" ON "_pages_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_image_parent_id_idx" ON "_pages_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_image_path_idx" ON "_pages_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_text_image_image_idx" ON "_pages_v_blocks_text_image" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_text_block_links_order_idx" ON "_pages_v_blocks_text_block_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_block_links_parent_id_idx" ON "_pages_v_blocks_text_block_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_block_order_idx" ON "_pages_v_blocks_text_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_text_block_parent_id_idx" ON "_pages_v_blocks_text_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_text_block_path_idx" ON "_pages_v_blocks_text_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_heading_text_links_order_idx" ON "_pages_v_blocks_heading_text_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_heading_text_links_parent_id_idx" ON "_pages_v_blocks_heading_text_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_heading_text_order_idx" ON "_pages_v_blocks_heading_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_heading_text_parent_id_idx" ON "_pages_v_blocks_heading_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_heading_text_path_idx" ON "_pages_v_blocks_heading_text" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_columns_items_order_idx" ON "_pages_v_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_columns_items_parent_id_idx" ON "_pages_v_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_columns_items_image_idx" ON "_pages_v_blocks_columns_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_columns_order_idx" ON "_pages_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_columns_parent_id_idx" ON "_pages_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_columns_path_idx" ON "_pages_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_usps_items_order_idx" ON "_pages_v_blocks_usps_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_usps_items_parent_id_idx" ON "_pages_v_blocks_usps_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_usps_items_icon_idx" ON "_pages_v_blocks_usps_items" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_usps_order_idx" ON "_pages_v_blocks_usps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_usps_parent_id_idx" ON "_pages_v_blocks_usps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_usps_path_idx" ON "_pages_v_blocks_usps" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_logos_logos_order_idx" ON "_pages_v_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logos_logos_parent_id_idx" ON "_pages_v_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logos_logos_image_idx" ON "_pages_v_blocks_logos_logos" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_logos_order_idx" ON "_pages_v_blocks_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logos_parent_id_idx" ON "_pages_v_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logos_path_idx" ON "_pages_v_blocks_logos" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_reviews_order_idx" ON "_pages_v_blocks_reviews" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_reviews_parent_id_idx" ON "_pages_v_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_reviews_path_idx" ON "_pages_v_blocks_reviews" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_reviews_logo_idx" ON "_pages_v_blocks_reviews" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_reviews_background_image_idx" ON "_pages_v_blocks_reviews" USING btree ("background_image_id");
  CREATE INDEX "_pages_v_blocks_form_block_order_idx" ON "_pages_v_blocks_form_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_block_parent_id_idx" ON "_pages_v_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_block_path_idx" ON "_pages_v_blocks_form_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_block_form_idx" ON "_pages_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_order_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_banner_parent_id_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_banner_path_idx" ON "_pages_v_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_fullwidth_cta_order_idx" ON "_pages_v_blocks_fullwidth_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_fullwidth_cta_parent_id_idx" ON "_pages_v_blocks_fullwidth_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_fullwidth_cta_path_idx" ON "_pages_v_blocks_fullwidth_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_fullwidth_cta_image_idx" ON "_pages_v_blocks_fullwidth_cta" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_areas_items_order_idx" ON "_pages_v_blocks_areas_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_areas_items_parent_id_idx" ON "_pages_v_blocks_areas_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_areas_order_idx" ON "_pages_v_blocks_areas" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_areas_parent_id_idx" ON "_pages_v_blocks_areas" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_areas_path_idx" ON "_pages_v_blocks_areas" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_team_profile_order_idx" ON "_pages_v_blocks_team_profile" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_profile_parent_id_idx" ON "_pages_v_blocks_team_profile" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_profile_path_idx" ON "_pages_v_blocks_team_profile" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_team_profile_image_idx" ON "_pages_v_blocks_team_profile" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_stacked_items_order_idx" ON "_pages_v_blocks_stacked_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stacked_items_parent_id_idx" ON "_pages_v_blocks_stacked_items" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stacked_items_image_idx" ON "_pages_v_blocks_stacked_items" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_stacked_order_idx" ON "_pages_v_blocks_stacked" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stacked_parent_id_idx" ON "_pages_v_blocks_stacked" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stacked_path_idx" ON "_pages_v_blocks_stacked" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_sponsor_order_idx" ON "_pages_v_blocks_sponsor" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_sponsor_parent_id_idx" ON "_pages_v_blocks_sponsor" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_sponsor_path_idx" ON "_pages_v_blocks_sponsor" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_sponsor_background_image_idx" ON "_pages_v_blocks_sponsor" USING btree ("background_image_id");
  CREATE INDEX "_pages_v_blocks_sponsor_crest_idx" ON "_pages_v_blocks_sponsor" USING btree ("crest_id");
  CREATE INDEX "_pages_v_blocks_sponsor_kit_idx" ON "_pages_v_blocks_sponsor" USING btree ("kit_id");
  CREATE INDEX "_pages_v_blocks_sponsor_sponsor_logo_idx" ON "_pages_v_blocks_sponsor" USING btree ("sponsor_logo_id");
  CREATE INDEX "_pages_v_blocks_image_block_order_idx" ON "_pages_v_blocks_image_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_image_block_parent_id_idx" ON "_pages_v_blocks_image_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_image_block_path_idx" ON "_pages_v_blocks_image_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_image_block_image_idx" ON "_pages_v_blocks_image_block" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_order_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_images_parent_id_idx" ON "_pages_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_images_image_idx" ON "_pages_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_gallery_order_idx" ON "_pages_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gallery_parent_id_idx" ON "_pages_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gallery_path_idx" ON "_pages_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_map_order_idx" ON "_pages_v_blocks_map" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_map_parent_id_idx" ON "_pages_v_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_map_path_idx" ON "_pages_v_blocks_map" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_latest_posts_order_idx" ON "_pages_v_blocks_latest_posts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_latest_posts_parent_id_idx" ON "_pages_v_blocks_latest_posts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_latest_posts_path_idx" ON "_pages_v_blocks_latest_posts" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_post_grid_order_idx" ON "_pages_v_blocks_post_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_post_grid_parent_id_idx" ON "_pages_v_blocks_post_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_post_grid_path_idx" ON "_pages_v_blocks_post_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_version_breadcrumbs_order_idx" ON "_pages_v_version_breadcrumbs" USING btree ("_order");
  CREATE INDEX "_pages_v_version_breadcrumbs_parent_id_idx" ON "_pages_v_version_breadcrumbs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_breadcrumbs_doc_idx" ON "_pages_v_version_breadcrumbs" USING btree ("doc_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_path_idx" ON "_pages_v" USING btree ("version_path");
  CREATE INDEX "_pages_v_version_version_parent_idx" ON "_pages_v" USING btree ("version_parent_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_rels_posts_id_idx" ON "_pages_v_rels" USING btree ("posts_id");
  CREATE INDEX "_pages_v_rels_media_id_idx" ON "_pages_v_rels" USING btree ("media_id");
  CREATE INDEX "_pages_v_rels_testimonials_id_idx" ON "_pages_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "posts_blocks_home_hero_links_order_idx" ON "posts_blocks_home_hero_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_home_hero_links_parent_id_idx" ON "posts_blocks_home_hero_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_home_hero_order_idx" ON "posts_blocks_home_hero" USING btree ("_order");
  CREATE INDEX "posts_blocks_home_hero_parent_id_idx" ON "posts_blocks_home_hero" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_home_hero_path_idx" ON "posts_blocks_home_hero" USING btree ("_path");
  CREATE INDEX "posts_blocks_home_hero_image_idx" ON "posts_blocks_home_hero" USING btree ("image_id");
  CREATE INDEX "posts_blocks_page_hero_links_order_idx" ON "posts_blocks_page_hero_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_page_hero_links_parent_id_idx" ON "posts_blocks_page_hero_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_page_hero_order_idx" ON "posts_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "posts_blocks_page_hero_parent_id_idx" ON "posts_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_page_hero_path_idx" ON "posts_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "posts_blocks_page_hero_image_idx" ON "posts_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "posts_blocks_text_image_features_order_idx" ON "posts_blocks_text_image_features" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_image_features_parent_id_idx" ON "posts_blocks_text_image_features" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_image_features_icon_idx" ON "posts_blocks_text_image_features" USING btree ("icon_id");
  CREATE INDEX "posts_blocks_text_image_links_order_idx" ON "posts_blocks_text_image_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_image_links_parent_id_idx" ON "posts_blocks_text_image_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_image_order_idx" ON "posts_blocks_text_image" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_image_parent_id_idx" ON "posts_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_image_path_idx" ON "posts_blocks_text_image" USING btree ("_path");
  CREATE INDEX "posts_blocks_text_image_image_idx" ON "posts_blocks_text_image" USING btree ("image_id");
  CREATE INDEX "posts_blocks_text_block_links_order_idx" ON "posts_blocks_text_block_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_block_links_parent_id_idx" ON "posts_blocks_text_block_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_block_order_idx" ON "posts_blocks_text_block" USING btree ("_order");
  CREATE INDEX "posts_blocks_text_block_parent_id_idx" ON "posts_blocks_text_block" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_text_block_path_idx" ON "posts_blocks_text_block" USING btree ("_path");
  CREATE INDEX "posts_blocks_heading_text_links_order_idx" ON "posts_blocks_heading_text_links" USING btree ("_order");
  CREATE INDEX "posts_blocks_heading_text_links_parent_id_idx" ON "posts_blocks_heading_text_links" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_heading_text_order_idx" ON "posts_blocks_heading_text" USING btree ("_order");
  CREATE INDEX "posts_blocks_heading_text_parent_id_idx" ON "posts_blocks_heading_text" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_heading_text_path_idx" ON "posts_blocks_heading_text" USING btree ("_path");
  CREATE INDEX "posts_blocks_columns_items_order_idx" ON "posts_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_columns_items_parent_id_idx" ON "posts_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_columns_items_image_idx" ON "posts_blocks_columns_items" USING btree ("image_id");
  CREATE INDEX "posts_blocks_columns_order_idx" ON "posts_blocks_columns" USING btree ("_order");
  CREATE INDEX "posts_blocks_columns_parent_id_idx" ON "posts_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_columns_path_idx" ON "posts_blocks_columns" USING btree ("_path");
  CREATE INDEX "posts_blocks_usps_items_order_idx" ON "posts_blocks_usps_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_usps_items_parent_id_idx" ON "posts_blocks_usps_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_usps_items_icon_idx" ON "posts_blocks_usps_items" USING btree ("icon_id");
  CREATE INDEX "posts_blocks_usps_order_idx" ON "posts_blocks_usps" USING btree ("_order");
  CREATE INDEX "posts_blocks_usps_parent_id_idx" ON "posts_blocks_usps" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_usps_path_idx" ON "posts_blocks_usps" USING btree ("_path");
  CREATE INDEX "posts_blocks_logos_logos_order_idx" ON "posts_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "posts_blocks_logos_logos_parent_id_idx" ON "posts_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_logos_logos_image_idx" ON "posts_blocks_logos_logos" USING btree ("image_id");
  CREATE INDEX "posts_blocks_logos_order_idx" ON "posts_blocks_logos" USING btree ("_order");
  CREATE INDEX "posts_blocks_logos_parent_id_idx" ON "posts_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_logos_path_idx" ON "posts_blocks_logos" USING btree ("_path");
  CREATE INDEX "posts_blocks_faq_items_order_idx" ON "posts_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_faq_items_parent_id_idx" ON "posts_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_faq_order_idx" ON "posts_blocks_faq" USING btree ("_order");
  CREATE INDEX "posts_blocks_faq_parent_id_idx" ON "posts_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_faq_path_idx" ON "posts_blocks_faq" USING btree ("_path");
  CREATE INDEX "posts_blocks_reviews_order_idx" ON "posts_blocks_reviews" USING btree ("_order");
  CREATE INDEX "posts_blocks_reviews_parent_id_idx" ON "posts_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_reviews_path_idx" ON "posts_blocks_reviews" USING btree ("_path");
  CREATE INDEX "posts_blocks_reviews_logo_idx" ON "posts_blocks_reviews" USING btree ("logo_id");
  CREATE INDEX "posts_blocks_reviews_background_image_idx" ON "posts_blocks_reviews" USING btree ("background_image_id");
  CREATE INDEX "posts_blocks_form_block_order_idx" ON "posts_blocks_form_block" USING btree ("_order");
  CREATE INDEX "posts_blocks_form_block_parent_id_idx" ON "posts_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_form_block_path_idx" ON "posts_blocks_form_block" USING btree ("_path");
  CREATE INDEX "posts_blocks_form_block_form_idx" ON "posts_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "posts_blocks_cta_banner_order_idx" ON "posts_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "posts_blocks_cta_banner_parent_id_idx" ON "posts_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_cta_banner_path_idx" ON "posts_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "posts_blocks_fullwidth_cta_order_idx" ON "posts_blocks_fullwidth_cta" USING btree ("_order");
  CREATE INDEX "posts_blocks_fullwidth_cta_parent_id_idx" ON "posts_blocks_fullwidth_cta" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_fullwidth_cta_path_idx" ON "posts_blocks_fullwidth_cta" USING btree ("_path");
  CREATE INDEX "posts_blocks_fullwidth_cta_image_idx" ON "posts_blocks_fullwidth_cta" USING btree ("image_id");
  CREATE INDEX "posts_blocks_areas_items_order_idx" ON "posts_blocks_areas_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_areas_items_parent_id_idx" ON "posts_blocks_areas_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_areas_order_idx" ON "posts_blocks_areas" USING btree ("_order");
  CREATE INDEX "posts_blocks_areas_parent_id_idx" ON "posts_blocks_areas" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_areas_path_idx" ON "posts_blocks_areas" USING btree ("_path");
  CREATE INDEX "posts_blocks_team_profile_order_idx" ON "posts_blocks_team_profile" USING btree ("_order");
  CREATE INDEX "posts_blocks_team_profile_parent_id_idx" ON "posts_blocks_team_profile" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_team_profile_path_idx" ON "posts_blocks_team_profile" USING btree ("_path");
  CREATE INDEX "posts_blocks_team_profile_image_idx" ON "posts_blocks_team_profile" USING btree ("image_id");
  CREATE INDEX "posts_blocks_stacked_items_order_idx" ON "posts_blocks_stacked_items" USING btree ("_order");
  CREATE INDEX "posts_blocks_stacked_items_parent_id_idx" ON "posts_blocks_stacked_items" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_stacked_items_image_idx" ON "posts_blocks_stacked_items" USING btree ("image_id");
  CREATE INDEX "posts_blocks_stacked_order_idx" ON "posts_blocks_stacked" USING btree ("_order");
  CREATE INDEX "posts_blocks_stacked_parent_id_idx" ON "posts_blocks_stacked" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_stacked_path_idx" ON "posts_blocks_stacked" USING btree ("_path");
  CREATE INDEX "posts_blocks_sponsor_order_idx" ON "posts_blocks_sponsor" USING btree ("_order");
  CREATE INDEX "posts_blocks_sponsor_parent_id_idx" ON "posts_blocks_sponsor" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_sponsor_path_idx" ON "posts_blocks_sponsor" USING btree ("_path");
  CREATE INDEX "posts_blocks_sponsor_background_image_idx" ON "posts_blocks_sponsor" USING btree ("background_image_id");
  CREATE INDEX "posts_blocks_sponsor_crest_idx" ON "posts_blocks_sponsor" USING btree ("crest_id");
  CREATE INDEX "posts_blocks_sponsor_kit_idx" ON "posts_blocks_sponsor" USING btree ("kit_id");
  CREATE INDEX "posts_blocks_sponsor_sponsor_logo_idx" ON "posts_blocks_sponsor" USING btree ("sponsor_logo_id");
  CREATE INDEX "posts_blocks_image_block_order_idx" ON "posts_blocks_image_block" USING btree ("_order");
  CREATE INDEX "posts_blocks_image_block_parent_id_idx" ON "posts_blocks_image_block" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_image_block_path_idx" ON "posts_blocks_image_block" USING btree ("_path");
  CREATE INDEX "posts_blocks_image_block_image_idx" ON "posts_blocks_image_block" USING btree ("image_id");
  CREATE INDEX "posts_blocks_gallery_images_order_idx" ON "posts_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_images_parent_id_idx" ON "posts_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_images_image_idx" ON "posts_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "posts_blocks_gallery_order_idx" ON "posts_blocks_gallery" USING btree ("_order");
  CREATE INDEX "posts_blocks_gallery_parent_id_idx" ON "posts_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_gallery_path_idx" ON "posts_blocks_gallery" USING btree ("_path");
  CREATE INDEX "posts_blocks_map_order_idx" ON "posts_blocks_map" USING btree ("_order");
  CREATE INDEX "posts_blocks_map_parent_id_idx" ON "posts_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_map_path_idx" ON "posts_blocks_map" USING btree ("_path");
  CREATE INDEX "posts_blocks_latest_posts_order_idx" ON "posts_blocks_latest_posts" USING btree ("_order");
  CREATE INDEX "posts_blocks_latest_posts_parent_id_idx" ON "posts_blocks_latest_posts" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_latest_posts_path_idx" ON "posts_blocks_latest_posts" USING btree ("_path");
  CREATE INDEX "posts_blocks_post_grid_order_idx" ON "posts_blocks_post_grid" USING btree ("_order");
  CREATE INDEX "posts_blocks_post_grid_parent_id_idx" ON "posts_blocks_post_grid" USING btree ("_parent_id");
  CREATE INDEX "posts_blocks_post_grid_path_idx" ON "posts_blocks_post_grid" USING btree ("_path");
  CREATE INDEX "posts_featured_image_idx" ON "posts" USING btree ("featured_image_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_meta_meta_image_idx" ON "posts" USING btree ("meta_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_pages_id_idx" ON "posts_rels" USING btree ("pages_id");
  CREATE INDEX "posts_rels_posts_id_idx" ON "posts_rels" USING btree ("posts_id");
  CREATE INDEX "posts_rels_media_id_idx" ON "posts_rels" USING btree ("media_id");
  CREATE INDEX "posts_rels_testimonials_id_idx" ON "posts_rels" USING btree ("testimonials_id");
  CREATE INDEX "posts_rels_categories_id_idx" ON "posts_rels" USING btree ("categories_id");
  CREATE INDEX "_posts_v_blocks_home_hero_links_order_idx" ON "_posts_v_blocks_home_hero_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_home_hero_links_parent_id_idx" ON "_posts_v_blocks_home_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_home_hero_order_idx" ON "_posts_v_blocks_home_hero" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_home_hero_parent_id_idx" ON "_posts_v_blocks_home_hero" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_home_hero_path_idx" ON "_posts_v_blocks_home_hero" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_home_hero_image_idx" ON "_posts_v_blocks_home_hero" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_page_hero_links_order_idx" ON "_posts_v_blocks_page_hero_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_page_hero_links_parent_id_idx" ON "_posts_v_blocks_page_hero_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_page_hero_order_idx" ON "_posts_v_blocks_page_hero" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_page_hero_parent_id_idx" ON "_posts_v_blocks_page_hero" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_page_hero_path_idx" ON "_posts_v_blocks_page_hero" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_page_hero_image_idx" ON "_posts_v_blocks_page_hero" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_text_image_features_order_idx" ON "_posts_v_blocks_text_image_features" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_image_features_parent_id_idx" ON "_posts_v_blocks_text_image_features" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_image_features_icon_idx" ON "_posts_v_blocks_text_image_features" USING btree ("icon_id");
  CREATE INDEX "_posts_v_blocks_text_image_links_order_idx" ON "_posts_v_blocks_text_image_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_image_links_parent_id_idx" ON "_posts_v_blocks_text_image_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_image_order_idx" ON "_posts_v_blocks_text_image" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_image_parent_id_idx" ON "_posts_v_blocks_text_image" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_image_path_idx" ON "_posts_v_blocks_text_image" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_text_image_image_idx" ON "_posts_v_blocks_text_image" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_text_block_links_order_idx" ON "_posts_v_blocks_text_block_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_block_links_parent_id_idx" ON "_posts_v_blocks_text_block_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_block_order_idx" ON "_posts_v_blocks_text_block" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_text_block_parent_id_idx" ON "_posts_v_blocks_text_block" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_text_block_path_idx" ON "_posts_v_blocks_text_block" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_heading_text_links_order_idx" ON "_posts_v_blocks_heading_text_links" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_heading_text_links_parent_id_idx" ON "_posts_v_blocks_heading_text_links" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_heading_text_order_idx" ON "_posts_v_blocks_heading_text" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_heading_text_parent_id_idx" ON "_posts_v_blocks_heading_text" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_heading_text_path_idx" ON "_posts_v_blocks_heading_text" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_columns_items_order_idx" ON "_posts_v_blocks_columns_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_columns_items_parent_id_idx" ON "_posts_v_blocks_columns_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_columns_items_image_idx" ON "_posts_v_blocks_columns_items" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_columns_order_idx" ON "_posts_v_blocks_columns" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_columns_parent_id_idx" ON "_posts_v_blocks_columns" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_columns_path_idx" ON "_posts_v_blocks_columns" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_usps_items_order_idx" ON "_posts_v_blocks_usps_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_usps_items_parent_id_idx" ON "_posts_v_blocks_usps_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_usps_items_icon_idx" ON "_posts_v_blocks_usps_items" USING btree ("icon_id");
  CREATE INDEX "_posts_v_blocks_usps_order_idx" ON "_posts_v_blocks_usps" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_usps_parent_id_idx" ON "_posts_v_blocks_usps" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_usps_path_idx" ON "_posts_v_blocks_usps" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_logos_logos_order_idx" ON "_posts_v_blocks_logos_logos" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_logos_logos_parent_id_idx" ON "_posts_v_blocks_logos_logos" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_logos_logos_image_idx" ON "_posts_v_blocks_logos_logos" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_logos_order_idx" ON "_posts_v_blocks_logos" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_logos_parent_id_idx" ON "_posts_v_blocks_logos" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_logos_path_idx" ON "_posts_v_blocks_logos" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_faq_items_order_idx" ON "_posts_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_faq_items_parent_id_idx" ON "_posts_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_order_idx" ON "_posts_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_faq_parent_id_idx" ON "_posts_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_faq_path_idx" ON "_posts_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_reviews_order_idx" ON "_posts_v_blocks_reviews" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_reviews_parent_id_idx" ON "_posts_v_blocks_reviews" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_reviews_path_idx" ON "_posts_v_blocks_reviews" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_reviews_logo_idx" ON "_posts_v_blocks_reviews" USING btree ("logo_id");
  CREATE INDEX "_posts_v_blocks_reviews_background_image_idx" ON "_posts_v_blocks_reviews" USING btree ("background_image_id");
  CREATE INDEX "_posts_v_blocks_form_block_order_idx" ON "_posts_v_blocks_form_block" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_form_block_parent_id_idx" ON "_posts_v_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_form_block_path_idx" ON "_posts_v_blocks_form_block" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_form_block_form_idx" ON "_posts_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_posts_v_blocks_cta_banner_order_idx" ON "_posts_v_blocks_cta_banner" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_cta_banner_parent_id_idx" ON "_posts_v_blocks_cta_banner" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_cta_banner_path_idx" ON "_posts_v_blocks_cta_banner" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_fullwidth_cta_order_idx" ON "_posts_v_blocks_fullwidth_cta" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_fullwidth_cta_parent_id_idx" ON "_posts_v_blocks_fullwidth_cta" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_fullwidth_cta_path_idx" ON "_posts_v_blocks_fullwidth_cta" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_fullwidth_cta_image_idx" ON "_posts_v_blocks_fullwidth_cta" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_areas_items_order_idx" ON "_posts_v_blocks_areas_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_areas_items_parent_id_idx" ON "_posts_v_blocks_areas_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_areas_order_idx" ON "_posts_v_blocks_areas" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_areas_parent_id_idx" ON "_posts_v_blocks_areas" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_areas_path_idx" ON "_posts_v_blocks_areas" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_team_profile_order_idx" ON "_posts_v_blocks_team_profile" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_team_profile_parent_id_idx" ON "_posts_v_blocks_team_profile" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_team_profile_path_idx" ON "_posts_v_blocks_team_profile" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_team_profile_image_idx" ON "_posts_v_blocks_team_profile" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_stacked_items_order_idx" ON "_posts_v_blocks_stacked_items" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_stacked_items_parent_id_idx" ON "_posts_v_blocks_stacked_items" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_stacked_items_image_idx" ON "_posts_v_blocks_stacked_items" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_stacked_order_idx" ON "_posts_v_blocks_stacked" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_stacked_parent_id_idx" ON "_posts_v_blocks_stacked" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_stacked_path_idx" ON "_posts_v_blocks_stacked" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_sponsor_order_idx" ON "_posts_v_blocks_sponsor" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_sponsor_parent_id_idx" ON "_posts_v_blocks_sponsor" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_sponsor_path_idx" ON "_posts_v_blocks_sponsor" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_sponsor_background_image_idx" ON "_posts_v_blocks_sponsor" USING btree ("background_image_id");
  CREATE INDEX "_posts_v_blocks_sponsor_crest_idx" ON "_posts_v_blocks_sponsor" USING btree ("crest_id");
  CREATE INDEX "_posts_v_blocks_sponsor_kit_idx" ON "_posts_v_blocks_sponsor" USING btree ("kit_id");
  CREATE INDEX "_posts_v_blocks_sponsor_sponsor_logo_idx" ON "_posts_v_blocks_sponsor" USING btree ("sponsor_logo_id");
  CREATE INDEX "_posts_v_blocks_image_block_order_idx" ON "_posts_v_blocks_image_block" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_image_block_parent_id_idx" ON "_posts_v_blocks_image_block" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_image_block_path_idx" ON "_posts_v_blocks_image_block" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_image_block_image_idx" ON "_posts_v_blocks_image_block" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_gallery_images_order_idx" ON "_posts_v_blocks_gallery_images" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_images_parent_id_idx" ON "_posts_v_blocks_gallery_images" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_images_image_idx" ON "_posts_v_blocks_gallery_images" USING btree ("image_id");
  CREATE INDEX "_posts_v_blocks_gallery_order_idx" ON "_posts_v_blocks_gallery" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_gallery_parent_id_idx" ON "_posts_v_blocks_gallery" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_gallery_path_idx" ON "_posts_v_blocks_gallery" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_map_order_idx" ON "_posts_v_blocks_map" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_map_parent_id_idx" ON "_posts_v_blocks_map" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_map_path_idx" ON "_posts_v_blocks_map" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_latest_posts_order_idx" ON "_posts_v_blocks_latest_posts" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_latest_posts_parent_id_idx" ON "_posts_v_blocks_latest_posts" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_latest_posts_path_idx" ON "_posts_v_blocks_latest_posts" USING btree ("_path");
  CREATE INDEX "_posts_v_blocks_post_grid_order_idx" ON "_posts_v_blocks_post_grid" USING btree ("_order");
  CREATE INDEX "_posts_v_blocks_post_grid_parent_id_idx" ON "_posts_v_blocks_post_grid" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_blocks_post_grid_path_idx" ON "_posts_v_blocks_post_grid" USING btree ("_path");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_featured_image_idx" ON "_posts_v" USING btree ("version_featured_image_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_meta_version_meta_image_idx" ON "_posts_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_pages_id_idx" ON "_posts_v_rels" USING btree ("pages_id");
  CREATE INDEX "_posts_v_rels_posts_id_idx" ON "_posts_v_rels" USING btree ("posts_id");
  CREATE INDEX "_posts_v_rels_media_id_idx" ON "_posts_v_rels" USING btree ("media_id");
  CREATE INDEX "_posts_v_rels_testimonials_id_idx" ON "_posts_v_rels" USING btree ("testimonials_id");
  CREATE INDEX "_posts_v_rels_categories_id_idx" ON "_posts_v_rels" USING btree ("categories_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE INDEX "media_source_url_idx" ON "media" USING btree ("source_url");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "redirects_rels_posts_id_idx" ON "redirects_rels" USING btree ("posts_id");
  CREATE INDEX "forms_blocks_checkbox_order_idx" ON "forms_blocks_checkbox" USING btree ("_order");
  CREATE INDEX "forms_blocks_checkbox_parent_id_idx" ON "forms_blocks_checkbox" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_path_idx" ON "forms_blocks_checkbox" USING btree ("_path");
  CREATE INDEX "forms_blocks_email_order_idx" ON "forms_blocks_email" USING btree ("_order");
  CREATE INDEX "forms_blocks_email_parent_id_idx" ON "forms_blocks_email" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_path_idx" ON "forms_blocks_email" USING btree ("_path");
  CREATE INDEX "forms_blocks_message_order_idx" ON "forms_blocks_message" USING btree ("_order");
  CREATE INDEX "forms_blocks_message_parent_id_idx" ON "forms_blocks_message" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_path_idx" ON "forms_blocks_message" USING btree ("_path");
  CREATE INDEX "forms_blocks_number_order_idx" ON "forms_blocks_number" USING btree ("_order");
  CREATE INDEX "forms_blocks_number_parent_id_idx" ON "forms_blocks_number" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_path_idx" ON "forms_blocks_number" USING btree ("_path");
  CREATE INDEX "forms_blocks_select_options_order_idx" ON "forms_blocks_select_options" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_options_parent_id_idx" ON "forms_blocks_select_options" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_order_idx" ON "forms_blocks_select" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_parent_id_idx" ON "forms_blocks_select" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_path_idx" ON "forms_blocks_select" USING btree ("_path");
  CREATE INDEX "forms_blocks_text_order_idx" ON "forms_blocks_text" USING btree ("_order");
  CREATE INDEX "forms_blocks_text_parent_id_idx" ON "forms_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_path_idx" ON "forms_blocks_text" USING btree ("_path");
  CREATE INDEX "forms_blocks_textarea_order_idx" ON "forms_blocks_textarea" USING btree ("_order");
  CREATE INDEX "forms_blocks_textarea_parent_id_idx" ON "forms_blocks_textarea" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_path_idx" ON "forms_blocks_textarea" USING btree ("_path");
  CREATE INDEX "forms_emails_order_idx" ON "forms_emails" USING btree ("_order");
  CREATE INDEX "forms_emails_parent_id_idx" ON "forms_emails" USING btree ("_parent_id");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE INDEX "form_submissions_submission_data_order_idx" ON "form_submissions_submission_data" USING btree ("_order");
  CREATE INDEX "form_submissions_submission_data_parent_id_idx" ON "form_submissions_submission_data" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "header_top_links_order_idx" ON "header_top_links" USING btree ("_order");
  CREATE INDEX "header_top_links_parent_id_idx" ON "header_top_links" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_children_order_idx" ON "header_nav_items_children" USING btree ("_order");
  CREATE INDEX "header_nav_items_children_parent_id_idx" ON "header_nav_items_children" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE INDEX "header_rating_image_idx" ON "header" USING btree ("rating_image_id");
  CREATE INDEX "header_logo_idx" ON "header" USING btree ("logo_id");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
  CREATE INDEX "header_rels_posts_id_idx" ON "header_rels" USING btree ("posts_id");
  CREATE INDEX "footer_menu_order_idx" ON "footer_menu" USING btree ("_order");
  CREATE INDEX "footer_menu_parent_id_idx" ON "footer_menu" USING btree ("_parent_id");
  CREATE INDEX "footer_socials_order_idx" ON "footer_socials" USING btree ("_order");
  CREATE INDEX "footer_socials_parent_id_idx" ON "footer_socials" USING btree ("_parent_id");
  CREATE INDEX "footer_badges_order_idx" ON "footer_badges" USING btree ("_order");
  CREATE INDEX "footer_badges_parent_id_idx" ON "footer_badges" USING btree ("_parent_id");
  CREATE INDEX "footer_badges_image_idx" ON "footer_badges" USING btree ("image_id");
  CREATE INDEX "footer_group_links_order_idx" ON "footer_group_links" USING btree ("_order");
  CREATE INDEX "footer_group_links_parent_id_idx" ON "footer_group_links" USING btree ("_parent_id");
  CREATE INDEX "footer_link_groups_order_idx" ON "footer_link_groups" USING btree ("_order");
  CREATE INDEX "footer_link_groups_parent_id_idx" ON "footer_link_groups" USING btree ("_parent_id");
  CREATE INDEX "footer_logo_idx" ON "footer" USING btree ("logo_id");
  CREATE INDEX "settings_default_meta_image_idx" ON "settings" USING btree ("default_meta_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_home_hero_links" CASCADE;
  DROP TABLE "pages_blocks_home_hero" CASCADE;
  DROP TABLE "pages_blocks_page_hero_links" CASCADE;
  DROP TABLE "pages_blocks_page_hero" CASCADE;
  DROP TABLE "pages_blocks_text_image_features" CASCADE;
  DROP TABLE "pages_blocks_text_image_links" CASCADE;
  DROP TABLE "pages_blocks_text_image" CASCADE;
  DROP TABLE "pages_blocks_text_block_links" CASCADE;
  DROP TABLE "pages_blocks_text_block" CASCADE;
  DROP TABLE "pages_blocks_heading_text_links" CASCADE;
  DROP TABLE "pages_blocks_heading_text" CASCADE;
  DROP TABLE "pages_blocks_columns_items" CASCADE;
  DROP TABLE "pages_blocks_columns" CASCADE;
  DROP TABLE "pages_blocks_usps_items" CASCADE;
  DROP TABLE "pages_blocks_usps" CASCADE;
  DROP TABLE "pages_blocks_logos_logos" CASCADE;
  DROP TABLE "pages_blocks_logos" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_reviews" CASCADE;
  DROP TABLE "pages_blocks_form_block" CASCADE;
  DROP TABLE "pages_blocks_cta_banner" CASCADE;
  DROP TABLE "pages_blocks_fullwidth_cta" CASCADE;
  DROP TABLE "pages_blocks_areas_items" CASCADE;
  DROP TABLE "pages_blocks_areas" CASCADE;
  DROP TABLE "pages_blocks_team_profile" CASCADE;
  DROP TABLE "pages_blocks_stacked_items" CASCADE;
  DROP TABLE "pages_blocks_stacked" CASCADE;
  DROP TABLE "pages_blocks_sponsor" CASCADE;
  DROP TABLE "pages_blocks_image_block" CASCADE;
  DROP TABLE "pages_blocks_gallery_images" CASCADE;
  DROP TABLE "pages_blocks_gallery" CASCADE;
  DROP TABLE "pages_blocks_map" CASCADE;
  DROP TABLE "pages_blocks_latest_posts" CASCADE;
  DROP TABLE "pages_blocks_post_grid" CASCADE;
  DROP TABLE "pages_breadcrumbs" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_home_hero_links" CASCADE;
  DROP TABLE "_pages_v_blocks_home_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_page_hero_links" CASCADE;
  DROP TABLE "_pages_v_blocks_page_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_text_image_features" CASCADE;
  DROP TABLE "_pages_v_blocks_text_image_links" CASCADE;
  DROP TABLE "_pages_v_blocks_text_image" CASCADE;
  DROP TABLE "_pages_v_blocks_text_block_links" CASCADE;
  DROP TABLE "_pages_v_blocks_text_block" CASCADE;
  DROP TABLE "_pages_v_blocks_heading_text_links" CASCADE;
  DROP TABLE "_pages_v_blocks_heading_text" CASCADE;
  DROP TABLE "_pages_v_blocks_columns_items" CASCADE;
  DROP TABLE "_pages_v_blocks_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_usps_items" CASCADE;
  DROP TABLE "_pages_v_blocks_usps" CASCADE;
  DROP TABLE "_pages_v_blocks_logos_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_reviews" CASCADE;
  DROP TABLE "_pages_v_blocks_form_block" CASCADE;
  DROP TABLE "_pages_v_blocks_cta_banner" CASCADE;
  DROP TABLE "_pages_v_blocks_fullwidth_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_areas_items" CASCADE;
  DROP TABLE "_pages_v_blocks_areas" CASCADE;
  DROP TABLE "_pages_v_blocks_team_profile" CASCADE;
  DROP TABLE "_pages_v_blocks_stacked_items" CASCADE;
  DROP TABLE "_pages_v_blocks_stacked" CASCADE;
  DROP TABLE "_pages_v_blocks_sponsor" CASCADE;
  DROP TABLE "_pages_v_blocks_image_block" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_pages_v_blocks_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_map" CASCADE;
  DROP TABLE "_pages_v_blocks_latest_posts" CASCADE;
  DROP TABLE "_pages_v_blocks_post_grid" CASCADE;
  DROP TABLE "_pages_v_version_breadcrumbs" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "posts_blocks_home_hero_links" CASCADE;
  DROP TABLE "posts_blocks_home_hero" CASCADE;
  DROP TABLE "posts_blocks_page_hero_links" CASCADE;
  DROP TABLE "posts_blocks_page_hero" CASCADE;
  DROP TABLE "posts_blocks_text_image_features" CASCADE;
  DROP TABLE "posts_blocks_text_image_links" CASCADE;
  DROP TABLE "posts_blocks_text_image" CASCADE;
  DROP TABLE "posts_blocks_text_block_links" CASCADE;
  DROP TABLE "posts_blocks_text_block" CASCADE;
  DROP TABLE "posts_blocks_heading_text_links" CASCADE;
  DROP TABLE "posts_blocks_heading_text" CASCADE;
  DROP TABLE "posts_blocks_columns_items" CASCADE;
  DROP TABLE "posts_blocks_columns" CASCADE;
  DROP TABLE "posts_blocks_usps_items" CASCADE;
  DROP TABLE "posts_blocks_usps" CASCADE;
  DROP TABLE "posts_blocks_logos_logos" CASCADE;
  DROP TABLE "posts_blocks_logos" CASCADE;
  DROP TABLE "posts_blocks_faq_items" CASCADE;
  DROP TABLE "posts_blocks_faq" CASCADE;
  DROP TABLE "posts_blocks_reviews" CASCADE;
  DROP TABLE "posts_blocks_form_block" CASCADE;
  DROP TABLE "posts_blocks_cta_banner" CASCADE;
  DROP TABLE "posts_blocks_fullwidth_cta" CASCADE;
  DROP TABLE "posts_blocks_areas_items" CASCADE;
  DROP TABLE "posts_blocks_areas" CASCADE;
  DROP TABLE "posts_blocks_team_profile" CASCADE;
  DROP TABLE "posts_blocks_stacked_items" CASCADE;
  DROP TABLE "posts_blocks_stacked" CASCADE;
  DROP TABLE "posts_blocks_sponsor" CASCADE;
  DROP TABLE "posts_blocks_image_block" CASCADE;
  DROP TABLE "posts_blocks_gallery_images" CASCADE;
  DROP TABLE "posts_blocks_gallery" CASCADE;
  DROP TABLE "posts_blocks_map" CASCADE;
  DROP TABLE "posts_blocks_latest_posts" CASCADE;
  DROP TABLE "posts_blocks_post_grid" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v_blocks_home_hero_links" CASCADE;
  DROP TABLE "_posts_v_blocks_home_hero" CASCADE;
  DROP TABLE "_posts_v_blocks_page_hero_links" CASCADE;
  DROP TABLE "_posts_v_blocks_page_hero" CASCADE;
  DROP TABLE "_posts_v_blocks_text_image_features" CASCADE;
  DROP TABLE "_posts_v_blocks_text_image_links" CASCADE;
  DROP TABLE "_posts_v_blocks_text_image" CASCADE;
  DROP TABLE "_posts_v_blocks_text_block_links" CASCADE;
  DROP TABLE "_posts_v_blocks_text_block" CASCADE;
  DROP TABLE "_posts_v_blocks_heading_text_links" CASCADE;
  DROP TABLE "_posts_v_blocks_heading_text" CASCADE;
  DROP TABLE "_posts_v_blocks_columns_items" CASCADE;
  DROP TABLE "_posts_v_blocks_columns" CASCADE;
  DROP TABLE "_posts_v_blocks_usps_items" CASCADE;
  DROP TABLE "_posts_v_blocks_usps" CASCADE;
  DROP TABLE "_posts_v_blocks_logos_logos" CASCADE;
  DROP TABLE "_posts_v_blocks_logos" CASCADE;
  DROP TABLE "_posts_v_blocks_faq_items" CASCADE;
  DROP TABLE "_posts_v_blocks_faq" CASCADE;
  DROP TABLE "_posts_v_blocks_reviews" CASCADE;
  DROP TABLE "_posts_v_blocks_form_block" CASCADE;
  DROP TABLE "_posts_v_blocks_cta_banner" CASCADE;
  DROP TABLE "_posts_v_blocks_fullwidth_cta" CASCADE;
  DROP TABLE "_posts_v_blocks_areas_items" CASCADE;
  DROP TABLE "_posts_v_blocks_areas" CASCADE;
  DROP TABLE "_posts_v_blocks_team_profile" CASCADE;
  DROP TABLE "_posts_v_blocks_stacked_items" CASCADE;
  DROP TABLE "_posts_v_blocks_stacked" CASCADE;
  DROP TABLE "_posts_v_blocks_sponsor" CASCADE;
  DROP TABLE "_posts_v_blocks_image_block" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery_images" CASCADE;
  DROP TABLE "_posts_v_blocks_gallery" CASCADE;
  DROP TABLE "_posts_v_blocks_map" CASCADE;
  DROP TABLE "_posts_v_blocks_latest_posts" CASCADE;
  DROP TABLE "_posts_v_blocks_post_grid" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "forms_blocks_checkbox" CASCADE;
  DROP TABLE "forms_blocks_email" CASCADE;
  DROP TABLE "forms_blocks_message" CASCADE;
  DROP TABLE "forms_blocks_number" CASCADE;
  DROP TABLE "forms_blocks_select_options" CASCADE;
  DROP TABLE "forms_blocks_select" CASCADE;
  DROP TABLE "forms_blocks_text" CASCADE;
  DROP TABLE "forms_blocks_textarea" CASCADE;
  DROP TABLE "forms_emails" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "form_submissions_submission_data" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "header_top_links" CASCADE;
  DROP TABLE "header_nav_items_children" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "footer_menu" CASCADE;
  DROP TABLE "footer_socials" CASCADE;
  DROP TABLE "footer_badges" CASCADE;
  DROP TABLE "footer_group_links" CASCADE;
  DROP TABLE "footer_link_groups" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "settings" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_home_hero_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_home_hero_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_home_hero_mobile_call_type";
  DROP TYPE "public"."enum_pages_blocks_page_hero_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_page_hero_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_text_image_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_text_image_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_text_image_image_position";
  DROP TYPE "public"."enum_pages_blocks_text_image_style";
  DROP TYPE "public"."enum_pages_blocks_text_image_background";
  DROP TYPE "public"."enum_pages_blocks_text_block_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_text_block_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_heading_text_links_link_type";
  DROP TYPE "public"."enum_pages_blocks_heading_text_links_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_columns_items_colour";
  DROP TYPE "public"."enum_pages_blocks_columns_items_link_type";
  DROP TYPE "public"."enum_pages_blocks_columns_style";
  DROP TYPE "public"."enum_pages_blocks_columns_cta_link_type";
  DROP TYPE "public"."enum_pages_blocks_columns_footer_link_type";
  DROP TYPE "public"."enum_pages_blocks_logos_heading_size";
  DROP TYPE "public"."enum_pages_blocks_form_block_style";
  DROP TYPE "public"."enum_pages_blocks_form_block_phone_link_type";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_link_type";
  DROP TYPE "public"."enum_pages_blocks_cta_banner_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_fullwidth_cta_variant";
  DROP TYPE "public"."enum_pages_blocks_fullwidth_cta_link_type";
  DROP TYPE "public"."enum_pages_blocks_fullwidth_cta_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_team_profile_link_type";
  DROP TYPE "public"."enum_pages_blocks_team_profile_link_appearance";
  DROP TYPE "public"."enum_pages_blocks_team_profile_image_position";
  DROP TYPE "public"."enum_pages_blocks_team_profile_background";
  DROP TYPE "public"."enum_pages_blocks_stacked_items_image_position";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_home_hero_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_home_hero_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_home_hero_mobile_call_type";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_page_hero_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_image_position";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_style";
  DROP TYPE "public"."enum__pages_v_blocks_text_image_background";
  DROP TYPE "public"."enum__pages_v_blocks_text_block_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_text_block_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_heading_text_links_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_heading_text_links_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_columns_items_colour";
  DROP TYPE "public"."enum__pages_v_blocks_columns_items_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_columns_style";
  DROP TYPE "public"."enum__pages_v_blocks_columns_cta_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_columns_footer_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_logos_heading_size";
  DROP TYPE "public"."enum__pages_v_blocks_form_block_style";
  DROP TYPE "public"."enum__pages_v_blocks_form_block_phone_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_banner_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_fullwidth_cta_variant";
  DROP TYPE "public"."enum__pages_v_blocks_fullwidth_cta_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_fullwidth_cta_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_team_profile_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_team_profile_link_appearance";
  DROP TYPE "public"."enum__pages_v_blocks_team_profile_image_position";
  DROP TYPE "public"."enum__pages_v_blocks_team_profile_background";
  DROP TYPE "public"."enum__pages_v_blocks_stacked_items_image_position";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_posts_blocks_home_hero_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_home_hero_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_home_hero_mobile_call_type";
  DROP TYPE "public"."enum_posts_blocks_page_hero_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_page_hero_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_text_image_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_text_image_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_text_image_image_position";
  DROP TYPE "public"."enum_posts_blocks_text_image_style";
  DROP TYPE "public"."enum_posts_blocks_text_image_background";
  DROP TYPE "public"."enum_posts_blocks_text_block_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_text_block_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_heading_text_links_link_type";
  DROP TYPE "public"."enum_posts_blocks_heading_text_links_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_columns_items_colour";
  DROP TYPE "public"."enum_posts_blocks_columns_items_link_type";
  DROP TYPE "public"."enum_posts_blocks_columns_style";
  DROP TYPE "public"."enum_posts_blocks_columns_cta_link_type";
  DROP TYPE "public"."enum_posts_blocks_columns_footer_link_type";
  DROP TYPE "public"."enum_posts_blocks_logos_heading_size";
  DROP TYPE "public"."enum_posts_blocks_form_block_style";
  DROP TYPE "public"."enum_posts_blocks_form_block_phone_link_type";
  DROP TYPE "public"."enum_posts_blocks_cta_banner_link_type";
  DROP TYPE "public"."enum_posts_blocks_cta_banner_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_fullwidth_cta_variant";
  DROP TYPE "public"."enum_posts_blocks_fullwidth_cta_link_type";
  DROP TYPE "public"."enum_posts_blocks_fullwidth_cta_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_team_profile_link_type";
  DROP TYPE "public"."enum_posts_blocks_team_profile_link_appearance";
  DROP TYPE "public"."enum_posts_blocks_team_profile_image_position";
  DROP TYPE "public"."enum_posts_blocks_team_profile_background";
  DROP TYPE "public"."enum_posts_blocks_stacked_items_image_position";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_blocks_home_hero_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_home_hero_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_home_hero_mobile_call_type";
  DROP TYPE "public"."enum__posts_v_blocks_page_hero_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_page_hero_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_text_image_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_text_image_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_text_image_image_position";
  DROP TYPE "public"."enum__posts_v_blocks_text_image_style";
  DROP TYPE "public"."enum__posts_v_blocks_text_image_background";
  DROP TYPE "public"."enum__posts_v_blocks_text_block_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_text_block_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_heading_text_links_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_heading_text_links_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_columns_items_colour";
  DROP TYPE "public"."enum__posts_v_blocks_columns_items_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_columns_style";
  DROP TYPE "public"."enum__posts_v_blocks_columns_cta_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_columns_footer_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_logos_heading_size";
  DROP TYPE "public"."enum__posts_v_blocks_form_block_style";
  DROP TYPE "public"."enum__posts_v_blocks_form_block_phone_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_cta_banner_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_cta_banner_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_fullwidth_cta_variant";
  DROP TYPE "public"."enum__posts_v_blocks_fullwidth_cta_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_fullwidth_cta_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_team_profile_link_type";
  DROP TYPE "public"."enum__posts_v_blocks_team_profile_link_appearance";
  DROP TYPE "public"."enum__posts_v_blocks_team_profile_image_position";
  DROP TYPE "public"."enum__posts_v_blocks_team_profile_background";
  DROP TYPE "public"."enum__posts_v_blocks_stacked_items_image_position";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_forms_confirmation_type";
  DROP TYPE "public"."enum_header_top_links_icon";
  DROP TYPE "public"."enum_header_cta_button_type";
  DROP TYPE "public"."enum_footer_socials_platform";`)
}
