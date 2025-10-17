import { PaginationRequest } from '@/schemas/schema.pagination';
import type { PaginationState, SortingState } from '@tanstack/react-table';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { z } from 'zod';
import { useUrlPagination } from './use-pagination';

type ExtractFilterFields<T extends z.ZodType> = Omit<
	z.infer<T>,
	keyof z.infer<typeof PaginationRequest>
>;

interface UseDataTableProps<T extends z.ZodType> {
	search: z.infer<T>;
	totalRows: number;
	defaultPageSize?: number;
}

interface UseDataTableReturn<T extends z.ZodType> {
	paginationState: PaginationState;
	filterState: ExtractFilterFields<T>;
	searchState: string;
	sortingState: SortingState;
	pageCount: number;
	selectedIds: string[];
	handlePaginationChange: (newState: PaginationState) => void;
	handleFilterChange: (newFilters: ExtractFilterFields<T>) => void;
	handleSearchChange: (value: string) => void;
	handleSortingChange: (newState: SortingState) => void;
	handleSelect: (ids: string[]) => void;
}

export function useDataTable<T extends z.ZodType>({
	search,
	totalRows,
	defaultPageSize = 10,
}: UseDataTableProps<T>): UseDataTableReturn<T> {
	// UI state
	const [paginationState, setPaginationState] = useState<PaginationState>({
		pageIndex: (search.page ?? 1) - 1,
		pageSize: search.pageSize ?? defaultPageSize,
	});

	const [filterState, setFilterState] = useState<ExtractFilterFields<T>>(() => {
		const paginationKeys = Object.keys(PaginationRequest.shape);
		return Object.entries(search).reduce(
			(acc, [key, value]) => {
				if (!paginationKeys.includes(key)) {
					(acc as Record<string, any>)[key] = value ?? null;
				}
				return acc;
			},
			{} as ExtractFilterFields<T>,
		);
	});

	const [searchState, setSearchState] = useState(search.search ?? '');
	const [sortingState, setSortingState] = useState<SortingState>(
		search.sortBy
			? [
					{
						id: search.sortBy,
						desc: search.sortDirection === 'desc',
					},
				]
			: [],
	);
	const [selectedIds, setSelectedIds] = useState<string[]>([]);

	// URL state management
	const { onPagination, onSearch } = useUrlPagination<T>({}, { replace: true });

	const pageCount = useMemo(
		() => Math.ceil(totalRows / paginationState.pageSize),
		[totalRows, paginationState.pageSize],
	);

	// Handle pagination changes
	const handlePaginationChange = useCallback(
		(newState: PaginationState) => {
			setPaginationState(newState);
			onPagination({
				...filterState,
				pageIndex: newState.pageIndex,
				pageSize: newState.pageSize,
				sortBy: sortingState[0]?.id,
				sortDirection: sortingState[0]?.desc ? 'desc' : 'asc',
			} as z.infer<T>);
		},
		[onPagination, filterState, sortingState],
	);

	// Handle filter changes
	const handleFilterChange = useCallback(
		(newFilters: ExtractFilterFields<T>) => {
			setFilterState(newFilters);
			onPagination({
				...newFilters,
				pageIndex: paginationState.pageIndex,
				pageSize: paginationState.pageSize,
				sortBy: sortingState[0]?.id,
				sortDirection: sortingState[0]?.desc ? 'desc' : 'asc',
			} as z.infer<T>);
		},
		[onPagination, paginationState, sortingState],
	);

	// Handle search changes
	const handleSearchChange = useCallback(
		(value: string) => {
			setSearchState(value);
			onSearch({ target: { value: value || undefined } } as any);
		},
		[onSearch],
	);

	// Handle sorting changes
	const handleSortingChange = useCallback(
		(newState: SortingState) => {
			setSortingState(newState);
			onPagination({
				...filterState,
				pageIndex: paginationState.pageIndex,
				pageSize: paginationState.pageSize,
				sortBy: newState[0]?.id,
				sortDirection: newState[0]?.desc ? 'desc' : 'asc',
			} as z.infer<T>);
		},
		[onPagination, paginationState, filterState],
	);

	// Handle select changes
	const handleSelect = useCallback((ids: string[]) => {
		setSelectedIds(ids);
	}, []);

	// Handle page count changes and ensure pagination state is always valid
	useEffect(() => {
		const currentPage = paginationState.pageIndex;
		const maxPage = Math.max(0, pageCount - 1);

		if (currentPage > maxPage) {
			handlePaginationChange({
				...paginationState,
				pageIndex: maxPage,
			});
		}
	}, [pageCount, paginationState, handlePaginationChange]);

	return {
		paginationState,
		filterState,
		searchState,
		sortingState,
		pageCount,
		selectedIds,
		handlePaginationChange,
		handleFilterChange,
		handleSearchChange,
		handleSortingChange,
		handleSelect,
	};
}
