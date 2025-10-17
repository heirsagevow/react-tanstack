CREATE TABLE "modifier_products" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" integer NOT NULL,
	"modifier_set_id" integer NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "modifier_sets" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"modifiers" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "modifier_products" ADD CONSTRAINT "modifier_products_modifier_set_id_modifier_sets_id_fk" FOREIGN KEY ("modifier_set_id") REFERENCES "public"."modifier_sets"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_modifier_products_product_id" ON "modifier_products" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "idx_modifier_products_modifier_set_id" ON "modifier_products" USING btree ("modifier_set_id");--> statement-breakpoint
CREATE INDEX "idx_modifier_products_product_modifier" ON "modifier_products" USING btree ("product_id","modifier_set_id");--> statement-breakpoint
CREATE INDEX "idx_modifier_sets_name" ON "modifier_sets" USING btree ("name");