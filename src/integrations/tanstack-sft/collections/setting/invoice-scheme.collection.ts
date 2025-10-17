import { invoiceSchemeSchema } from '@/schemas';
import {
	createInvoiceScheme,
	deleteInvoiceSchemeById,
	getDefaultInvoiceScheme,
	getInvoiceSchemeById,
	getInvoiceSchemeList,
	getInvoiceSchemeOptions,
	updateInvoiceScheme,
} from '@/services/setting/invoice-scheme/invoice-scheme.service';
import { z } from 'zod';

const InvoiceSchemeCollection = {
	name: 'Invoice Scheme',
	parent: 'Settings',
	items: [
		{
			name: 'Create Invoice Scheme',
			description: 'Create a new invoice scheme',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: invoiceSchemeSchema.CreateInvoiceSchemeRequest,
			serverFunction: createInvoiceScheme,
		},
		{
			name: 'Get Invoice Scheme By Id',
			description: 'Get invoice scheme details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getInvoiceSchemeById,
		},
		{
			name: 'Get Invoice Scheme List',
			description: 'Get paginated list of invoice schemes',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: invoiceSchemeSchema.GetListInvoiceSchemesRequest,
			serverFunction: getInvoiceSchemeList,
		},
		{
			name: 'Get Invoice Scheme Options',
			description: 'Get list of invoice scheme options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getInvoiceSchemeOptions,
		},
		{
			name: 'Update Invoice Scheme',
			description: 'Update an existing invoice scheme',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: invoiceSchemeSchema.UpdateInvoiceSchemeRequest,
			serverFunction: updateInvoiceScheme,
		},
		{
			name: 'Delete Invoice Scheme',
			description: 'Delete a invoice scheme by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteInvoiceSchemeById,
		},
		{
			name: 'Get Default Invoice Scheme',
			description: 'Get the default invoice scheme',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getDefaultInvoiceScheme,
		},
	],
};

export default InvoiceSchemeCollection;
