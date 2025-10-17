import { invoiceLayoutSchema } from '@/schemas';
import {
	createInvoiceLayout,
	deleteInvoiceLayoutById,
	getInvoiceLayoutById,
	getInvoiceLayoutList,
	getInvoiceLayoutOptions,
	updateInvoiceLayout,
} from '@/services/setting/invoice-layout/invoice-layout.service';
import { z } from 'zod';

const InvoiceLayoutCollection = {
	name: 'Invoice Layout',
	parent: 'Settings',
	items: [
		{
			name: 'Create Invoice Layout',
			description: 'Create a new invoice layout',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'form-data' as const,
			dataSchema: invoiceLayoutSchema.CreateInvoiceLayoutRequest,
			serverFunction: createInvoiceLayout,
		},
		{
			name: 'Get Invoice Layout By Id',
			description: 'Get invoice layout details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getInvoiceLayoutById,
		},
		{
			name: 'Get Invoice Layout List',
			description: 'Get paginated list of invoice layouts',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: invoiceLayoutSchema.GetListInvoiceLayoutRequest,
			serverFunction: getInvoiceLayoutList,
		},
		{
			name: 'Get Invoice Layout Options',
			description: 'Get list of invoice layout options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getInvoiceLayoutOptions,
		},
		{
			name: 'Update Invoice Layout',
			description: 'Update an existing invoice layout',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'form-data' as const,
			dataSchema: invoiceLayoutSchema.UpdateInvoiceLayoutRequest,
			serverFunction: updateInvoiceLayout,
		},
		{
			name: 'Delete Invoice Layout',
			description: 'Delete a invoice layout by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteInvoiceLayoutById,
		},
	],
};

export default InvoiceLayoutCollection;
