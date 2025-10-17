CREATE TABLE "tax_groups" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"tax_ids" jsonb DEFAULT '[]'::jsonb,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tax_rates" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"rate" numeric NOT NULL,
	"for_tax_group_only" boolean DEFAULT false NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "idx_tax_groups_name" ON "tax_groups" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_tax_rates_name" ON "tax_rates" USING btree ("name");