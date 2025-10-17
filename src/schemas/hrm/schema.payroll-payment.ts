import { isNumeric } from '@/lib/validator';
import { z } from 'zod';

export const PayrollPayment = z.object({
	id: z.number().int().min(1, ''),
	payrollId: z.number().int().min(1, ''),
	referenceNumber: z.string().min(1, ''),
	ammount: z.string().refine(isNumeric, { message: '' }),
	paidOn: z.date(),
	paymentMethod: z.string().min(1, ''),
	paymentAccountId: z.number().nullable(),
	paymentAccountName: z.string().nullable(),
	documentUrl: z.string().nullable(),
	cardNumber: z.string().nullable(),
	cardHolderName: z.string().nullable(),
	cardTransactionNumber: z.string().nullable(),
	cardType: z.string().nullable(),
	month: z.string().nullable(),
	year: z.string().nullable(),
	securityCode: z.string().nullable(),
	chequeNumber: z.string().nullable(),
	bankAccountNumber: z.string().nullable(),
	transactionNumber: z.string().nullable(),
	note: z.string().nullable(),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date().nullable(),
});

export type PayrollPayment = z.infer<typeof PayrollPayment>;

export const PayrollPaymentListItem = PayrollPayment.pick({
	id: true,
	payrollId: true,
	referenceNumber: true,
	ammount: true,
	paidOn: true,
	paymentMethod: true,
	paymentAccountId: true,
	paymentAccountName: true,
	note: true,
});

export type PayrollPaymentListItem = z.infer<typeof PayrollPaymentListItem>;

// ==============================================

export const CreatePayrollPaymentRequest = PayrollPayment.pick({
	payrollId: true,
	ammount: true,
	paidOn: true,
	paymentMethod: true,
	paymentAccountId: true,
	documentUrl: true,
	cardNumber: true,
	cardHolderName: true,
	cardTransactionNumber: true,
	cardType: true,
	month: true,
	year: true,
	securityCode: true,
	chequeNumber: true,
	bankAccountNumber: true,
	transactionNumber: true,
	note: true,
});

export type CreatePayrollPaymentRequest = z.infer<
	typeof CreatePayrollPaymentRequest
>;

export const UpdatePayrollPaymentRequest = CreatePayrollPaymentRequest.omit({
	payrollId: true,
}).extend({
	id: z.number().int().min(1, ''),
});

export type UpdatePayrollPaymentRequest = z.infer<
	typeof UpdatePayrollPaymentRequest
>;
