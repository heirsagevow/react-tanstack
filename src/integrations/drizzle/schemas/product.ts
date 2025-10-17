import {
	boolean,
	index,
	integer,
	numeric,
	pgTable,
	serial,
	text,
	timestamp,
} from 'drizzle-orm/pg-core';
import { businessLocations } from './setting';

export const products = pgTable(
	'products',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		sku: text('sku'),
		barcodeType: text('barcode_type'),
		description: text('description'),
		brandId: integer('brand_id').references(() => productBrands.id),
		categoryId: integer('category_id').references(() => productCategories.id),
		subCategoryId: integer('sub_category_id').references(
			() => productCategories.id,
		),
		unitId: integer('unit_id')
			.notNull()
			.references(() => productUnits.id),
		weightPerUnit: numeric('weight_per_unit'),
		warrantyId: integer('warranty_id').references(() => productWarranties.id),
		productImageUrl: text('product_image_url'),
		productBrochureImageUrl: text('product_brochure_image_url'),
		isNotForSale: boolean('is_not_for_sale').default(false).notNull(),
		isManageStock: boolean('is_manage_stock').default(false).notNull(),
		allertQuantity: integer('allert_quantity'),
		applicableTaxId: integer('applicable_tax_id'),
		sellingPriceTaxType: text('selling_price_tax_type').notNull(),
		productType: text('product_type').notNull(),
		dppExcTax: numeric('dpp_exc_tax'),
		dppIncTax: numeric('dpp_inc_tax'),
		marginPercentage: numeric('margin_percentage'),
		defaultSellingPrice: numeric('default_selling_price'),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_products_name').on(table.name),
		index('idx_products_sku').on(table.sku),
		index('idx_products_brand_id').on(table.brandId),
		index('idx_products_category_id').on(table.categoryId),
		index('idx_products_sub_category_id').on(table.subCategoryId),
		index('idx_products_unit_id').on(table.unitId),
		index('idx_products_warranty_id').on(table.warrantyId),
		index('idx_products_is_active').on(table.isActive),
	],
);

