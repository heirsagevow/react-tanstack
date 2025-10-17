import { redis } from '@/integrations/redis';
import { wrapError } from '@/lib/error';
import { sessionSchema } from '@/schemas';

export async function storeSessionRole(
	sessionRole: sessionSchema.SessionRole,
	ttl: number,
) {
	try {
		const key = createKey(sessionRole.id);
		await redis.setEx(key, ttl, JSON.stringify(sessionRole));
	} catch (e) {
		throw wrapError(e, 'sessionRoleRedisRepository.storeSessionRole');
	}
}

export async function getSessionRole(roleId: number) {
	try {
		const key = createKey(roleId);
		const res = await redis.get(key);

		if (!res) return null;

		return sessionSchema.SessionRole.parse(JSON.parse(res));
	} catch (e) {
		throw wrapError(e, 'sessionRoleRedisRepository.getSessionRole');
	}
}

function createKey(roleId: number) {
	return `session-role:${roleId}`;
}
