import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';

export const Department = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	name: z.string().min(1, 'Name is required'),
	code: z.string().nullable(),
	description: z.string().nullable(),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date().nullable(),
});

export type Department = z.infer<typeof Department>;

export const DepartmentListItem = Department.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type DepartmentListItem = z.infer<typeof DepartmentListItem>;

// ==============================================

export const CreateDepartmentRequest = Department.pick({
	name: true,
	code: true,
	description: true,
});

export type CreateDepartmentRequest = z.infer<typeof CreateDepartmentRequest>;

export const CreateDepartmentResponse = z.object({
	departmentId: z.number(),
});

export type CreateDepartmentResponse = z.infer<typeof CreateDepartmentResponse>;

export const GetListDepartmentRequest = paginationSchema.PaginationRequest;

export type GetListDepartmentRequest = z.infer<typeof GetListDepartmentRequest>;

export const GetListDepartmentResponse =
	paginationSchema.PaginationResponse.extend({
		departments: z.array(DepartmentListItem),
		pagination: paginationSchema.PaginationResponse,
	});

export type GetListDepartmentResponse = z.infer<
	typeof GetListDepartmentResponse
>;

export const UpdateDepartmentRequest = Department.pick({
	id: true,
	name: true,
	code: true,
	description: true,
});

export type UpdateDepartmentRequest = z.infer<typeof UpdateDepartmentRequest>;
