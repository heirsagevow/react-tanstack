import { paymentAccountTypeSchema } from '@/schemas';
import {
	createPaymentAccountType,
	deletePaymentAccountTypeById,
	getPaymentAccountTypeById,
	getPaymentAccountTypeList,
	getPaymentAccountTypeOptions,
	updatePaymentAccountType,
} from '@/services/payment-account/payment-account-type/payment-account-type.service';
import { z } from 'zod';

const PaymentAccountTypeCollection = {
	name: 'Payment Account Type',
	parent: 'Payment Account',
	items: [
		{
			name: 'Create Payment Account Type',
			description: 'Create a new payment account type',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: paymentAccountTypeSchema.CreatePaymentAccountTypeRequest,
			serverFunction: createPaymentAccountType,
		},
		{
			name: 'Get Payment Account Type By Id',
			description: 'Get payment account type details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getPaymentAccountTypeById,
		},
		{
			name: 'Get Payment Account Type List',
			description: 'Get paginated list of payment account types',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: paymentAccountTypeSchema.GetListPaymentAccountTypeRequest,
			serverFunction: getPaymentAccountTypeList,
		},
		{
			name: 'Get Payment Account Type Options',
			description: 'Get list of payment account type options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getPaymentAccountTypeOptions,
		},
		{
			name: 'Update Payment Account Type',
			description: 'Update an existing payment account type',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: paymentAccountTypeSchema.UpdatePaymentAccountTypeRequest,
			serverFunction: updatePaymentAccountType,
		},
		{
			name: 'Delete Payment Account Type',
			description: 'Delete a payment account type by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deletePaymentAccountTypeById,
		},
	],
};

export default PaymentAccountTypeCollection;
