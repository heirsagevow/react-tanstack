import type { LucideIcon } from 'lucide-react';

export type NavItemType = {
	title: string;
	url: string;
	derivedUrl?: string;
	icon: LucideIcon;
	description?: string;
	isActive?: boolean;
	items?: NavSubItemType[];
};

export type NavSubItemType = {
	title: string;
	url: string;
	description?: string;
	isActive?: boolean;
};

export type Nav = {
	id: string;
	title: string;
	items: NavItemType[];
};
