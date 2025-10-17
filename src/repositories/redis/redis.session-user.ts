import { redis } from '@/integrations/redis';
import { wrapError } from '@/lib/error';
import { sessionSchema } from '@/schemas';

export async function storeSessionUser(
	sessionUser: sessionSchema.SessionUser,
	ttl: number,
) {
	try {
		const key = createKey(sessionUser.id);
		await redis.setEx(key, ttl, JSON.stringify(sessionUser));
	} catch (e) {
		throw wrapError(e, 'sessionUserRedisRepository.storeSessionUser');
	}
}

export async function getSessionUser(userId: number) {
	try {
		const key = createKey(userId);
		const res = await redis.get(key);

		if (!res) return null;

		return sessionSchema.SessionUser.parse(JSON.parse(res));
	} catch (e) {
		throw wrapError(e, 'sessionUserRedisRepository.getSessionUser');
	}
}

function createKey(userId: number) {
	return `session-user:${userId}`;
}
