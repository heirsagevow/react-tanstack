import { type Executor, db } from '@/integrations/drizzle/db';
import { rolePermissions } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function createRolePermissions(
	roleId: number,
	permissionIds: number[],
	createdBy: any,
	executor: Executor = db,
) {
	try {
		await executor.insert(rolePermissions).values(
			permissionIds.map((permissionId) => ({
				roleId,
				permissionId,
				createdBy,
			})),
		);
	} catch (e) {
		throw wrapError(
			e,
			'rolePermissionPostgresRepository.createRolePermissions',
		);
	}
}

export async function deleteRolePermissionsByRoleId(
	roleId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(rolePermissions)
			.where(eq(rolePermissions.roleId, roleId));
	} catch (e) {
		throw wrapError(
			e,
			'rolePermissionPostgresRepository.deleteRolePermissionsByRoleId',
		);
	}
}
