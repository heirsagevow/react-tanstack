import * as contactSchema from '@/schemas/contact/schema.contact';
import {
	createCustomer,
	deleteCustomerById,
	getCustomerById,
	getCustomerList,
	updateCustomer,
} from '@/services/contact/customer/customer.service';
import { z } from 'zod';

const CustomerCollection = {
	name: 'Customer',
	parent: 'Contact',
	items: [
		{
			name: 'Create Customer',
			description: 'Create a new customer',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: contactSchema.CreateContactRequest,
			serverFunction: createCustomer,
		},
		{
			name: 'Get Customer by ID',
			description: 'Get customer details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({
				id: z.number().int().min(1),
			}),
			serverFunction: getCustomerById,
		},
		{
			name: 'Get Customer List',
			description: 'Get paginated list of customers',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: contactSchema.GetListContactRequest,
			serverFunction: getCustomerList,
		},
		{
			name: 'Update Customer',
			description: 'Update existing customer',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: contactSchema.UpdateContactRequest,
			serverFunction: updateCustomer,
		},
		{
			name: 'Delete Customer',
			description: 'Delete customer by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({
				id: z.number().int().min(1),
			}),
			serverFunction: deleteCustomerById,
		},
	],
};

export default CustomerCollection;
