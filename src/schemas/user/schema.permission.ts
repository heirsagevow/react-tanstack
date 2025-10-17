import { z } from 'zod';
import { paginationSchema } from '..';

export const Permission = z.object({
	id: z.number().int().min(1),
	resource: z.string().min(1),
	action: z.string().min(1),
	label: z.string().min(1),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date(),
});

export const PermissionListItem = Permission.pick({
	id: true,
	resource: true,
	action: true,
	label: true,
});

export type PermissionListItem = z.infer<typeof PermissionListItem>;

// ==============================================

export const GetListPermissionRequest =
	paginationSchema.PaginationRequest.extend({
		group: z.string().nullable().optional(),
	});

export type GetListPermissionRequest = z.infer<typeof GetListPermissionRequest>;
