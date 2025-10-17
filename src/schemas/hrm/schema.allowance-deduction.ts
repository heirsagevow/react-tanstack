import { z } from 'zod';
import { paginationSchema } from '..';

export const AllowanceDeduction = z.object({
	id: z.number().int().min(1, 'ID is required'),
	description: z.string(),
	type: z.string().min(1, 'Type is required'),
	ammountType: z.string().min(1, 'Ammount type is required'),
	ammount: z.string().min(1, 'Ammount is required'),
	applicableDate: z.string(),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date().nullable(),
});

export type AllowanceDeduction = z.infer<typeof AllowanceDeduction>;

export const AllowanceDeductionUser = z.object({
	id: z.number().int().min(1, 'ID is required'),
	allowanceDeductionId: z
		.number()
		.int()
		.min(1, 'Allowance deduction ID is required'),
	userId: z.number().int().min(1, 'User ID is required'),
	userFirstName: z.string().nullable(),
	userLastName: z.string().nullable(),
});

export type AllowanceDeductionUser = z.infer<typeof AllowanceDeductionUser>;

export const AllowanceDeductionListItem = AllowanceDeduction.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
}).extend({
	users: z.array(AllowanceDeductionUser),
});

export type AllowanceDeductionListItem = z.infer<
	typeof AllowanceDeductionListItem
>;

export const AllowanceDeductionDetail = z.object({
	basicInfo: AllowanceDeduction,
	users: z.array(AllowanceDeductionUser),
});

export type AllowanceDeductionDetail = z.infer<typeof AllowanceDeductionDetail>;

// ==============================================

export const CreateAllowanceDeductionRequest = AllowanceDeduction.pick({
	description: true,
	type: true,
	ammountType: true,
	ammount: true,
}).extend({
	applicableDate: z.date().nullable(),
	userIds: z.array(z.number().int().min(1, 'User ID is required')),
});

export type CreateAllowanceDeductionRequest = z.infer<
	typeof CreateAllowanceDeductionRequest
>;

export const CreateAllowanceDeductionResponse = z.object({
	allowanceDeductionId: z.number(),
});

export type CreateAllowanceDeductionResponse = z.infer<
	typeof CreateAllowanceDeductionResponse
>;

export const GetListAllowanceDeductionRequest =
	paginationSchema.PaginationRequest;

export type GetListAllowanceDeductionRequest = z.infer<
	typeof GetListAllowanceDeductionRequest
>;

export const GetListAllowanceDeductionResponse =
	paginationSchema.PaginationResponse.extend({
		allowanceDeductions: z.array(AllowanceDeductionListItem),
		pagination: paginationSchema.PaginationResponse,
	});

export type GetListAllowanceDeductionResponse = z.infer<
	typeof GetListAllowanceDeductionResponse
>;

export const UpdateAllowanceDeductionRequest = AllowanceDeduction.pick({
	id: true,
	description: true,
	type: true,
	ammountType: true,
	ammount: true,
}).extend({
	applicableDate: z.date().nullable(),
	userIds: z.array(z.number().int().min(1, 'User ID is required')),
});

export type UpdateAllowanceDeductionRequest = z.infer<
	typeof UpdateAllowanceDeductionRequest
>;
