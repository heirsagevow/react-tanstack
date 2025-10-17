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
import { paymentAccounts } from './payment-account';
import { businessLocations } from './setting';
import { users } from './user';

export const leaveTypes = pgTable(
	'leave_types',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		maxLeaveCount: integer('max_leave_count'),
		leaveCountInterval: text('leave_count_interval'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_leave_types_name').on(table.name)],
);

export const leaves = pgTable(
	'leaves',
	{
		id: serial('id').primaryKey().notNull(),
		referenceNumber: text('reference_number').notNull(),
		leaveTypeId: integer('leave_type_id')
			.notNull()
			.references(() => leaveTypes.id),
		startDate: text('start_date').notNull(),
		endDate: text('end_date').notNull(),
		reason: text('reason'),
		status: text('status').notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_leaves_leave_type_id').on(table.leaveTypeId),
		index('idx_leaves_reference_number').on(table.referenceNumber),
		index('idx_leaves_start_date').on(table.startDate),
		index('idx_leaves_end_date').on(table.endDate),
		index('idx_leaves_status').on(table.status),
	],
);

export const leaveUsers = pgTable(
	'leave_users',
	{
		id: serial('id').primaryKey().notNull(),
		leaveId: integer('leave_id')
			.notNull()
			.references(() => leaves.id),
		userId: integer('user_id')
			.notNull()
			.references(() => users.id),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_leave_users_leave_id').on(table.leaveId),
		index('idx_leave_users_user_id').on(table.userId),
	],
);

export const leaveActivities = pgTable(
	'leave_activities',
	{
		id: serial('id').primaryKey().notNull(),
		leaveId: integer('leave_id')
			.notNull()
			.references(() => leaves.id),
		action: text('action').notNull(),
		note: text('note'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_leave_activities_leave_id').on(table.leaveId),
		index('idx_leave_activities_action').on(table.action),
	],
);

export const departments = pgTable(
	'departments',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		code: text('code'),
		description: text('description'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_departments_name').on(table.name),
		index('idx_departments_code').on(table.code),
	],
);

export const designations = pgTable(
	'designations',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		description: text('description'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_designations_name').on(table.name)],
);

export const holidays = pgTable(
	'holidays',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull(),
		startDate: text('start_date').notNull(),
		endDate: text('end_date').notNull(),
		isOnAllBusinessLocations: boolean('is_on_all_business_locations').notNull(),
		businessLocationId: integer('business_location_id').references(
			() => businessLocations.id,
		),
		note: text('note'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_holidays_start_date').on(table.startDate),
		index('idx_holidays_end_date').on(table.endDate),
		index('idx_holidays_business_location_id').on(table.businessLocationId),
	],
);

export const allowanceDeductions = pgTable(
	'allowance_deductions',
	{
		id: serial('id').primaryKey().notNull(),
		description: text('description').notNull(),
		type: text('type').notNull(),
		ammountType: text('ammountType').notNull(),
		ammount: numeric('ammount').notNull(),
		applicableDate: text('applicable_date').notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_allowance_deductions_applicable_date').on(table.applicableDate),
	],
);

export const allowanceDeductionUsers = pgTable(
	'allowance_deduction_users',
	{
		id: serial('id').primaryKey().notNull(),
		allowanceDeductionId: integer('allowance_deduction_id')
			.notNull()
			.references(() => allowanceDeductions.id),
		userId: integer('user_id')
			.notNull()
			.references(() => users.id),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_allowance_deduction_users_allowance_deduction_id').on(
			table.allowanceDeductionId,
		),
		index('idx_allowance_deduction_users_user_id').on(table.userId),
	],
);

export const payrolls = pgTable(
	'payrolls',
	{
		id: serial('id').primaryKey().notNull(),
		userId: integer('user_id')
			.notNull()
			.references(() => users.id),
		referenceNumber: text('reference_number').notNull(),
		period: text('period').notNull(),
		totalWorkDuration: numeric('total_work_duration').notNull(),
		durationUnit: text('duration_unit').notNull(),
		amountPerUnitDuration: numeric('ammount_per_unit_duration').notNull(),
		total: numeric('total').notNull(),
		grossAmount: numeric('gross_ammount').notNull(),
		paymentStatus: text('payment_status').notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_payrolls_user_id').on(table.userId),
		index('idx_payrolls_reference_number').on(table.referenceNumber),
		index('idx_payrolls_period').on(table.period),
		index('idx_payrolls_payment_status').on(table.paymentStatus),
		index('idx_payrolls_created_at').on(table.createdAt),
	],
);

export const payrollAllowances = pgTable(
	'payroll_allowances',
	{
		id: serial('id').primaryKey().notNull(),
		payrollId: integer('payroll_id')
			.notNull()
			.references(() => payrolls.id),
		allowanceId: integer('allowance_id')
			.notNull()
			.references(() => allowanceDeductions.id),
		amountType: text('amount_type').notNull(),
		percentage: numeric('percentage').notNull(),
		ammount: numeric('ammount').notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_payroll_allowances_payroll_id').on(table.payrollId),
		index('idx_payroll_allowances_allowance_id').on(table.allowanceId),
	],
);

export const payrollDeductions = pgTable(
	'payroll_deductions',
	{
		id: serial('id').primaryKey().notNull(),
		payrollId: integer('payroll_id')
			.notNull()
			.references(() => payrolls.id),
		deductionId: integer('deduction_id')
			.notNull()
			.references(() => allowanceDeductions.id),
		amountType: text('amount_type').notNull(),
		percentage: numeric('percentage').notNull(),
		ammount: numeric('ammount').notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_payroll_deductions_payroll_id').on(table.payrollId),
		index('idx_payroll_deductions_deduction_id').on(table.deductionId),
	],
);

export const payrollPayments = pgTable(
	'payroll_payments',
	{
		id: serial('id').primaryKey().notNull(),
		payrollId: integer('payroll_id')
			.notNull()
			.references(() => payrolls.id),
		referenceNumber: text('reference_number').notNull(),
		ammount: numeric('ammount').notNull(),
		paidOn: timestamp('paid_on').defaultNow().notNull(),
		paymentMethod: text('payment_method').notNull(),
		paymentAccountId: integer('payment_account_id').references(
			() => paymentAccounts.id,
		),
		documentUrl: text('document_url'),
		cardNumber: text('card_number'),
		cardHolderName: text('card_holder_name'),
		cardTransactionNumber: text('card_transaction_number'),
		cardType: text('card_type'),
		month: text('month'),
		year: text('year'),
		securityCode: text('security_code'),
		chequeNumber: text('cheque_number'),
		bankAccountNumber: text('bank_account_number'),
		transactionNumber: text('transaction_number'),
		note: text('note'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_payroll_payments_payroll_id').on(table.payrollId),
		index('idx_payroll_payments_payment_account_id').on(table.paymentAccountId),
		index('idx_payroll_payments_reference_number').on(table.referenceNumber),
	],
);
