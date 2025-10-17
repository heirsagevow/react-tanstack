import { sql } from 'drizzle-orm';
import {
	boolean,
	index,
	integer,
	jsonb,
	numeric,
	pgTable,
	serial,
	text,
	timestamp,
	uniqueIndex,
} from 'drizzle-orm/pg-core';

export const settings = pgTable(
	'settings',
	{
		id: serial('id').primaryKey().notNull(),
		group: text('group').unique().notNull(),
		settings: jsonb('settings')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_settings_group').on(table.group)],
);

export const businessLocations = pgTable(
	'business_location',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		email: text('email'),
		phoneNumber: text('phone_number'),
		website: text('website'),
		country: text('country').notNull(),
		state: text('state').notNull(),
		city: text('city').notNull(),
		zipCode: text('zipCode').notNull(),
		landmark: text('landmark'),
		invoiceSchemaId: integer('business_location_id'),
		posInvoiceLayoutId: integer('pos_invoice_layout_id'),
		saleInvoiceLayoutId: integer('sale_invoice_layout_id'),
		defaultSellingPriceGroupId: integer('default_selling_price_group_id'),
		posScreenFeaturedProducts: text('pos_screen_featured_products'),
		paymentOptions: jsonb('payment_options')
			.$type<
				Array<{
					paymentMethod: string;
					isEnable: boolean;
					defaultAccount: number;
				}>
			>()
			.default([])
			.notNull(),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_business_location_name').on(table.name),
		index('idx_business_location_email').on(table.email),
		index('idx_business_location_phone_number').on(table.phoneNumber),
		index('idx_business_location_is_active').on(table.isActive),
		index('idx_business_location_location').on(
			table.country,
			table.state,
			table.city,
		),
	],
);

export const barcodeSettings = pgTable(
	'barcode_settings',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		description: text('description'),
		settings: jsonb('settings')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		isDefault: boolean('is_default').default(false).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_barcode_settings_name').on(table.name),
		uniqueIndex('unique_default_barcode_setting')
			.on(table.isDefault)
			.where(sql`is_default = true`),
		index('idx_barcode_default').on(table.isDefault),
	],
);

export const printerSettings = pgTable(
	'printer_settings',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		connectionType: text('connection_type').notNull(),
		capabilityProfile: text('capability_profile').notNull(),
		charactersPerLine: integer('characters_per_line').notNull(),
		ipAddress: text('ip_address').notNull(),
		port: integer('port').notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_printer_settings_name').on(table.name)],
);

export const tables = pgTable(
	'tables',
	{
		id: serial('id').primaryKey().notNull(),
		businessLocationId: integer('business_location_id')
			.notNull()
			.references(() => businessLocations.id),
		name: text('name').notNull(),
		description: text('description'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_tables_name').on(table.name),
		index('idx_tables_business_location_id').on(table.businessLocationId),
		index('idx_tables_business_location_name').on(
			table.businessLocationId,
			table.name,
		),
	],
);

export const typeOfServices = pgTable(
	'type_of_services',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		description: text('description'),
		locationPriceGroups: jsonb('location_price_groups')
			.$type<Array<{ locationId: number; priceGroupId: number }>>()
			.default([])
			.notNull(),
		packingChargeType: text('packing_charge_type'),
		packingChargeValue: numeric('packing_charge_value'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_type_of_services_name').on(table.name)],
);

export const invoiceLayouts = pgTable(
	'invoice_layouts',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		design: text('design').notNull(),
		generalSettings: jsonb('general_settings')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		fieldsCustomerDetails: jsonb('fields_customer_details')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		fieldsToBeShownInLocationAddress: jsonb(
			'fields_to_be_shown_in_location_address',
		)
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		fieldsForCommunicationDetails: jsonb('fields_for_communication_details')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		fieldsForTaxDetails: jsonb('fields_for_tax_details')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		productSettings: jsonb('product_settings')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		typesOfServiceModuleSettings: jsonb('types_of_service_module_settings')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		restaurantModuleSettings: jsonb('restaurant_module_settings')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		creditNoteOrSellReturnDetails: jsonb('credit_note_or_sell_return_details')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		isDefault: boolean('is_default').default(false).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_invoice_layouts_name').on(table.name),
		uniqueIndex('unique_default_invoice_layouts')
			.on(table.isDefault)
			.where(sql`is_default = true`),
		index('idx_invoice_layouts_default').on(table.isDefault),
	],
);

export const invoiceSchemes = pgTable(
	'invoice_schemes',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		format: text('format').notNull(),
		prefix: text('prefix'),
		startFrom: integer('start_from').notNull(),
		numberOfDigits: integer('number_of_digits').notNull(),
		isDefault: boolean('is_default').default(false).notNull(),
	},
	(table) => [
		index('idx_invoice_schemes_name').on(table.name),
		uniqueIndex('unique_default_invoice_schemes')
			.on(table.isDefault)
			.where(sql`is_default = true`),
		index('idx_invoice_schemes_default').on(table.isDefault),
	],
);

export const modifierSets = pgTable(
	'modifier_sets',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		modifiers: jsonb('modifiers')
			.$type<Array<{ name: string; price: number }>>()
			.default([])
			.notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_modifier_sets_name').on(table.name)],
);

export const modifierProducts = pgTable(
	'modifier_products',
	{
		id: serial('id').primaryKey().notNull(),
		productId: integer('product_id').notNull(),
		modifierSetId: integer('modifier_set_id')
			.notNull()
			.references(() => modifierSets.id),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_modifier_products_product_id').on(table.productId),
		index('idx_modifier_products_modifier_set_id').on(table.modifierSetId),
		index('idx_modifier_products_product_modifier').on(
			table.productId,
			table.modifierSetId,
		),
	],
);

export const taxRates = pgTable(
	'tax_rates',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		rate: numeric('rate').notNull(),
		forTaxGroupOnly: boolean('for_tax_group_only').default(false).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_tax_rates_name').on(table.name)],
);

export const taxGroups = pgTable(
	'tax_groups',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		taxIds: jsonb('tax_ids').$type<Array<number>>().default([]),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_tax_groups_name').on(table.name)],
);
