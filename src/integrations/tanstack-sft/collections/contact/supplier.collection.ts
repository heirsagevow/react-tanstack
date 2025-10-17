import * as contactSchema from '@/schemas/contact/schema.contact';
import {
	createSupplier,
	deleteSupplierById,
	getSupplierById,
	getSupplierList,
	updateSupplier,
} from '@/services/contact/supplier/supplier.service';
import { z } from 'zod';

const SupplierCollection = {
	name: 'Supplier',
	parent: 'Contact',
	items: [
		{
			name: 'Create Supplier',
			description: 'Create a new supplier',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: contactSchema.CreateContactRequest,
			serverFunction: createSupplier,
		},
		{
			name: 'Get Supplier by ID',
			description: 'Get supplier details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({
				id: z.number().int().min(1),
			}),
			serverFunction: getSupplierById,
		},
		{
			name: 'Get Supplier List',
			description: 'Get paginated list of suppliers',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: contactSchema.GetListContactRequest,
			serverFunction: getSupplierList,
		},
		{
			name: 'Update Supplier',
			description: 'Update existing supplier',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: contactSchema.UpdateContactRequest,
			serverFunction: updateSupplier,
		},
		{
			name: 'Delete Supplier',
			description: 'Delete supplier by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({
				id: z.number().int().min(1),
			}),
			serverFunction: deleteSupplierById,
		},
	],
};

export default SupplierCollection;
