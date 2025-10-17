import { m } from './paraglide/messages';
import {
	type Locale,
	baseLocale,
	extractLocaleFromRequest,
	getLocale,
	isLocale,
	locales,
	overwriteGetLocale,
	strategy,
} from './paraglide/runtime';
import { paraglideMiddleware } from './paraglide/server';

function extractLocale(url: string): Locale | undefined {
	const urlObj = new URL(url, 'http://dummy.com');
	const pathSegments = urlObj.pathname.split('/').filter(Boolean);
	if (pathSegments.length > 0) {
		const potentialLocale = pathSegments[0];
		if (isLocale(potentialLocale)) {
			return potentialLocale;
		}
	}
}

function getRouterBasepath(pathname?: string): string | undefined {
	const extractedLocale = extractLocale(pathname ?? '/');
	return strategy.includes('url') && extractedLocale
		? `/${extractedLocale}`
		: undefined;
}

function extractLocaleFromStrategies(url: string): Locale | undefined {
	for (const stg of strategy) {
		if (stg === 'url') {
			const locale = extractLocaleFromUrl(url);
			if (locale) return locale;
		}
	}
}

function extractLocaleFromUrl(url: string): Locale | undefined {
	const urlObj = new URL(url, 'http://dummy.com');
	const pathSegments = urlObj.pathname.split('/').filter(Boolean);
	if (pathSegments.length > 0) {
		const potentialLocale = pathSegments[0];
		if (isLocale(potentialLocale)) {
			return potentialLocale;
		}
	}
}

export {
	m as t,
	type Locale,
	baseLocale,
	extractLocaleFromRequest,
	getLocale,
	isLocale,
	strategy,
	locales,
	overwriteGetLocale,
	paraglideMiddleware,
	extractLocale,
	getRouterBasepath,
	extractLocaleFromStrategies,
	extractLocaleFromUrl,
};
