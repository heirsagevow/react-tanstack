import { isNumeric } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const Payroll = z.object({
	id: z.number().int().min(1, ''),
	userId: z.number().int().min(1, ''),
	referenceNumber: z.string().min(1, ''),
	period: z.string().min(1, ''),
	totalWorkDuration: z.string().refine(isNumeric, { message: '' }),
	durationUnit: z.string().min(1, ''),
	amountPerUnitDuration: z.string().refine(isNumeric, { message: '' }),
	total: z.string().refine(isNumeric, { message: '' }),
	grossAmount: z.string().refine(isNumeric, { message: '' }),
	paymentStatus: z.string().min(1, ''),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date().nullable(),
});

export type Payroll = z.infer<typeof Payroll>;

export const PayrollListItem = Payroll.pick({
	id: true,
	userId: true,
	referenceNumber: true,
	period: true,
	total: true,
	grossAmount: true,
	paymentStatus: true,
}).extend({
	userFirstName: z.string().nullable(),
	userLastName: z.string().nullable(),
	userDepartmentId: z.number().int().nullable(),
	userDepartmentName: z.string().nullable(),
	userDesignationId: z.number().int().nullable(),
	userDesignationName: z.string().nullable(),
});

export type PayrollListItem = z.infer<typeof PayrollListItem>;

export const PayrollAllowance = z.object({
	id: z.number().int().min(1, ''),
	payrollId: z.number().int().min(1, ''),
	allowanceId: z.number().nullable(),
	allowance: z.string().nullable(),
	amountType: z.string().min(1, ''),
	percentage: z.string().refine(isNumeric, { message: '' }),
	ammount: z.string().refine(isNumeric, { message: '' }),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date().nullable(),
});

export type PayrollAllowance = z.infer<typeof PayrollAllowance>;

export const PayrollDeduction = z.object({
	id: z.number().int().min(1, ''),
	payrollId: z.number().int().min(1, ''),
	deductionId: z.number().nullable(),
	deduction: z.string().nullable(),
	amountType: z.string().min(1, ''),
	percentage: z.string().refine(isNumeric, { message: '' }),
	ammount: z.string().refine(isNumeric, { message: '' }),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date().nullable(),
});

export type PayrollDeduction = z.infer<typeof PayrollDeduction>;

export const PayrollDetail = z.object({
	basicInfo: Payroll,
	allowances: z.array(PayrollAllowance),
	deductions: z.array(PayrollDeduction),
});

export type PayrollDetail = z.infer<typeof PayrollDetail>;

// ==============================================

export const CreatePayrollBasicInfoRequest = Payroll.pick({
	period: true,
	totalWorkDuration: true,
	durationUnit: true,
	amountPerUnitDuration: true,
	total: true,
	grossAmount: true,
});

export type CreatePayrollBasicInfoRequest = z.infer<
	typeof CreatePayrollBasicInfoRequest
>;

export const CreatePayrollAllowanceRequest = PayrollAllowance.pick({
	allowanceId: true,
	allowance: true,
	amountType: true,
	percentage: true,
	ammount: true,
});

export type CreatePayrollAllowanceRequest = z.infer<
	typeof CreatePayrollAllowanceRequest
>;

export const CreatePayrollDeductionRequest = PayrollDeduction.pick({
	deductionId: true,
	deduction: true,
	amountType: true,
	percentage: true,
	ammount: true,
});

export type CreatePayrollDeductionRequest = z.infer<
	typeof CreatePayrollDeductionRequest
>;

export const CreatePayrollRequest = z.object({
	basicInfo: CreatePayrollBasicInfoRequest,
	allowances: z.array(CreatePayrollAllowanceRequest),
	deductions: z.array(CreatePayrollDeductionRequest),
});

export type CreatePayrollRequest = z.infer<typeof CreatePayrollRequest>;

export const CreatePayrollResponse = z.object({
	payrollId: z.number().int().min(1, ''),
});

export type CreatePayrollResponse = z.infer<typeof CreatePayrollResponse>;

export const GetListPayrollRequest = paginationSchema.PaginationRequest.extend({
	userId: z.number().nullable().optional(),
	departmentId: z.number().nullable().optional(),
	designationId: z.number().nullable().optional(),
	period: z.string().nullable().optional(),
	paymentStatus: z.string().nullable().optional(),
});

export type GetListPayrollRequest = z.infer<typeof GetListPayrollRequest>;

export const UpdateUserRequest = z.object({
	basicInfo: CreatePayrollBasicInfoRequest.omit({
		period: true,
	}),
	allowances: z.array(CreatePayrollAllowanceRequest),
	deductions: z.array(CreatePayrollDeductionRequest),
});

export type UpdateUserRequest = z.infer<typeof UpdateUserRequest>;
