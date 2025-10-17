import crypto from 'node:crypto';
import { t } from '@/integrations/translate';
import { cfg } from '@/lib/config';
import * as httpErrors from '@/lib/http-error';
import { getClientIp, getUserAgent, parseCookies } from '@/lib/session';
import { postgresRepo, redisRepo } from '@/repositories';
import { authSchema } from '@/schemas';
import type { Session } from '@/schemas/schema.session';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { getWebRequest, setHeader } from '@tanstack/react-start/server';
import { compare } from 'bcryptjs';
import { serialize } from 'cookie';
import { z } from 'zod';

export const login = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware])
	.validator(authSchema.LoginRequest)
	.handler(async ({ data: payload }) => {
		try {
			const req = getWebRequest();

			const user = await postgresRepo.user.getUserByUsername(payload.username);
			if (!user) {
				throw httpErrors.invalidAccountError();
			}

			const isPasswordValid = await compare(payload.password, user.passwordHash);
			if (!isPasswordValid) {
				throw httpErrors.invalidAccountError();
			}

			if (!user.isActive) {
				throw httpErrors.badRequest({ message: t.m_account_inactive() });
			}

			const uniqueId = crypto.randomBytes(16).toString('hex');
			const sessionKey = redisRepo.session.createKey(user.id.toString(), uniqueId);

			const ipAddress = getClientIp(req!);
			const userAgent = getUserAgent(req!);

			const ttl = cfg.SESSION_EXPIRES_IN;
			const absoluteTTL = cfg.SESSION_ABSOLUTE_EXPIRES_IN;
			const expiresAt = new Date(Date.now() + ttl * 1000);

			const session: Session = {
				id: uniqueId,
				userId: user.id,
				ipAddress,
				userAgent,
				expiresAt,
			};

			await redisRepo.session.storeSession(sessionKey, session, ttl);

			const sessionCookie = serialize('session', sessionKey, {
				httpOnly: true,
				secure: true,
				sameSite: 'strict',
				path: '/',
				maxAge: absoluteTTL,
			});

			setHeader('Set-Cookie', [sessionCookie]);
		} catch (e: any) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const logout = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware])
	.handler(async () => {
		try {
			const req = getWebRequest();
			const cookieHeader = req?.headers.get('cookie') || '';
			const cookies = parseCookies(cookieHeader);

			const sessionKey = cookies.session;

			if (sessionKey) {
				await redisRepo.session.deleteSession(sessionKey);
			}

			const deletedSessionCookie = serialize('session', '', {
				httpOnly: true,
				secure: true,
				sameSite: 'lax',
				path: '/',
				maxAge: 0,
			});

			setHeader('Set-Cookie', [deletedSessionCookie]);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getSession = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async ({ context: { session } }) => {
		try {
			return session.user;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const forceLogoutUser = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('user.force-logout')])
	.validator(z.object({ userId: z.number().int().positive() }))
	.handler(async ({ data: { userId } }) => {
		try {
			await redisRepo.session.deleteSessionsByUserId(userId.toString());

			return {
				success: true,
				message: t.m_invalidate_user_sessions({ userId }),
			};
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const forceLogoutAllUsers = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('user.force-logout-all')])
	.handler(async () => {
		try {
			const allSessionKeys = await redisRepo.session.getAllSessionKeys();

			if (allSessionKeys.length > 0) {
				await redisRepo.session.deleteMultipleSessions(allSessionKeys);
			}

			return {
				success: true,
				message: t.m_invalidate_all_user_sessions(),
			};
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
