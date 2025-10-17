import { redis } from '@/integrations/redis';
import { wrapError } from '@/lib/error';
import { sessionSchema } from '@/schemas';

export async function storeSession(
	key: string,
	session: sessionSchema.Session,
	ttl: number,
) {
	try {
		await redis.setEx(key, ttl, JSON.stringify(session));
	} catch (e) {
		throw wrapError(e, 'sessionRedisRepository.storeSession');
	}
}

export async function getSession(key: string) {
	try {
		const res = await redis.get(key);

		if (!res) return null;

		return sessionSchema.Session.parse(JSON.parse(res));
	} catch (e) {
		throw wrapError(e, 'sessionRedisRepository.getSession');
	}
}

export async function deleteSession(key: string) {
	try {
		await redis.del(key);
	} catch (e) {
		throw wrapError(e, 'sessionRedisRepository.deleteSession');
	}
}

export async function deleteSessionsByUserId(userId: string) {
	try {
		const keys = await redis.keys(`session:${userId}:*`);
		if (keys.length > 0) await redis.del(keys);
	} catch (e) {
		throw wrapError(e, 'sessionRedisRepository.deleteSessionsByUserId');
	}
}

export function createKey(userId: string, uniqueId: string) {
	return `session:${userId}:${uniqueId}`;
}

export function parseKey(key: string) {
	const match = key.match(/^session:(.+?):(.+)$/);
	if (!match) return null;
	const [, userId, uniqueId] = match;
	return { userId, uniqueId };
}

export async function getSessionTTL(key: string) {
	try {
		return await redis.ttl(key);
	} catch (e) {
		throw wrapError(e, 'sessionRedisRepository.getSessionTTL');
	}
}

export async function extendSessionTTL(key: string, ttl: number) {
	try {
		return await redis.expire(key, ttl);
	} catch (e) {
		throw wrapError(e, 'sessionRedisRepository.extendSessionTTL');
	}
}

export async function getAllSessionKeys() {
	try {
		return await redis.keys('session:*');
	} catch (e) {
		throw wrapError(e, 'sessionRedisRepository.getAllSessionKeys');
	}
}

export async function deleteMultipleSessions(keys: string[]) {
	try {
		if (keys.length > 0) {
			await redis.del(keys);
		}
	} catch (e) {
		throw wrapError(e, 'sessionRedisRepository.deleteMultipleSessions');
	}
}
