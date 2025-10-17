import { AsyncLocalStorage } from 'node:async_hooks';
import {
	type Locale,
	baseLocale,
	extractLocaleFromRequest,
	extractLocaleFromStrategies,
	getLocale,
	overwriteGetLocale,
	paraglideMiddleware,
	t,
} from '@/integrations/translate';
import { cfg } from '@/lib/config';
import * as httpErrors from '@/lib/http-error';
import { getClientIp, getUserAgent, parseCookies } from '@/lib/session';
import { hybridRepo, redisRepo } from '@/repositories';
import { createIsomorphicFn, createMiddleware } from '@tanstack/react-start';
import { getWebRequest } from '@tanstack/react-start/server';

const SESSION_TTL_THRESHOLD_SECONDS = 180;

export const SessionProtection = createMiddleware({
	type: 'function',
}).server(async ({ next }) => {
	try {
		const req = getWebRequest();
		const cookieHeader = req?.headers.get('cookie') || '';
		const cookies = parseCookies(cookieHeader);

		const sessionKey = cookies.session;
		if (!sessionKey) {
			throw httpErrors.unauthorized({ message: t.m_please_login_again() });
		}

		const parsedKey = redisRepo.session.parseKey(sessionKey);
		if (!parsedKey) {
			throw httpErrors.unauthorized({
				message: t.m_invalid_session(),
			});
		}

		let session = await redisRepo.session.getSession(sessionKey);
		const sessionTTL = await redisRepo.session.getSessionTTL(sessionKey);
		const newTTL = cfg.SESSION_EXPIRES_IN;

		if (
			session &&
			sessionTTL < SESSION_TTL_THRESHOLD_SECONDS &&
			Date.now() + newTTL * 1000 <= new Date(session.expiresAt).getTime()
		) {
			await redisRepo.session.extendSessionTTL(sessionKey, newTTL);
		}

		if (!session) {
			const { userId, uniqueId } = parsedKey;
			const ipAddress = getClientIp(req!);
			const userAgent = getUserAgent(req!);
			const expiresAt = new Date(Date.now() + newTTL * 1000);

			session = {
				id: uniqueId,
				userId: Number(userId),
				ipAddress,
				userAgent,
				expiresAt,
			};

			await redisRepo.session.storeSession(sessionKey, session, newTTL);
		}

		const sessionUser = await hybridRepo.sessionUserHybridRepo.getSessionUser(
			session.userId,
		);
		if (!sessionUser) {
			throw httpErrors.internalServerError({
				errors: Error(t.m_user_not_found()),
			});
		}

		const sessionRole = await hybridRepo.sessionRoleHybridRepo.getSessionRole(
			sessionUser?.roleId,
		);
		if (!sessionRole) {
			throw httpErrors.internalServerError({
				errors: Error(t.m_user_not_found()),
			});
		}

		sessionUser.role = sessionRole;
		session.user = sessionUser;

		return next({
			context: {
				session,
			},
		});
	} catch (e: any) {
		throw httpErrors.internalServerError({ errors: e });
	}
});

export const PBAC = (attribute: string) =>
	createMiddleware({ type: 'function' })
		.middleware([SessionProtection])
		.server(async ({ next, context: { session } }) => {
			try {
				if (!session.user?.role?.permissions.includes(attribute)) {
					throw httpErrors.forbidden({
						message: t.m_resource_permission_denied(),
					});
				}

				return next();
			} catch (e: any) {
				throw httpErrors.internalServerError({ errors: e });
			}
		});

export const localeMiddleware = createMiddleware({ type: 'function' })
	.client(async ({ next }) => {
		const standardLocale = await resolveLocale();

		let currentUrl = '';
		if (typeof window !== 'undefined' && window.location) {
			currentUrl = window.location.href;
		}

		const locale = currentUrl
			? (extractLocaleFromStrategies(currentUrl) ?? standardLocale)
			: standardLocale;

		return next({
			sendContext: {
				locale,
			},
		});
	})
	.server(({ context: { locale }, next }) => {
		const storage = new AsyncLocalStorage<Locale>();
		overwriteGetLocale(() => storage.getStore() ?? baseLocale);

		return storage.run(locale, next);
	});

export const resolveLocale = createIsomorphicFn()
	.client(getLocale)
	.server(() => {
		const request = getWebRequest();

		if (!request) {
			return baseLocale;
		}

		return new Promise<Locale>((resolve) => {
			paraglideMiddleware(request, ({ locale }) => {
				resolve(locale);
			});

			resolve(extractLocaleFromRequest(request));
		});
	});
