import { type Executor, db } from '@/integrations/drizzle/db';
import { userRoles } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function createUserRole(userRole: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(userRoles)
			.values(userRole)
			.returning({ id: userRoles.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'userRolePostgresRepository.createUserRole');
	}
}

export async function updateByUserId(
	userRole: { userId: number; roleId: number; createdBy: number },
	executor: Executor = db,
) {
	try {
		await executor
			.update(userRoles)
			.set({
				roleId: userRole.roleId,
			})
			.where(eq(userRoles.userId, userRole.userId));
	} catch (e) {
		throw wrapError(e, 'userRolePostgresRepository.updateByUserId');
	}
}

export async function deleteUserRolesByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(userRoles).where(eq(userRoles.userId, userId));
	} catch (e) {
		throw wrapError(e, 'userRolePostgresRepository.deleteUserRolesByUserId');
	}
}
