import { z } from 'zod';

export const PaginationRequest = z.object({
	page: z.number().default(1),
	pageSize: z.number().default(10),
	search: z.string().nullable().optional(),
	sortBy: z.string().optional(),
	sortDirection: z.enum(['asc', 'desc']).default('desc').optional(),
});

export type PaginationRequest = z.infer<typeof PaginationRequest>;

export const PaginationResponse = z.object({
	totalRow: z.number(),
	totalPage: z.number(),
	page: z.number(),
	pageSize: z.number(),
	hasMore: z.boolean(),
	sortBy: z.string().optional(),
	sortDirection: z.enum(['asc', 'desc']).optional(),
});

export type PaginationResponse = z.infer<typeof PaginationResponse>;
