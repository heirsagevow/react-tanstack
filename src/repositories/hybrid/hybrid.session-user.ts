import { wrapError } from '@/lib/error';
import type { sessionSchema } from '@/schemas';
import * as rolePostgresRepo from '../postgres/user/postgres.role';
import * as userPostgresRepo from '../postgres/user/postgres.user';
import * as sessionUserRedisRepo from '../redis/redis.session-user';

const DEFAULT_TTL = 60 * 60 * 1; // 1 hour

export async function getSessionUser(userId: number) {
	try {
		const sessionUser = await sessionUserRedisRepo.getSessionUser(userId);
		if (!sessionUser) {
			const user = await userPostgresRepo.getUserById(userId);
			if (!user) {
				return null;
			}

			const userRole = await rolePostgresRepo.getRoleByUserId(userId);
			if (!userRole) {
				return null;
			}

			const newSessionUser: sessionSchema.SessionUser = {
				username: user.username,
				id: user.id,
				firstName: user.firstName,
				lastName: user.lastName,
				email: user.email,
				profileImageUrl: user.profileImageUrl,
				roleId: userRole.id,
			};

			await sessionUserRedisRepo.storeSessionUser(newSessionUser, DEFAULT_TTL);

			return newSessionUser;
		}

		return sessionUser;
	} catch (e) {
		throw wrapError(e, 'sessionUserHybridRepository.getSessionUser');
	}
}
