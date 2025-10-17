import { wrapError } from '@/lib/error';
import type { sessionSchema } from '@/schemas';
import * as permissionPostgresRepo from '../postgres/user/postgres.permission';
import * as rolePostgresRepo from '../postgres/user/postgres.role';
import * as sessionRoleRedisRepo from '../redis/redis.session-role';

const DEFAULT_TTL = 60 * 60 * 1; // 1 hour

export async function getSessionRole(roleId: number) {
	try {
		const sessionRole = await sessionRoleRedisRepo.getSessionRole(roleId);
		if (!sessionRole) {
			const role = await rolePostgresRepo.getRoleById(roleId);
			if (!role) {
				return null;
			}

			const rolePermissions =
				await permissionPostgresRepo.getPermissionsByRoleId(roleId);

			const newSessionRole: sessionSchema.SessionRole = {
				...role,
				permissions: rolePermissions.map(
					(permission) => `${permission.resource}.${permission.action}`,
				),
			};

			await sessionRoleRedisRepo.storeSessionRole(newSessionRole, DEFAULT_TTL);

			return newSessionRole;
		}

		return sessionRole;
	} catch (e) {
		throw wrapError(e, 'sessionRoleHybridRepository.getSessionRole');
	}
}
