import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Payload 3.97 shortens foreign-key names that exceed Postgres' 63-char limit, and earlier
// upgrades added `_parent_id` indexes on locale tables that were never migrated.
//
// Edited by hand: the generated SQL recreated the observation -> container FK with
// `ON DELETE set null`. 20260419_000000_fix_observation_fk_cascade switched it to `cascade`
// (`container` is NOT NULL), so both directions below keep `cascade`.

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "city_districts" DROP CONSTRAINT "city_districts_waste_collection_zone_id_waste_collection_zones_id_fk";
  
  ALTER TABLE "waste_container_observations" DROP CONSTRAINT "waste_container_observations_container_id_waste_containers_id_fk";
  
  ALTER TABLE "city_districts" ADD CONSTRAINT "city_districts_waste_collection_zone_id_waste_colle_12e1f563_fk" FOREIGN KEY ("waste_collection_zone_id") REFERENCES "public"."waste_collection_zones"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "waste_container_observations" ADD CONSTRAINT "waste_container_observations_container_id_waste_con_792cb9e5_fk" FOREIGN KEY ("container_id") REFERENCES "public"."waste_containers"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "news_locales_parent_id_idx" ON "news_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "posts_locales_parent_id_idx" ON "posts_locales" USING btree ("_parent_id");
  CREATE INDEX "_posts_v_locales_parent_id_idx" ON "_posts_v_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_locales_parent_id_idx" ON "forms_blocks_checkbox_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_country_locales_parent_id_idx" ON "forms_blocks_country_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_locales_parent_id_idx" ON "forms_blocks_email_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_locales_parent_id_idx" ON "forms_blocks_message_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_locales_parent_id_idx" ON "forms_blocks_number_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_options_locales_parent_id_idx" ON "forms_blocks_select_options_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_locales_parent_id_idx" ON "forms_blocks_select_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_state_locales_parent_id_idx" ON "forms_blocks_state_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_locales_parent_id_idx" ON "forms_blocks_text_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_locales_parent_id_idx" ON "forms_blocks_textarea_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_emails_locales_parent_id_idx" ON "forms_emails_locales" USING btree ("_parent_id");
  CREATE INDEX "forms_locales_parent_id_idx" ON "forms_locales" USING btree ("_parent_id");
  CREATE INDEX "search_locales_parent_id_idx" ON "search_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "city_districts" DROP CONSTRAINT "city_districts_waste_collection_zone_id_waste_colle_12e1f563_fk";
  
  ALTER TABLE "waste_container_observations" DROP CONSTRAINT "waste_container_observations_container_id_waste_con_792cb9e5_fk";
  
  DROP INDEX "news_locales_parent_id_idx";
  DROP INDEX "pages_locales_parent_id_idx";
  DROP INDEX "_pages_v_locales_parent_id_idx";
  DROP INDEX "posts_locales_parent_id_idx";
  DROP INDEX "_posts_v_locales_parent_id_idx";
  DROP INDEX "forms_blocks_checkbox_locales_parent_id_idx";
  DROP INDEX "forms_blocks_country_locales_parent_id_idx";
  DROP INDEX "forms_blocks_email_locales_parent_id_idx";
  DROP INDEX "forms_blocks_message_locales_parent_id_idx";
  DROP INDEX "forms_blocks_number_locales_parent_id_idx";
  DROP INDEX "forms_blocks_select_options_locales_parent_id_idx";
  DROP INDEX "forms_blocks_select_locales_parent_id_idx";
  DROP INDEX "forms_blocks_state_locales_parent_id_idx";
  DROP INDEX "forms_blocks_text_locales_parent_id_idx";
  DROP INDEX "forms_blocks_textarea_locales_parent_id_idx";
  DROP INDEX "forms_emails_locales_parent_id_idx";
  DROP INDEX "forms_locales_parent_id_idx";
  DROP INDEX "search_locales_parent_id_idx";
  ALTER TABLE "city_districts" ADD CONSTRAINT "city_districts_waste_collection_zone_id_waste_collection_zones_id_fk" FOREIGN KEY ("waste_collection_zone_id") REFERENCES "public"."waste_collection_zones"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "waste_container_observations" ADD CONSTRAINT "waste_container_observations_container_id_waste_containers_id_fk" FOREIGN KEY ("container_id") REFERENCES "public"."waste_containers"("id") ON DELETE cascade ON UPDATE no action;`)
}
