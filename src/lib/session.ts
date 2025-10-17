export function parseCookies(cookieHeader: string): Record<string, string> {
	return cookieHeader
		.split(';')
		.reduce((acc: Record<string, string>, cookie) => {
			const [name, ...rest] = cookie.trim().split('=');
			if (!name || !rest.length) return acc;
			acc[name] = decodeURIComponent(rest.join('='));
			return acc;
		}, {});
}

export function getClientIp(req: Request) {
	return (
		req.headers.get('x-forwarded-for') ||
		req.headers.get('x-real-ip') ||
		req.headers.get('cf-connecting-ip') || // Cloudflare
		'unknown'
	);
}

export function getUserAgent(req: Request) {
	return req.headers.get('user-agent') || 'unknown';
}
