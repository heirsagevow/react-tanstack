import { db } from '@/integrations/drizzle/db';
import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { roleSchema } from '@/schemas';
import type { RoleDetail } from '@/schemas/user/schema.role';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

const systemRoleIds = [1];

export const createRole = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('role.add')])
	.validator(roleSchema.CreateRoleRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate = await postgresRepo.role.checkDuplicateRoleName(
				payload.basicInfo.name,
			);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'basicInfo.name',
							messages: [t.m_role_name_already_exists()],
						},
					],
				});
			}

			if (payload.permissions.permissionsIds.length < 1) {
				throw httpErrors.badRequest({
					message: t.m_role_no_permission_assigned(),
				});
			}

			let roleId = 0;
			await db.transaction(async (tx) => {
				roleId = await postgresRepo.role.createRole(
					{
						...payload.basicInfo,
						createdBy: session.userId.toString(),
					},
					tx,
				);
				await postgresRepo.rolePermission.createRolePermissions(
					roleId,
					payload.permissions.permissionsIds,
					session.userId,
					tx,
				);
			});

			const res: roleSchema.CreateRoleResponse = {
				roleId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getRoleById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('role.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: roleId } }) => {
		try {
			const role = await postgresRepo.role.getRoleById(roleId);
			if (!role) {
				throw httpErrors.notFound({ message: t.m_role_not_found() });
			}

			const permissions =
				await postgresRepo.permission.getPermissionsByRoleId(roleId);

			const roleDetail: RoleDetail = {
				basicInfo: {
					...role,
				},
				permissions: permissions,
			};

			return roleDetail;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getRoleList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('role.view')])
	.validator(roleSchema.GetListRoleRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.role.getRoleList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getRoleOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const roleOptions = await postgresRepo.role.getRoleOptions();

			return roleOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateRole = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('role.edit')])
	.validator(roleSchema.UpdateRoleRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const role = await postgresRepo.role.getRoleById(payload.basicInfo.id);
			if (!role) {
				throw httpErrors.notFound({ message: t.m_role_not_found() });
			}

			if (role.name !== payload.basicInfo.name) {
				const isDuplicate = await postgresRepo.role.checkDuplicateRoleName(
					payload.basicInfo.name,
				);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'basicInfo.name',
								messages: [t.m_role_name_already_exists()],
							},
						],
					});
				}
			}

			if (payload.permissions.permissionsIds.length < 1) {
				throw httpErrors.badRequest({
					message: t.m_role_no_permission_assigned(),
				});
			}

			await db.transaction(async (tx) => {
				await postgresRepo.role.updateRoleById(
					payload.basicInfo.id,
					{
						...payload.basicInfo,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);
				await postgresRepo.rolePermission.deleteRolePermissionsByRoleId(
					payload.basicInfo.id,
					tx,
				);
				await postgresRepo.rolePermission.createRolePermissions(
					payload.basicInfo.id,
					payload.permissions.permissionsIds,
					tx,
				);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteRoleById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('role.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: roleId } }) => {
		try {
			if (systemRoleIds.includes(roleId)) {
				throw httpErrors.badRequest({
					message: t.m_role_cannot_delete_system_role(),
				});
			}

			const role = await postgresRepo.role.getRoleById(roleId);
			if (!role) {
				throw httpErrors.notFound({ message: t.m_role_not_found() });
			}

			await db.transaction(async (tx) => {
				await postgresRepo.rolePermission.deleteRolePermissionsByRoleId(roleId, tx);
				await postgresRepo.role.deleteRoleById(roleId, tx);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
