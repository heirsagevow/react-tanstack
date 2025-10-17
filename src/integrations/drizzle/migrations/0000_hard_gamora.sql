CREATE TABLE "contact_persons" (
	"id" serial PRIMARY KEY NOT NULL,
	"contact_id" integer NOT NULL,
	"prefix" text,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"phone_number" text NOT NULL,
	"department" text,
	"designation" text,
	"sales_commission_percentage" numeric,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contacts" (
	"id" serial PRIMARY KEY NOT NULL,
	"relation" text NOT NULL,
	"category" text NOT NULL,
	"name" text NOT NULL,
	"code_name" text,
	"email" text NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"phone_number" text,
	"tax_number" text,
	"opening_balance" numeric,
	"pay_term" text,
	"credit_limit" numeric,
	"address" text,
	"shipping_address" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "customer_groups" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"price_calculation_type" text NOT NULL,
	"selling_price_group_id" integer,
	"percentage" numeric,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "customer_groups_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "allowance_deduction_users" (
	"id" serial PRIMARY KEY NOT NULL,
	"allowance_deduction_id" integer NOT NULL,
	"user_id" integer NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "allowance_deductions" (
	"id" serial PRIMARY KEY NOT NULL,
	"description" text NOT NULL,
	"type" text NOT NULL,
	"ammountType" text NOT NULL,
	"ammount" numeric NOT NULL,
	"applicable_date" text NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "departments" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"code" text,
	"description" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "designations" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "holidays" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"start_date" text NOT NULL,
	"end_date" text NOT NULL,
	"business_location_id" integer,
	"note" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "leave_activities" (
	"id" serial PRIMARY KEY NOT NULL,
	"leave_id" integer NOT NULL,
	"action" text NOT NULL,
	"note" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "leave_types" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"max_leave_count" integer,
	"leave_count_interval" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "leave_users" (
	"id" serial PRIMARY KEY NOT NULL,
	"leave_id" integer NOT NULL,
	"user_id" integer NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "leaves" (
	"id" serial PRIMARY KEY NOT NULL,
	"reference_number" text NOT NULL,
	"leave_type_id" integer NOT NULL,
	"start_date" text NOT NULL,
	"end_date" text NOT NULL,
	"reason" text,
	"status" text NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payroll_allowances" (
	"id" serial PRIMARY KEY NOT NULL,
	"payroll_id" integer NOT NULL,
	"allowance_id" integer NOT NULL,
	"amount_type" text NOT NULL,
	"percentage" numeric NOT NULL,
	"ammount" numeric NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payroll_deductions" (
	"id" serial PRIMARY KEY NOT NULL,
	"payroll_id" integer NOT NULL,
	"deduction_id" integer NOT NULL,
	"amount_type" text NOT NULL,
	"percentage" numeric NOT NULL,
	"ammount" numeric NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payroll_payments" (
	"id" serial PRIMARY KEY NOT NULL,
	"payroll_id" integer NOT NULL,
	"reference_number" text NOT NULL,
	"ammount" numeric NOT NULL,
	"paid_on" timestamp DEFAULT now() NOT NULL,
	"payment_method" text NOT NULL,
	"payment_account_id" integer,
	"document_url" text,
	"card_number" text,
	"card_holder_name" text,
	"card_transaction_number" text,
	"card_type" text,
	"month" text,
	"year" text,
	"security_code" text,
	"cheque_number" text,
	"bank_account_number" text,
	"transaction_number" text,
	"note" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payrolls" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"reference_number" text NOT NULL,
	"period" text NOT NULL,
	"total_work_duration" numeric NOT NULL,
	"duration_unit" text NOT NULL,
	"ammount_per_unit_duration" numeric NOT NULL,
	"total" numeric NOT NULL,
	"gross_ammount" numeric NOT NULL,
	"payment_status" text NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payment_account_types" (
	"id" serial PRIMARY KEY NOT NULL,
	"parent_account_type_id" integer,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "payment_accounts" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"account_type_id" integer,
	"account_number" text NOT NULL,
	"opening_balance" numeric NOT NULL,
	"details" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"note" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_brands" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_business_locations" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" integer NOT NULL,
	"business_location_id" integer NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_categories" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"code" text,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_related_units" (
	"id" serial PRIMARY KEY NOT NULL,
	"productId" integer NOT NULL,
	"unitId" integer NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_selling_prices" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" integer NOT NULL,
	"selling_price_group_id" integer NOT NULL,
	"price" numeric(10, 2) NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_sku_sequences" (
	"prefix" text PRIMARY KEY NOT NULL,
	"last_number" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_sub_categories" (
	"id" serial PRIMARY KEY NOT NULL,
	"category_id" integer NOT NULL,
	"name" text NOT NULL,
	"code" text,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_type_combos" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" integer NOT NULL,
	"selected_product_id" integer NOT NULL,
	"quantity" numeric,
	"unit_id" integer NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_type_variable_values" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_type_variable_id" integer NOT NULL,
	"product_variant_value_id" integer NOT NULL,
	"sub_sku" text,
	"dpp_exc_tax" numeric,
	"dpp_inc_tax" numeric,
	"margin_percentage" numeric,
	"dsp_exc_tax" numeric,
	"image_url" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_type_variables" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_id" integer NOT NULL,
	"product_variant_id" integer NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_unit_relations" (
	"id" serial PRIMARY KEY NOT NULL,
	"unit_id" integer NOT NULL,
	"unit_quantity" numeric NOT NULL,
	"related_unit_id" integer NOT NULL,
	"related_unit_quantity" numeric NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_units" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"short_name" text,
	"is_allow_decimal" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_variant_values" (
	"id" serial PRIMARY KEY NOT NULL,
	"product_variant_id" integer,
	"value" text NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_variants" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "product_warranties" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"duration" text NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"sku" text,
	"barcode_type" text,
	"description" text,
	"brand_id" integer,
	"category_id" integer,
	"sub_category_id" integer,
	"unit_id" integer NOT NULL,
	"weight_per_unit" numeric,
	"warranty_id" integer,
	"product_image_url" text,
	"product_brochure_image_url" text,
	"is_not_for_sale" boolean DEFAULT false NOT NULL,
	"is_manage_stock" boolean DEFAULT false NOT NULL,
	"allert_quantity" integer,
	"applicable_tax_id" integer,
	"selling_price_tax_type" text NOT NULL,
	"product_type" text NOT NULL,
	"dpp_exc_tax" numeric,
	"dpp_inc_tax" numeric,
	"margin_percentage" numeric,
	"default_selling_price" numeric,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "selling_price_groups" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "barcode_settings" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"settings" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"is_default" boolean DEFAULT false NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "business_location" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"email" text,
	"phone_number" text,
	"website" text,
	"country" text NOT NULL,
	"state" text NOT NULL,
	"city" text NOT NULL,
	"zipCode" text NOT NULL,
	"landmark" text,
	"business_location_id" integer,
	"pos_invoice_layout_id" integer,
	"sale_invoice_layout_id" integer,
	"default_selling_price_group_id" integer,
	"pos_screen_featured_products" text,
	"payment_options" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoice_layouts" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"design" text NOT NULL,
	"general_settings" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"fields_customer_details" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"fields_to_be_shown_in_location_address" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"fields_for_communication_details" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"fields_for_tax_details" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"product_settings" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"types_of_service_module_settings" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"restaurant_module_settings" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"credit_note_or_sell_return_details" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"is_default" boolean DEFAULT false NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invoice_schemes" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"format" text NOT NULL,
	"prefix" text,
	"start_from" integer NOT NULL,
	"number_of_digits" integer NOT NULL,
	"is_default" boolean DEFAULT false NOT NULL
);
--> statement-breakpoint
CREATE TABLE "printer_settings" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"connection_type" text NOT NULL,
	"capability_profile" text NOT NULL,
	"characters_per_line" integer NOT NULL,
	"ip_address" text NOT NULL,
	"port" integer NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "settings" (
	"id" serial PRIMARY KEY NOT NULL,
	"group" text NOT NULL,
	"settings" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "settings_group_unique" UNIQUE("group")
);
--> statement-breakpoint
CREATE TABLE "tables" (
	"id" serial PRIMARY KEY NOT NULL,
	"business_location_id" integer NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "type_of_services" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"location_price_groups" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "permissions" (
	"id" serial PRIMARY KEY NOT NULL,
	"resource" text NOT NULL,
	"action" text NOT NULL,
	"label" text NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "role_permissions" (
	"id" serial PRIMARY KEY NOT NULL,
	"role_id" integer NOT NULL,
	"permission_id" integer NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "roles" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"description" text,
	"is_service_staff" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "roles_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "sales_commission_agents" (
	"id" serial PRIMARY KEY NOT NULL,
	"prefix" text,
	"first_name" text NOT NULL,
	"last_name" text,
	"email" text NOT NULL,
	"phone_number" text,
	"address" text,
	"sales_commission_percentage" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_business_locations" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"business_location_id" integer NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_hrms" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"department_id" integer,
	"designation_id" integer,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_payrolls" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"bank_name" text,
	"bank_account" text,
	"bank_account_holder" text,
	"bank_branch_name" text,
	"tax_id" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_preferences" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"preferences" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_roles" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"role_id" integer NOT NULL,
	"assigned_at" timestamp DEFAULT now() NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_sales" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"sales_commission_percentage" text,
	"max_sales_discount_percentage" text,
	"is_allow_selected_contact" boolean DEFAULT false NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user_social_medias" (
	"id" serial PRIMARY KEY NOT NULL,
	"user_id" integer NOT NULL,
	"social_media" text NOT NULL,
	"link" text,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"prefix" text,
	"first_name" text NOT NULL,
	"last_name" text,
	"email" text NOT NULL,
	"email_verified" boolean DEFAULT false NOT NULL,
	"phone_number" text,
	"profile_image_url" text,
	"id_proof_name" text,
	"id_proof_number" text,
	"gender" text,
	"religion" text,
	"blood_type" text,
	"birth_place" text,
	"birth_date" text,
	"marital_status" text,
	"citizenship" text,
	"alternate_phone_number" text,
	"residential_address" text,
	"original_address" text,
	"password_hash" text NOT NULL,
	"is_allow_all_business_location" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_by" text DEFAULT 'system' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_by" text,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "users_username_unique" UNIQUE("username")
);
--> statement-breakpoint
ALTER TABLE "contact_persons" ADD CONSTRAINT "contact_persons_contact_id_contacts_id_fk" FOREIGN KEY ("contact_id") REFERENCES "public"."contacts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "customer_groups" ADD CONSTRAINT "customer_groups_selling_price_group_id_selling_price_groups_id_fk" FOREIGN KEY ("selling_price_group_id") REFERENCES "public"."selling_price_groups"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allowance_deduction_users" ADD CONSTRAINT "allowance_deduction_users_allowance_deduction_id_allowance_deductions_id_fk" FOREIGN KEY ("allowance_deduction_id") REFERENCES "public"."allowance_deductions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allowance_deduction_users" ADD CONSTRAINT "allowance_deduction_users_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "holidays" ADD CONSTRAINT "holidays_business_location_id_business_location_id_fk" FOREIGN KEY ("business_location_id") REFERENCES "public"."business_location"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leave_activities" ADD CONSTRAINT "leave_activities_leave_id_leaves_id_fk" FOREIGN KEY ("leave_id") REFERENCES "public"."leaves"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leave_users" ADD CONSTRAINT "leave_users_leave_id_leaves_id_fk" FOREIGN KEY ("leave_id") REFERENCES "public"."leaves"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leave_users" ADD CONSTRAINT "leave_users_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "leaves" ADD CONSTRAINT "leaves_leave_type_id_leave_types_id_fk" FOREIGN KEY ("leave_type_id") REFERENCES "public"."leave_types"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payroll_allowances" ADD CONSTRAINT "payroll_allowances_payroll_id_payrolls_id_fk" FOREIGN KEY ("payroll_id") REFERENCES "public"."payrolls"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payroll_allowances" ADD CONSTRAINT "payroll_allowances_allowance_id_allowance_deductions_id_fk" FOREIGN KEY ("allowance_id") REFERENCES "public"."allowance_deductions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payroll_deductions" ADD CONSTRAINT "payroll_deductions_payroll_id_payrolls_id_fk" FOREIGN KEY ("payroll_id") REFERENCES "public"."payrolls"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payroll_deductions" ADD CONSTRAINT "payroll_deductions_deduction_id_allowance_deductions_id_fk" FOREIGN KEY ("deduction_id") REFERENCES "public"."allowance_deductions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payroll_payments" ADD CONSTRAINT "payroll_payments_payroll_id_payrolls_id_fk" FOREIGN KEY ("payroll_id") REFERENCES "public"."payrolls"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payroll_payments" ADD CONSTRAINT "payroll_payments_payment_account_id_payment_accounts_id_fk" FOREIGN KEY ("payment_account_id") REFERENCES "public"."payment_accounts"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payrolls" ADD CONSTRAINT "payrolls_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_account_types" ADD CONSTRAINT "fk_payment_account_types_parent_payment_account_type_id" FOREIGN KEY ("parent_account_type_id") REFERENCES "public"."payment_account_types"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payment_accounts" ADD CONSTRAINT "payment_accounts_account_type_id_payment_account_types_id_fk" FOREIGN KEY ("account_type_id") REFERENCES "public"."payment_account_types"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_business_locations" ADD CONSTRAINT "product_business_locations_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_business_locations" ADD CONSTRAINT "product_business_locations_business_location_id_business_location_id_fk" FOREIGN KEY ("business_location_id") REFERENCES "public"."business_location"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_related_units" ADD CONSTRAINT "product_related_units_productId_products_id_fk" FOREIGN KEY ("productId") REFERENCES "public"."products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_related_units" ADD CONSTRAINT "product_related_units_unitId_product_units_id_fk" FOREIGN KEY ("unitId") REFERENCES "public"."product_units"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_selling_prices" ADD CONSTRAINT "product_selling_prices_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_selling_prices" ADD CONSTRAINT "product_selling_prices_selling_price_group_id_selling_price_groups_id_fk" FOREIGN KEY ("selling_price_group_id") REFERENCES "public"."selling_price_groups"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_sub_categories" ADD CONSTRAINT "product_sub_categories_category_id_product_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."product_categories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_type_combos" ADD CONSTRAINT "product_type_combos_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_type_combos" ADD CONSTRAINT "product_type_combos_selected_product_id_products_id_fk" FOREIGN KEY ("selected_product_id") REFERENCES "public"."products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_type_combos" ADD CONSTRAINT "product_type_combos_unit_id_product_units_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."product_units"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_type_variable_values" ADD CONSTRAINT "product_type_variable_values_product_type_variable_id_product_type_variables_id_fk" FOREIGN KEY ("product_type_variable_id") REFERENCES "public"."product_type_variables"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_type_variable_values" ADD CONSTRAINT "product_type_variable_values_product_variant_value_id_product_variant_values_id_fk" FOREIGN KEY ("product_variant_value_id") REFERENCES "public"."product_variant_values"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_type_variables" ADD CONSTRAINT "product_type_variables_product_id_products_id_fk" FOREIGN KEY ("product_id") REFERENCES "public"."products"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_type_variables" ADD CONSTRAINT "product_type_variables_product_variant_id_product_variants_id_fk" FOREIGN KEY ("product_variant_id") REFERENCES "public"."product_variants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_unit_relations" ADD CONSTRAINT "product_unit_relations_unit_id_product_units_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."product_units"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_unit_relations" ADD CONSTRAINT "product_unit_relations_related_unit_id_product_units_id_fk" FOREIGN KEY ("related_unit_id") REFERENCES "public"."product_units"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "product_variant_values" ADD CONSTRAINT "product_variant_values_product_variant_id_product_variants_id_fk" FOREIGN KEY ("product_variant_id") REFERENCES "public"."product_variants"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_brand_id_product_brands_id_fk" FOREIGN KEY ("brand_id") REFERENCES "public"."product_brands"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_category_id_product_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."product_categories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_sub_category_id_product_categories_id_fk" FOREIGN KEY ("sub_category_id") REFERENCES "public"."product_categories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_unit_id_product_units_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."product_units"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_warranty_id_product_warranties_id_fk" FOREIGN KEY ("warranty_id") REFERENCES "public"."product_warranties"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tables" ADD CONSTRAINT "tables_business_location_id_business_location_id_fk" FOREIGN KEY ("business_location_id") REFERENCES "public"."business_location"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_role_id_roles_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."roles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "role_permissions" ADD CONSTRAINT "role_permissions_permission_id_permissions_id_fk" FOREIGN KEY ("permission_id") REFERENCES "public"."permissions"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_business_locations" ADD CONSTRAINT "user_business_locations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_business_locations" ADD CONSTRAINT "user_business_locations_business_location_id_business_location_id_fk" FOREIGN KEY ("business_location_id") REFERENCES "public"."business_location"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_hrms" ADD CONSTRAINT "user_hrms_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_payrolls" ADD CONSTRAINT "user_payrolls_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_preferences" ADD CONSTRAINT "user_preferences_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_roles" ADD CONSTRAINT "user_roles_role_id_roles_id_fk" FOREIGN KEY ("role_id") REFERENCES "public"."roles"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_sales" ADD CONSTRAINT "user_sales_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_social_medias" ADD CONSTRAINT "user_social_medias_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "idx_contact_persons_contact_id" ON "contact_persons" USING btree ("contact_id");--> statement-breakpoint
CREATE INDEX "idx_contact_persons_name" ON "contact_persons" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_contacts_relation" ON "contacts" USING btree ("relation");--> statement-breakpoint
CREATE INDEX "idx_contacts_category" ON "contacts" USING btree ("category");--> statement-breakpoint
CREATE INDEX "idx_contacts_name" ON "contacts" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_contacts_code_name" ON "contacts" USING btree ("code_name");--> statement-breakpoint
CREATE INDEX "idx_contacts_is_active" ON "contacts" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_customer_groups_name" ON "customer_groups" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_customer_groups_is_active" ON "customer_groups" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_allowance_deduction_users_allowance_deduction_id" ON "allowance_deduction_users" USING btree ("allowance_deduction_id");--> statement-breakpoint
CREATE INDEX "idx_allowance_deduction_users_user_id" ON "allowance_deduction_users" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_allowance_deductions_applicable_date" ON "allowance_deductions" USING btree ("applicable_date");--> statement-breakpoint
CREATE INDEX "idx_departments_name" ON "departments" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_departments_code" ON "departments" USING btree ("code");--> statement-breakpoint
CREATE INDEX "idx_designations_name" ON "designations" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_holidays_start_date" ON "holidays" USING btree ("start_date");--> statement-breakpoint
CREATE INDEX "idx_holidays_end_date" ON "holidays" USING btree ("end_date");--> statement-breakpoint
CREATE INDEX "idx_holidays_business_location_id" ON "holidays" USING btree ("business_location_id");--> statement-breakpoint
CREATE INDEX "idx_leave_activities_leave_id" ON "leave_activities" USING btree ("leave_id");--> statement-breakpoint
CREATE INDEX "idx_leave_activities_action" ON "leave_activities" USING btree ("action");--> statement-breakpoint
CREATE INDEX "idx_leave_types_name" ON "leave_types" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_leave_users_leave_id" ON "leave_users" USING btree ("leave_id");--> statement-breakpoint
CREATE INDEX "idx_leave_users_user_id" ON "leave_users" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_leaves_leave_type_id" ON "leaves" USING btree ("leave_type_id");--> statement-breakpoint
CREATE INDEX "idx_leaves_reference_number" ON "leaves" USING btree ("reference_number");--> statement-breakpoint
CREATE INDEX "idx_leaves_start_date" ON "leaves" USING btree ("start_date");--> statement-breakpoint
CREATE INDEX "idx_leaves_end_date" ON "leaves" USING btree ("end_date");--> statement-breakpoint
CREATE INDEX "idx_leaves_status" ON "leaves" USING btree ("status");--> statement-breakpoint
CREATE INDEX "idx_payroll_allowances_payroll_id" ON "payroll_allowances" USING btree ("payroll_id");--> statement-breakpoint
CREATE INDEX "idx_payroll_allowances_allowance_id" ON "payroll_allowances" USING btree ("allowance_id");--> statement-breakpoint
CREATE INDEX "idx_payroll_deductions_payroll_id" ON "payroll_deductions" USING btree ("payroll_id");--> statement-breakpoint
CREATE INDEX "idx_payroll_deductions_deduction_id" ON "payroll_deductions" USING btree ("deduction_id");--> statement-breakpoint
CREATE INDEX "idx_payroll_payments_payroll_id" ON "payroll_payments" USING btree ("payroll_id");--> statement-breakpoint
CREATE INDEX "idx_payroll_payments_payment_account_id" ON "payroll_payments" USING btree ("payment_account_id");--> statement-breakpoint
CREATE INDEX "idx_payroll_payments_reference_number" ON "payroll_payments" USING btree ("reference_number");--> statement-breakpoint
CREATE INDEX "idx_payrolls_user_id" ON "payrolls" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_payrolls_reference_number" ON "payrolls" USING btree ("reference_number");--> statement-breakpoint
CREATE INDEX "idx_payrolls_period" ON "payrolls" USING btree ("period");--> statement-breakpoint
CREATE INDEX "idx_payrolls_payment_status" ON "payrolls" USING btree ("payment_status");--> statement-breakpoint
CREATE INDEX "idx_payrolls_created_at" ON "payrolls" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "idx_payment_account_types_parent_account_type_id" ON "payment_account_types" USING btree ("parent_account_type_id");--> statement-breakpoint
CREATE INDEX "idx_payment_account_types_name" ON "payment_account_types" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_payment_account_types_is_active" ON "payment_account_types" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_payment_accounts_account_type_id" ON "payment_accounts" USING btree ("account_type_id");--> statement-breakpoint
CREATE INDEX "idx_payment_accounts_account_number" ON "payment_accounts" USING btree ("account_number");--> statement-breakpoint
CREATE INDEX "idx_payment_accounts_is_active" ON "payment_accounts" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_payment_accounts_created_at" ON "payment_accounts" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "idx_product_brands_name" ON "product_brands" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_product_brands_is_active" ON "product_brands" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_product_business_locations_product_id" ON "product_business_locations" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "idx_product_business_locations_business_location_id" ON "product_business_locations" USING btree ("business_location_id");--> statement-breakpoint
CREATE INDEX "idx_product_categories_name" ON "product_categories" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_product_categories_code" ON "product_categories" USING btree ("code");--> statement-breakpoint
CREATE INDEX "idx_product_categories_is_active" ON "product_categories" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_product_related_units_product_id" ON "product_related_units" USING btree ("productId");--> statement-breakpoint
CREATE INDEX "idx_product_related_units_unit_id" ON "product_related_units" USING btree ("unitId");--> statement-breakpoint
CREATE INDEX "idx_product_selling_prices_product_id" ON "product_selling_prices" USING btree ("product_id");--> statement-breakpoint
CREATE INDEX "idx_product_selling_prices_selling_price_group_id" ON "product_selling_prices" USING btree ("selling_price_group_id");--> statement-breakpoint
CREATE INDEX "idx_product_selling_prices_product_price_group" ON "product_selling_prices" USING btree ("product_id","selling_price_group_id");--> statement-breakpoint
CREATE INDEX "idx_product_sub_categories_category_id" ON "product_sub_categories" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "idx_product_sub_categories_name" ON "product_sub_categories" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_product_sub_categories_code" ON "product_sub_categories" USING btree ("code");--> statement-breakpoint
CREATE INDEX "idx_product_sub_categories_is_active" ON "product_sub_categories" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_product_unit_relations_unit_id" ON "product_unit_relations" USING btree ("unit_id");--> statement-breakpoint
CREATE INDEX "idx_product_unit_relations_related_unit_id" ON "product_unit_relations" USING btree ("related_unit_id");--> statement-breakpoint
CREATE INDEX "idx_product_units_name" ON "product_units" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_product_units_short_name" ON "product_units" USING btree ("short_name");--> statement-breakpoint
CREATE INDEX "idx_product_units_is_active" ON "product_units" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "product_variant_values_product_variant_id" ON "product_variant_values" USING btree ("product_variant_id");--> statement-breakpoint
CREATE INDEX "product_variant_values_value" ON "product_variant_values" USING btree ("value");--> statement-breakpoint
CREATE INDEX "idx_product_variants_name" ON "product_variants" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_product_variants_is_active" ON "product_variants" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_product_warranties_name" ON "product_warranties" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_product_warranties_is_active" ON "product_warranties" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_products_name" ON "products" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_products_sku" ON "products" USING btree ("sku");--> statement-breakpoint
CREATE INDEX "idx_products_brand_id" ON "products" USING btree ("brand_id");--> statement-breakpoint
CREATE INDEX "idx_products_category_id" ON "products" USING btree ("category_id");--> statement-breakpoint
CREATE INDEX "idx_products_sub_category_id" ON "products" USING btree ("sub_category_id");--> statement-breakpoint
CREATE INDEX "idx_products_unit_id" ON "products" USING btree ("unit_id");--> statement-breakpoint
CREATE INDEX "idx_products_warranty_id" ON "products" USING btree ("warranty_id");--> statement-breakpoint
CREATE INDEX "idx_products_is_active" ON "products" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_selling_price_groups_name" ON "selling_price_groups" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_selling_price_groups_is_active" ON "selling_price_groups" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_barcode_settings_name" ON "barcode_settings" USING btree ("name");--> statement-breakpoint
CREATE UNIQUE INDEX "unique_default_barcode_setting" ON "barcode_settings" USING btree ("is_default") WHERE is_default = true;--> statement-breakpoint
CREATE INDEX "idx_barcode_default" ON "barcode_settings" USING btree ("is_default");--> statement-breakpoint
CREATE INDEX "idx_business_location_name" ON "business_location" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_business_location_email" ON "business_location" USING btree ("email");--> statement-breakpoint
CREATE INDEX "idx_business_location_phone_number" ON "business_location" USING btree ("phone_number");--> statement-breakpoint
CREATE INDEX "idx_business_location_is_active" ON "business_location" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_business_location_location" ON "business_location" USING btree ("country","state","city");--> statement-breakpoint
CREATE INDEX "idx_invoice_layouts_name" ON "invoice_layouts" USING btree ("name");--> statement-breakpoint
CREATE UNIQUE INDEX "unique_default_invoice_layouts" ON "invoice_layouts" USING btree ("is_default") WHERE is_default = true;--> statement-breakpoint
CREATE INDEX "idx_invoice_layouts_default" ON "invoice_layouts" USING btree ("is_default");--> statement-breakpoint
CREATE INDEX "idx_invoice_schemes_name" ON "invoice_schemes" USING btree ("name");--> statement-breakpoint
CREATE UNIQUE INDEX "unique_default_invoice_schemes" ON "invoice_schemes" USING btree ("is_default") WHERE is_default = true;--> statement-breakpoint
CREATE INDEX "idx_invoice_schemes_default" ON "invoice_schemes" USING btree ("is_default");--> statement-breakpoint
CREATE INDEX "idx_printer_settings_name" ON "printer_settings" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_settings_group" ON "settings" USING btree ("group");--> statement-breakpoint
CREATE INDEX "idx_tables_name" ON "tables" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_tables_business_location_id" ON "tables" USING btree ("business_location_id");--> statement-breakpoint
CREATE INDEX "idx_tables_business_location_name" ON "tables" USING btree ("business_location_id","name");--> statement-breakpoint
CREATE INDEX "idx_type_of_services_name" ON "type_of_services" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_permissions_resource" ON "permissions" USING btree ("resource");--> statement-breakpoint
CREATE INDEX "idx_permissions_action" ON "permissions" USING btree ("action");--> statement-breakpoint
CREATE INDEX "idx_permissions_label" ON "permissions" USING btree ("label");--> statement-breakpoint
CREATE INDEX "idx_permissions_resource_action" ON "permissions" USING btree ("resource","action");--> statement-breakpoint
CREATE INDEX "idx_role_permissions_role_id" ON "role_permissions" USING btree ("role_id");--> statement-breakpoint
CREATE INDEX "idx_role_permissions_permission_id" ON "role_permissions" USING btree ("permission_id");--> statement-breakpoint
CREATE INDEX "idx_role_permissions_role_permission" ON "role_permissions" USING btree ("role_id","permission_id");--> statement-breakpoint
CREATE INDEX "idx_roles_name" ON "roles" USING btree ("name");--> statement-breakpoint
CREATE INDEX "idx_roles_active" ON "roles" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_roles_created_at" ON "roles" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "idx_user_business_locations_user_id" ON "user_business_locations" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_user_business_locations_business_location_id" ON "user_business_locations" USING btree ("business_location_id");--> statement-breakpoint
CREATE INDEX "idx_user_hrms_user_id" ON "user_hrms" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_user_payrolls_user_id" ON "user_payrolls" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_user_preferences_user_id" ON "user_preferences" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_user_roles_user_id" ON "user_roles" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_user_roles_role_id" ON "user_roles" USING btree ("role_id");--> statement-breakpoint
CREATE INDEX "idx_user_sales_user_id" ON "user_sales" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_user_social_medias_user_id" ON "user_social_medias" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "idx_users_username" ON "users" USING btree ("username");--> statement-breakpoint
CREATE INDEX "idx_users_email" ON "users" USING btree ("email");--> statement-breakpoint
CREATE INDEX "idx_users_search" ON "users" USING btree ("username","first_name","last_name");--> statement-breakpoint
CREATE INDEX "idx_users_active" ON "users" USING btree ("is_active");--> statement-breakpoint
CREATE INDEX "idx_users_created_at" ON "users" USING btree ("created_at");