import { navSections } from '@/data/nav-main-items';
import type { NavItemType, NavSubItemType } from '@/types/navigation';

export function findActiveNavItems(path: string) {
	let activeParent: NavItemType | null = null;
	let activeChild: NavSubItemType | null = null;

	const parentWithActiveChild = navSections
		.flatMap((section) => section.items)
		.find((item) =>
			item.items?.some(
				(subItem) => path === subItem.url || path.startsWith(subItem.url),
			),
		);

	if (parentWithActiveChild) {
		activeParent = {
			...parentWithActiveChild,
			derivedUrl: parentWithActiveChild.url,
		};
		activeChild =
			parentWithActiveChild.items?.find(
				(subItem) => path === subItem.url || path.startsWith(subItem.url),
			) || null;
	} else {
		activeParent =
			navSections
				.flatMap((section) => section.items)
				.find((item) =>
					item.url === '/'
						? path === '/'
						: item.url !== '#' && path.startsWith(item.url),
				) || null;
	}

	return { activeParent, activeChild };
}

export function determineItemActiveState(
	item: NavItemType,
	currentPath: string,
): boolean {
	if (item.url !== '#' && isUrlMatch(item.url, currentPath)) {
		return true;
	}

	if (item.url === '#' && item.items) {
		return item.items.some((subItem) => isUrlMatch(subItem.url, currentPath));
	}

	return false;
}

export function isUrlMatch(itemUrl: string, currentPath: string): boolean {
	return (
		currentPath === itemUrl ||
		(itemUrl !== '/' && currentPath.startsWith(itemUrl))
	);
}
