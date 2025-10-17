import {
	boolean,
	foreignKey,
	index,
	integer,
	jsonb,
	numeric,
	pgTable,
	serial,
	text,
	timestamp,
} from 'drizzle-orm/pg-core';

export const paymentAccountTypes = pgTable(
	'payment_account_types',
	{
		id: serial('id').primaryKey().notNull(),
		parentAccountTypeId: integer('parent_account_type_id'),
		name: text('name').notNull(),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_payment_account_types_parent_account_type_id').on(
			table.parentAccountTypeId,
		),
		index('idx_payment_account_types_name').on(table.name),
		index('idx_payment_account_types_is_active').on(table.isActive),
		foreignKey({
			columns: [table.parentAccountTypeId],
			foreignColumns: [table.id],
			name: 'fk_payment_account_types_parent_payment_account_type_id',
		}),
	],
);

export const paymentAccounts = pgTable(
	'payment_accounts',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		accountTypeId: integer('account_type_id').references(
			() => paymentAccountTypes.id,
		),
		accountNumber: text('account_number').notNull(),
		openingBalance: numeric('opening_balance').notNull(),
		details: jsonb('details')
			.$type<Array<{ label: string; value: any }>>()
			.default([])
			.notNull(),
		note: text('note'),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_payment_accounts_account_type_id').on(table.accountTypeId),
		index('idx_payment_accounts_account_number').on(table.accountNumber),
		index('idx_payment_accounts_is_active').on(table.isActive),
		index('idx_payment_accounts_created_at').on(table.createdAt),
	],
);