export const productTypeVariables = pgTable('product_type_variables', {
	id: serial('id').primaryKey().notNull(),
	productId: integer('product_id')
		.notNull()
		.references(() => products.id),
	productVariantId: integer('product_variant_id')
		.notNull()
		.references(() => productVariants.id),
	createdBy: text('created_by').default('system').notNull(),
	createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const productTypeVariableValues = pgTable(
	'product_type_variable_values',
	{
		id: serial('id').primaryKey().notNull(),
		productTypeVariableId: integer('product_type_variable_id')
			.notNull()
			.references(() => productTypeVariables.id),
		productVariantValueId: integer('product_variant_value_id')
			.notNull()
			.references(() => productVariantValues.id),
		subSku: text('sub_sku'),
		dppExcTax: numeric('dpp_exc_tax'),
		dppIncTax: numeric('dpp_inc_tax'),
		marginPercentage: numeric('margin_percentage'),
		dspExcTax: numeric('dsp_exc_tax'),
		imageUrl: text('image_url'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
);

export const productTypeCombos = pgTable('product_type_combos', {
	id: serial('id').primaryKey().notNull(),
	productId: integer('product_id')
		.notNull()
		.references(() => products.id),
	selectedProductId: integer('selected_product_id')
		.notNull()
		.references(() => products.id),
	quantity: numeric('quantity'),
	unitId: integer('unit_id')
		.notNull()
		.references(() => productUnits.id),
	createdBy: text('created_by').default('system').notNull(),
	createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const productBrands = pgTable(
	'product_brands',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		description: text('description'),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_product_brands_name').on(table.name),
		index('idx_product_brands_is_active').on(table.isActive),
	],
);

export const productCategories = pgTable(
	'product_categories',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		code: text('code'),
		description: text('description'),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_product_categories_name').on(table.name),
		index('idx_product_categories_code').on(table.code),
		index('idx_product_categories_is_active').on(table.isActive),
	],
);

export const productSubCategories = pgTable(
	'product_sub_categories',
	{
		id: serial('id').primaryKey().notNull(),
		categoryId: integer('category_id')
			.notNull()
			.references(() => productCategories.id),
		name: text('name').notNull(),
		code: text('code'),
		description: text('description'),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_product_sub_categories_category_id').on(table.categoryId),
		index('idx_product_sub_categories_name').on(table.name),
		index('idx_product_sub_categories_code').on(table.code),
		index('idx_product_sub_categories_is_active').on(table.isActive),
	],
);

export const productUnits = pgTable(
	'product_units',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		shortName: text('short_name'),
		isAllowDecimal: boolean('is_allow_decimal').default(false).notNull(),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_product_units_name').on(table.name),
		index('idx_product_units_short_name').on(table.shortName),
		index('idx_product_units_is_active').on(table.isActive),
	],
);

export const productUnitRelations = pgTable(
	'product_unit_relations',
	{
		id: serial('id').primaryKey().notNull(),
		unitId: integer('unit_id')
			.notNull()
			.references(() => productUnits.id),
		unitQuantity: numeric('unit_quantity').notNull(),
		relatedUnitId: integer('related_unit_id')
			.notNull()
			.references(() => productUnits.id),
		relatedUnitQuantity: numeric('related_unit_quantity').notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_product_unit_relations_unit_id').on(table.unitId),
		index('idx_product_unit_relations_related_unit_id').on(table.relatedUnitId),
	],
);

export const productWarranties = pgTable(
	'product_warranties',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		description: text('description'),
		duration: text('duration').notNull(),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_product_warranties_name').on(table.name),
		index('idx_product_warranties_is_active').on(table.isActive),
	],
);

export const productRelatedUnits = pgTable(
	'product_related_units',
	{
		id: serial('id').primaryKey().notNull(),
		productId: integer('productId')
			.notNull()
			.references(() => products.id),
		unitId: integer('unitId')
			.notNull()
			.references(() => productUnits.id),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_product_related_units_product_id').on(table.productId),
		index('idx_product_related_units_unit_id').on(table.unitId),
	],
);

export const productVariants = pgTable(
	'product_variants',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_product_variants_name').on(table.name),
		index('idx_product_variants_is_active').on(table.isActive),
	],
);

export const productVariantValues = pgTable(
	'product_variant_values',
	{
		id: serial('id').primaryKey().notNull(),
		productVariantId: integer('product_variant_id').references(
			() => productVariants.id,
		),
		value: text('value').notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [
		index('product_variant_values_product_variant_id').on(table.productVariantId),
		index('product_variant_values_value').on(table.value),
	],
);

export const sellingPriceGroups = pgTable(
	'selling_price_groups',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		description: text('description'),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_selling_price_groups_name').on(table.name),
		index('idx_selling_price_groups_is_active').on(table.isActive),
	],
);

export const productSellingPrices = pgTable(
	'product_selling_prices',
	{
		id: serial('id').primaryKey().notNull(),
		productId: integer('product_id')
			.notNull()
			.references(() => products.id),
		sellingPriceGroupId: integer('selling_price_group_id')
			.notNull()
			.references(() => sellingPriceGroups.id),
		price: numeric('price', { precision: 10, scale: 2 }).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_product_selling_prices_product_id').on(table.productId),
		index('idx_product_selling_prices_selling_price_group_id').on(
			table.sellingPriceGroupId,
		),
		index('idx_product_selling_prices_product_price_group').on(
			table.productId,
			table.sellingPriceGroupId,
		),
	],
);

export const productBusinessLocations = pgTable(
	'product_business_locations',
	{
		id: serial('id').primaryKey().notNull(),
		productId: integer('product_id')
			.notNull()
			.references(() => products.id),
		businessLocationId: integer('business_location_id')
			.notNull()
			.references(() => businessLocations.id),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_product_business_locations_product_id').on(table.productId),
		index('idx_product_business_locations_business_location_id').on(
			table.businessLocationId,
		),
	],
);

export const productSkuSequences = pgTable('product_sku_sequences', {
	prefix: text('prefix').notNull().primaryKey(),
	lastNumber: integer('last_number').notNull().default(0),
});
