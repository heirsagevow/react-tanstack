import { findActiveNavItems } from '@/lib/navigation';
import { useMatches } from '@tanstack/react-router';
import React from 'react';

export function useActiveNavigation() {
	const matches = useMatches();
	const currentPath =
		matches.length > 0 ? matches[matches.length - 1].pathname : '/';

	const { activeParent, activeChild } = React.useMemo(() => {
		return findActiveNavItems(currentPath);
	}, [currentPath]);

	return { activeParent, activeChild };
}
