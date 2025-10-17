import {
	boolean,
	index,
	integer,
	jsonb,
	pgTable,
	serial,
	text,
	timestamp,
} from 'drizzle-orm/pg-core';
import { businessLocations } from './setting';

export const users = pgTable(
	'users',
	{
		id: serial('id').primaryKey().notNull(),
		username: text('username').notNull().unique(),
		prefix: text('prefix'),
		firstName: text('first_name').notNull(),
		lastName: text('last_name'),
		email: text('email').notNull(),
		emailVerified: boolean('email_verified').default(false).notNull(),
		phoneNumber: text('phone_number'),
		profileImageUrl: text('profile_image_url'),
		idProofName: text('id_proof_name'),
		idProofNumber: text('id_proof_number'),
		gender: text('gender'),
		religion: text('religion'),
		bloodType: text('blood_type'),
		birthPlace: text('birth_place'),
		birthDate: text('birth_date'),
		maritalStatus: text('marital_status'),
		citizenship: text('citizenship'),
		alternatePhoneNumber: text('alternate_phone_number'),
		residentialAddress: text('residential_address'),
		originalAddress: text('original_address'),
		passwordHash: text('password_hash').notNull(),
		isAllowAllBusinessLocations: boolean('is_allow_all_business_location')
			.default(false)
			.notNull(),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_users_username').on(table.username),
		index('idx_users_email').on(table.email),
		index('idx_users_search').on(table.username, table.firstName, table.lastName),
		index('idx_users_active').on(table.isActive),
		index('idx_users_created_at').on(table.createdAt),
	],
);

export const userSocialMedias = pgTable(
	'user_social_medias',
	{
		id: serial('id').primaryKey().notNull(),
		userId: integer('user_id')
			.notNull()
			.references(() => users.id),
		socialMedia: text('social_media').notNull(),
		link: text('link'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [index('idx_user_social_medias_user_id').on(table.userId)],
);

export const userPayrolls = pgTable(
	'user_payrolls',
	{
		id: serial('id').primaryKey().notNull(),
		userId: integer('user_id')
			.notNull()
			.references(() => users.id),
		bankName: text('bank_name'),
		bankAccount: text('bank_account'),
		bankAccountHolder: text('bank_account_holder'),
		bankBranchName: text('bank_branch_name'),
		taxID: text('tax_id'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_user_payrolls_user_id').on(table.userId)],
);

export const userBusinessLocations = pgTable(
	'user_business_locations',
	{
		id: serial('id').primaryKey().notNull(),
		userId: integer('user_id')
			.notNull()
			.references(() => users.id),
		businessLocationId: integer('business_location_id')
			.notNull()
			.references(() => businessLocations.id),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_user_business_locations_user_id').on(table.userId),
		index('idx_user_business_locations_business_location_id').on(
			table.businessLocationId,
		),
	],
);

export const userSales = pgTable(
	'user_sales',
	{
		id: serial('id').primaryKey().notNull(),
		userId: integer('user_id')
			.notNull()
			.references(() => users.id),
		salesCommissionPercentage: text('sales_commission_percentage'),
		maxSalesDiscountPercentage: text('max_sales_discount_percentage'),
		isAllowSelectedContact: boolean('is_allow_selected_contact')
			.default(false)
			.notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_user_sales_user_id').on(table.userId)],
);

export const userHrms = pgTable(
	'user_hrms',
	{
		id: serial('id').primaryKey().notNull(),
		userId: integer('user_id')
			.notNull()
			.references(() => users.id),
		departmentId: integer('department_id'),
		designationId: integer('designation_id'),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_user_hrms_user_id').on(table.userId)],
);

export const userPreferences = pgTable(
	'user_preferences',
	{
		id: serial('id').primaryKey().notNull(),
		userId: integer('user_id')
			.notNull()
			.references(() => users.id),
		preferences: jsonb('preferences')
			.$type<Record<string, unknown>>()
			.default({})
			.notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [index('idx_user_preferences_user_id').on(table.userId)],
);

export const roles = pgTable(
	'roles',
	{
		id: serial('id').primaryKey().notNull(),
		name: text('name').notNull().unique(),
		description: text('description'),
		isServiceStaff: boolean('is_service_staff').default(false).notNull(),
		isActive: boolean('is_active').default(true).notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_roles_name').on(table.name),
		index('idx_roles_active').on(table.isActive),
		index('idx_roles_created_at').on(table.createdAt),
	],
);

export const userRoles = pgTable(
	'user_roles',
	{
		id: serial('id').primaryKey().notNull(),
		userId: integer('user_id')
			.notNull()
			.references(() => users.id),
		roleId: integer('role_id')
			.notNull()
			.references(() => roles.id),
		assignedAt: timestamp('assigned_at').defaultNow().notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_user_roles_user_id').on(table.userId),
		index('idx_user_roles_role_id').on(table.roleId),
	],
);

export const permissions = pgTable(
	'permissions',
	{
		id: serial('id').primaryKey().notNull(),
		resource: text('resource').notNull(),
		action: text('action').notNull(),
		label: text('label').notNull(),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
		updatedBy: text('updated_by'),
		updatedAt: timestamp('updated_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_permissions_resource').on(table.resource),
		index('idx_permissions_action').on(table.action),
		index('idx_permissions_label').on(table.label),
		index('idx_permissions_resource_action').on(table.resource, table.action),
	],
);

export const rolePermissions = pgTable(
	'role_permissions',
	{
		id: serial('id').primaryKey().notNull(),
		roleId: integer('role_id')
			.notNull()
			.references(() => roles.id),
		permissionId: integer('permission_id')
			.notNull()
			.references(() => permissions.id),
		createdBy: text('created_by').default('system').notNull(),
		createdAt: timestamp('created_at').defaultNow().notNull(),
	},
	(table) => [
		index('idx_role_permissions_role_id').on(table.roleId),
		index('idx_role_permissions_permission_id').on(table.permissionId),
		index('idx_role_permissions_role_permission').on(
			table.roleId,
			table.permissionId,
		),
	],
);

export const salesCommissionAgents = pgTable('sales_commission_agents', {
	id: serial('id').primaryKey().notNull(),
	prefix: text('prefix'),
	firstName: text('first_name').notNull(),
	lastName: text('last_name'),
	email: text('email').notNull(),
	phoneNumber: text('phone_number'),
	address: text('address'),
	salesCommissionPercentage: text('sales_commission_percentage'),
	createdBy: text('created_by').default('system').notNull(),
	createdAt: timestamp('created_at').defaultNow().notNull(),
	updatedBy: text('updated_by'),
	updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
