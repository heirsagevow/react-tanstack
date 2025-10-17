import * as React from 'react';

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table';
import {
	type ColumnDef,
	type PaginationState,
	type SortingState,
	flexRender,
	getCoreRowModel,
	getSortedRowModel,
	useReactTable,
} from '@tanstack/react-table';
import {
	ArrowDownWideNarrowIcon,
	ArrowUpDownIcon,
	ArrowUpNarrowWideIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
	ChevronsLeftIcon,
	ChevronsRightIcon,
} from 'lucide-react';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '../ui/select';

interface DataTableProps<TData, TValue> {
	columns: ColumnDef<TData, TValue>[];
	data: TData[];
	className?: string;
	rowCount?: number;
	pageCount?: number;
	defaultPageSize?: number;
	initialPageIndex?: number;
	onPaginationChange?: (state: PaginationState) => void;
	onSortingChange?: (state: SortingState) => void;
	filter?: React.ReactNode;
	onUpdate?: (id: string) => void;
	onRemove?: (id: string) => void;
	onSelect?: (selectedIds: string[]) => void;
}

export function DataTable<TData, TValue>({
	columns,
	data,
	className,
	pageCount = 0,
	defaultPageSize = 10,
	initialPageIndex = 0,
	onPaginationChange,
	onSortingChange,
	filter,
	onUpdate,
	onRemove,
	onSelect,
}: DataTableProps<TData, TValue>) {
	const [sorting, setSorting] = React.useState<SortingState>([]);
	const [paginationState, setPaginationState] = React.useState<PaginationState>(
		{
			pageIndex: initialPageIndex,
			pageSize: defaultPageSize,
		},
	);
	const [rowSelection, setRowSelection] = React.useState({});

	// Handle UI state changes first
	const handlePaginationChange = React.useCallback(
		(
			updater: PaginationState | ((prev: PaginationState) => PaginationState),
		) => {
			setPaginationState((prev) => {
				const newState =
					typeof updater === 'function' ? updater(prev) : updater;
				// Notify parent component about the change
				onPaginationChange?.(newState);
				return newState;
			});
		},
		[onPaginationChange],
	);

	const handleSortingChange = React.useCallback(
		(updater: SortingState | ((prev: SortingState) => SortingState)) => {
			setSorting((prev) => {
				const newState =
					typeof updater === 'function' ? updater(prev) : updater;
				onSortingChange?.(newState);
				return newState;
			});
		},
		[onSortingChange],
	);

	const table = useReactTable({
		data,
		columns,
		pageCount,
		state: {
			sorting,
			pagination: paginationState,
			rowSelection,
		},
		meta: {
			onUpdate,
			onRemove,
		},
		manualPagination: true,
		getCoreRowModel: getCoreRowModel(),
		getSortedRowModel: getSortedRowModel(),
		onSortingChange: handleSortingChange,
		onPaginationChange: handlePaginationChange,
		onRowSelectionChange: setRowSelection,
		enableRowSelection: true,
	});

	React.useEffect(() => {
		if (onSelect) {
			const selectedIds = table
				.getSelectedRowModel()
				.rows.map((row) => (row.original as any).id);
			onSelect(selectedIds);
		}
	}, [onSelect, table]);

	return (
		<div className="space-y-3">
			{filter}

			<div className="border rounded-md">
				<Table className={className}>
					<TableHeader>
						{table.getHeaderGroups().map((headerGroup) => (
							<TableRow key={headerGroup.id}>
								<TableHead className="w-[50px]">
									<Checkbox
										checked={table.getIsAllPageRowsSelected()}
										indeterminate={table.getIsSomePageRowsSelected()}
										onCheckedChange={(value) =>
											table.toggleAllPageRowsSelected(!!value)
										}
										aria-label="Select all"
									/>
								</TableHead>
								{headerGroup.headers.map((header) => {
									return (
										<TableHead key={header.id} colSpan={header.colSpan}>
											{header.isPlaceholder ? null : (
												<div className="flex items-center gap-2">
													{flexRender(
														header.column.columnDef.header,
														header.getContext(),
													)}
													{header.column.getCanSort() && (
														<Button
															variant="ghost"
															size="sm"
															className="h-8 w-8 p-0"
															onClick={header.column.getToggleSortingHandler()}
														>
															{header.column.getIsSorted() === 'asc' ? (
																<ArrowUpNarrowWideIcon className="h-4 w-4" />
															) : header.column.getIsSorted() === 'desc' ? (
																<ArrowDownWideNarrowIcon className="h-4 w-4" />
															) : (
																<ArrowUpDownIcon className="h-4 w-4" />
															)}
														</Button>
													)}
												</div>
											)}
										</TableHead>
									);
								})}
							</TableRow>
						))}
					</TableHeader>
					<TableBody>
						{table.getRowModel().rows?.length ? (
							table.getRowModel().rows.map((row) => (
								<TableRow
									key={row.id}
									data-state={row.getIsSelected() && 'selected'}
								>
									<TableCell>
										<Checkbox
											checked={row.getIsSelected()}
											onCheckedChange={(value) => row.toggleSelected(!!value)}
											aria-label="Select row"
										/>
									</TableCell>
									{row.getVisibleCells().map((cell) => (
										<TableCell key={cell.id}>
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext(),
											)}
										</TableCell>
									))}
								</TableRow>
							))
						) : (
							<TableRow>
								<TableCell
									colSpan={columns.length + 1}
									className="h-24 text-center"
								>
									No results.
								</TableCell>
							</TableRow>
						)}
					</TableBody>
				</Table>
			</div>

			<div className="flex items-center justify-between px-2">
				<div className="flex-1 text-sm text-muted-foreground truncate max-w-[20px] md:max-w-full">
					{table.getFilteredSelectedRowModel().rows.length} of{' '}
					{table.getFilteredRowModel().rows.length} row(s) selected.
				</div>
				{pageCount > 0 && (
					<div className="flex items-center space-x-6 lg:space-x-8">
						<div className="flex items-center space-x-2">
							<p className="text-sm font-medium hidden md:flex">
								Rows per page
							</p>
							<Select
								value={paginationState.pageSize.toString()}
								onValueChange={(value) =>
									handlePaginationChange({
										...paginationState,
										pageIndex: 0,
										pageSize: Number(value),
									})
								}
							>
								<SelectTrigger className="h-8 w-[70px]">
									<SelectValue
										placeholder={paginationState.pageSize.toString()}
									/>
								</SelectTrigger>
								<SelectContent side="top">
									{[10, 20, 30, 40, 50].map((pageSize) => (
										<SelectItem key={pageSize} value={pageSize.toString()}>
											{pageSize}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
						<div className="flex w-[100px] items-center justify-center text-sm font-medium">
							Page {paginationState.pageIndex + 1} of {pageCount}
						</div>
						<div className="flex items-center space-x-2">
							<Button
								variant="outline"
								className="hidden h-8 w-8 p-0 lg:flex"
								onClick={() =>
									handlePaginationChange({
										...paginationState,
										pageIndex: 0,
									})
								}
								disabled={!table.getCanPreviousPage() || pageCount <= 1}
							>
								<span className="sr-only">Go to first page</span>
								<ChevronsLeftIcon />
							</Button>
							<Button
								variant="outline"
								className="h-8 w-8 p-0"
								onClick={() =>
									handlePaginationChange({
										...paginationState,
										pageIndex: paginationState.pageIndex - 1,
									})
								}
								disabled={!table.getCanPreviousPage() || pageCount <= 1}
							>
								<span className="sr-only">Go to previous page</span>
								<ChevronLeftIcon />
							</Button>
							<Button
								variant="outline"
								className="h-8 w-8 p-0"
								onClick={() =>
									handlePaginationChange({
										...paginationState,
										pageIndex: paginationState.pageIndex + 1,
									})
								}
								disabled={!table.getCanNextPage() || pageCount <= 1}
							>
								<span className="sr-only">Go to next page</span>
								<ChevronRightIcon />
							</Button>
							<Button
								variant="outline"
								className="hidden h-8 w-8 p-0 lg:flex"
								onClick={() =>
									handlePaginationChange({
										...paginationState,
										pageIndex: table.getPageCount() - 1,
									})
								}
								disabled={!table.getCanNextPage() || pageCount <= 1}
							>
								<span className="sr-only">Go to last page</span>
								<ChevronsRightIcon />
							</Button>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
