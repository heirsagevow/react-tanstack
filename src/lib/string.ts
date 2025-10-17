export function capitalizeWords(str: string): string {
	return str
		.split(' ')
		.map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
		.join(' ');
}

export function toCamelCase(str: string): string {
	return str
		.toLowerCase()
		.replace(/[^a-zA-Z0-9]+(.)/g, (_, char) => char.toUpperCase());
}

export function toKebabCase(str: string): string {
	return str
		.toLowerCase()
		.replace(/[^a-zA-Z0-9]+/g, '-')
		.replace(/([A-Z])/g, '-$1')
		.replace(/^-+|-+$/g, '');
}

export function toSnakeCase(str: string): string {
	return str
		.toLowerCase()
		.replace(/[^a-zA-Z0-9]+/g, '_')
		.replace(/([A-Z])/g, '_$1')
		.replace(/^_+|_+$/g, '');
}

export function toPascalCase(str: string): string {
	return str
		.toLowerCase()
		.replace(/[^a-zA-Z0-9]+(.)/g, (_, char) => char.toUpperCase())
		.replace(/^./, (str) => str.toUpperCase());
}

export function toSentenceCase(str: string): string {
	return str.charAt(0).toUpperCase() + str.slice(1);
}

export function isoDurationToText(iso: string | null): string {
	if (!iso || !iso.startsWith('P')) return '';

	const match = iso.match(/P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)D)?/);
	if (!match) return '';

	const years = Number.parseInt(match[1] || '0', 10);
	const months = Number.parseInt(match[2] || '0', 10);
	const days = Number.parseInt(match[3] || '0', 10);

	const parts: string[] = [];
	if (years > 0) parts.push(`${years} Year${years > 1 ? 's' : ''}`);
	if (months > 0) parts.push(`${months} Month${months > 1 ? 's' : ''}`);
	if (days > 0) parts.push(`${days} Day${days > 1 ? 's' : ''}`);

	if (parts.length === 0) return '0 days';

	return parts.join(' ');
}
