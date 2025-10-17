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
import { sellingPriceGroups } from '@/integrations/drizzle/schemas/product';

export const contacts = pgTable(
	'contacts',
	{
		id: serial('id').primaryKey().notNull(),
		relation: text('relation').notNull(),
		category: text('category').notNull(),
		name: text('name').notNull(),
		codeName: text('code_name'),
		email: text('email').notNull(),
		emailVerified: boolean('email_verified').default(false).notNull(),
		phoneNumber: text('phone_number'),
		taxNumber: text('tax_number'),
		openingBalance: numeric('opening_balance'),
		payTerm: text('pay_term'),
		creditLimit: numeric('credit_limit'),
		address: text('address'),
		shippingAddress: text('shipping_address'),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_contacts_relation').on(table.relation),
		index('idx_contacts_category').on(table.category),
		index('idx_contacts_name').on(table.name),
		index('idx_contacts_code_name').on(table.codeName),
		index('idx_contacts_is_active').on(table.isActive),
	],
);

export const contactPersons = pgTable(
	'contact_persons',
	{
		id: serial('id').primaryKey().notNull(),
		contactId: integer('contact_id')
			.notNull()
			.references(() => contacts.id),
		prefix: text('prefix'),
		name: text('name').notNull(),
		email: text('email').notNull(),
		phoneNumber: text('phone_number').notNull(),
		department: text('department'),
		designation: text('designation'),
		salesCommissionPercentage: numeric('sales_commission_percentage'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_contact_persons_contact_id').on(table.contactId),
		index('idx_contact_persons_name').on(table.name),
	],
);

export const customerGroups = pgTable(
	'customer_groups',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull().unique(),
		priceCalculationType: text('price_calculation_type').notNull(),
		sellingPriceGroupId: integer('selling_price_group_id').references(() => sellingPriceGroups.id),
		percentage: numeric('percentage'),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_customer_groups_name').on(table.name),
		index('idx_customer_groups_is_active').on(table.isActive),
	]
);
