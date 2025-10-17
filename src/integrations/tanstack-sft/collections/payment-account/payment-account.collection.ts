import { paymentAccountSchema } from '@/schemas';
import {
	createPaymentAccount,
	deletePaymentAccountById,
	getPaymentAccountById,
	getPaymentAccountList,
	getPaymentAccountOptions,
	updatePaymentAccount,
} from '@/services/payment-account/payment-account.service';
import { z } from 'zod';

const PaymentAccountCollection = {
	name: 'Payment Account',
	items: [
		{
			name: 'Create Payment Account',
			description: 'Create a new payment account',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: paymentAccountSchema.CreatePaymentAccountRequest,
			serverFunction: createPaymentAccount,
		},
		{
			name: 'Get Payment Account By Id',
			description: 'Get payment account details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getPaymentAccountById,
		},
		{
			name: 'Get Payment Account List',
			description: 'Get paginated list of payment accounts',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: paymentAccountSchema.GetListPaymentAccountRequest,
			serverFunction: getPaymentAccountList,
		},
		{
			name: 'Get Payment Account Options',
			description: 'Get list of payment account options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getPaymentAccountOptions,
		},
		{
			name: 'Update Payment Account',
			description: 'Update an existing payment account',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: paymentAccountSchema.UpdatePaymentAccountRequest,
			serverFunction: updatePaymentAccount,
		},
		{
			name: 'Delete Payment Account',
			description: 'Delete a payment account by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deletePaymentAccountById,
		},
	],
};

export default PaymentAccountCollection;
