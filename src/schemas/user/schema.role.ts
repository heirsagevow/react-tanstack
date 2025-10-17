import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';
import { PermissionListItem } from './schema.permission';

export const Role = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	name: z
		.string({
			invalid_type_error: t.m_name_invalid_string(),
			required_error: t.m_name_required(),
		})
		.min(1, t.m_name_required()),
	description: z
		.string({
			invalid_type_error: t.m_description_invalid_string(),
		})
		.nullable(),
	isServiceStaff: z.boolean({
		invalid_type_error: t.m_is_service_staff_invalid_boolean(),
		required_error: t.m_is_service_staff_required(),
	}),
	isActive: z.boolean({
		invalid_type_error: t.m_is_active_invalid_boolean(),
		required_error: t.m_is_active_required(),
	}),
	createdBy: z.string({
		invalid_type_error: t.m_created_by_invalid_string(),
		required_error: t.m_created_by_required(),
	}),
	createdAt: z.date({
		invalid_type_error: t.m_created_at_invalid_date(),
		required_error: t.m_created_at_required(),
	}),
	updatedBy: z
		.string({
			invalid_type_error: t.m_updated_by_invalid_string(),
		})
		.nullable(),
	updatedAt: z
		.date({
			invalid_type_error: t.m_updated_at_invalid_date(),
		})
		.nullable(),
});

export type Role = z.infer<typeof Role>;

export const RoleListItem = Role.pick({
	id: true,
	name: true,
	description: true,
	isServiceStaff: true,
	isActive: true,
});

export type RoleListItem = z.infer<typeof RoleListItem>;

export const RoleBasicInfo = Role.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type RoleBasicInfo = z.infer<typeof RoleBasicInfo>;

export const RoleDetail = z.object({
	basicInfo: RoleBasicInfo,
	permissions: z.array(PermissionListItem),
});

export type RoleDetail = z.infer<typeof RoleDetail>;

// ==============================================

export const CreateRoleBasicInfoRequest = Role.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateRoleBasicInfoRequest = z.infer<
	typeof CreateRoleBasicInfoRequest
>;

export const CreateRolePermissionsRequest = z.object({
	permissionsIds: z.array(z.number()),
});

export type CreateRolePermissionsRequest = z.infer<
	typeof CreateRolePermissionsRequest
>;

export const CreateRoleRequest = z.object({
	basicInfo: CreateRoleBasicInfoRequest,
	permissions: CreateRolePermissionsRequest,
});

export type CreateRoleRequest = z.infer<typeof CreateRoleRequest>;

export const CreateRoleResponse = z.object({
	roleId: z.number(),
});

export type CreateRoleResponse = z.infer<typeof CreateRoleResponse>;

export const UpdateRoleBasicInfoRequest = Role.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateRoleBasicInfoRequest = z.infer<
	typeof UpdateRoleBasicInfoRequest
>;

export const UpdateRolePermissionsRequest = z.object({
	permissionsIds: z.array(z.number()),
});

export type UpdateRolePermissionsRequest = z.infer<
	typeof UpdateRolePermissionsRequest
>;

export const UpdateRoleRequest = z.object({
	basicInfo: UpdateRoleBasicInfoRequest,
	permissions: UpdateRolePermissionsRequest,
});

export type UpdateRoleRequest = z.infer<typeof UpdateRoleRequest>;

export const GetListRoleRequest = paginationSchema.PaginationRequest.extend({
	isActive: z.boolean().nullable().optional(),
});

export type GetListRoleRequest = z.infer<typeof GetListRoleRequest>;

export const GetRoleListResponse = z.object({
	roles: z.array(RoleListItem),
	total: z.number(),
});
