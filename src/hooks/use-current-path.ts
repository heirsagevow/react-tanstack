import { useMatches } from '@tanstack/react-router';

export function useCurrentPath(): string {
	const matches = useMatches();
	return matches.length > 0 ? matches[matches.length - 1].pathname : '/';
}
