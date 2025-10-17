import * as React from 'react';

import { useRouter } from '@tanstack/react-router';
import type { PaginationState } from '@tanstack/react-table';
import { useDebounceCallback } from 'usehooks-ts';

type UseUrlPagination = {
	key?: string;
};

export function useUrlPagination<T extends Record<string, any>>(
	{ key = '' }: UseUrlPagination,
	opts: { replace: boolean } = { replace: true },
) {
	const router = useRouter();
	const search = (router.state.resolvedLocation?.search ?? {}) as T;

	// Get initial state from URL
	const initialState = React.useMemo(
		() => ({
			page: +(search[`${key}page`] ?? 1),
			pageSize: +(search[`${key}pageSize`] ?? 10),
			sortBy: search[`${key}sortBy`],
			sortDirection: search[`${key}sortDirection`],
			search: search[`${key}search`] ?? '',
			roleId: search[`${key}roleId`] ?? null,
			category: search[`${key}category`] ?? null,
			isAllowDecimal: search[`${key}isAllowDecimal`] ?? null,
			isNotForSale: search[`${key}isNotForSale`] ?? null,
			isActive: search[`${key}isActive`] ?? null,
		}),
		[key, search],
	);

	// Handle search changes
	const handleSearch = React.useCallback(
		(event: React.ChangeEvent<HTMLInputElement>) => {
			router.navigate({
				search: (prev: any) => ({
					...prev,
					[`${key}search`]: event.target.value,
					[`${key}page`]: 1, // Reset to first page on search
				}),
				replace: opts.replace,
			} as any);
		},
		[router, key, opts.replace],
	);

	const handleDebounceSearch = useDebounceCallback(handleSearch, 300);

	// Handle pagination changes
	const handlePagination = React.useCallback(
		(
			state: PaginationState & {
				roleId?: number | null;
				category?: string | null;
				isAllowDecimal?: boolean | null;
				isNotForSale?: boolean | null;
				isActive?: boolean | null;
				sortBy?: string | null;
				sortDirection?: 'asc' | 'desc' | null;
			},
		) => {
			const searchParams: Record<string, any> = {
				[`${key}page`]: state.pageIndex + 1,
				[`${key}pageSize`]: state.pageSize,
			};

			if ('roleId' in state && state.roleId !== null) {
				searchParams[`${key}roleId`] = state.roleId;
			} else {
				delete searchParams[`${key}roleId`];
			}

			if ('category' in state && state.category !== null) {
				searchParams[`${key}category`] = state.category;
			} else {
				delete searchParams[`${key}category`];
			}

			if ('isAllowDecimal' in state && state.isAllowDecimal !== null) {
				searchParams[`${key}isAllowDecimal`] = state.isAllowDecimal;
			} else {
				delete searchParams[`${key}isAllowDecimal`];
			}

			if ('isNotForSale' in state && state.isNotForSale !== null) {
				searchParams[`${key}isNotForSale`] = state.isNotForSale;
			} else {
				delete searchParams[`${key}isNotForSale`];
			}

			if ('isActive' in state && state.isActive !== null) {
				searchParams[`${key}isActive`] = state.isActive;
			} else {
				delete searchParams[`${key}isActive`];
			}

			if ('sortBy' in state && state.sortBy !== null) {
				searchParams[`${key}sortBy`] = state.sortBy;
			} else {
				delete searchParams[`${key}sortBy`];
			}

			if ('sortDirection' in state && state.sortDirection !== null) {
				searchParams[`${key}sortDirection`] = state.sortDirection;
			} else {
				delete searchParams[`${key}sortDirection`];
			}

			router.navigate({
				search: searchParams,
				replace: opts.replace,
			} as any);
		},
		[router, key, opts.replace],
	);

	// Handle reset
	const handleReset = React.useCallback(() => {
		router.navigate({ search: undefined });
	}, [router]);

	return {
		initialState,
		onPagination: handlePagination,
		onSearch: handleDebounceSearch,
		onReset: handleReset,
	};
}
