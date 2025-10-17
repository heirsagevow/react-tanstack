// Client-side cookie utilities
export function getCookie(name: string): string | undefined {
	if (typeof document === 'undefined') return undefined;

	const value = `; ${document.cookie}`;
	const parts = value.split(`; ${name}=`);
	if (parts.length === 2) {
		return parts.pop()?.split(';').shift();
	}
	return undefined;
}

export function setCookie(
	name: string,
	value: string,
	options?: {
		expires?: number; // days
		path?: string;
		secure?: boolean;
		sameSite?: 'strict' | 'lax' | 'none';
	},
): void {
	if (typeof document === 'undefined') return;

	let cookie = `${name}=${value}`;

	if (options?.expires) {
		const date = new Date();
		date.setTime(date.getTime() + options.expires * 24 * 60 * 60 * 1000);
		cookie += `; expires=${date.toUTCString()}`;
	}

	if (options?.path) {
		cookie += `; path=${options.path}`;
	} else {
		cookie += '; path=/';
	}

	if (options?.secure) {
		cookie += '; secure';
	}

	if (options?.sameSite) {
		cookie += `; samesite=${options.sameSite}`;
	}

	document.cookie = cookie;
}

export function removeCookie(name: string, path?: string): void {
	setCookie(name, '', {
		expires: -1,
		path: path || '/',
	});
}
