import { z } from 'zod';
import { paginationSchema } from '..';

export const Designation = z.object({
	id: z.number().int().min(1, 'ID is required'),
	name: z.string().min(1, 'Name is required'),
	description: z.string().nullable(),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date().nullable(),
});

export type Designation = z.infer<typeof Designation>;

export const DesignationListItem = Designation.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type DesignationListItem = z.infer<typeof DesignationListItem>;

// ==============================================

export const CreateDesignationRequest = Designation.pick({
	name: true,
	description: true,
});

export type CreateDesignationRequest = z.infer<typeof CreateDesignationRequest>;

export const CreateDesignationResponse = z.object({
	designationId: z.number(),
});

export type CreateDesignationResponse = z.infer<
	typeof CreateDesignationResponse
>;

export const GetListDesignationRequest = paginationSchema.PaginationRequest;

export type GetListDesignationRequest = z.infer<
	typeof GetListDesignationRequest
>;

export const GetListDesignationResponse =
	paginationSchema.PaginationResponse.extend({
		designations: z.array(DesignationListItem),
		pagination: paginationSchema.PaginationResponse,
	});

export type GetListDesignationResponse = z.infer<
	typeof GetListDesignationResponse
>;

export const UpdateDesignationRequest = Designation.pick({
	id: true,
	name: true,
	description: true,
});

export type UpdateDesignationRequest = z.infer<typeof UpdateDesignationRequest>;
