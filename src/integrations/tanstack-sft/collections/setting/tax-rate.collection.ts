import { taxRateSchema } from '@/schemas';
import {
	createTaxRate,
	deleteTaxRate,
	getTaxRateById,
	getTaxRateList,
	getTaxRateOptions,
	updateTaxRate,
} from '@/services/setting/tax-rate/tax-rate.service';
import { z } from 'zod';

const TaxRateCollection = {
	name: 'Tax Rate',
	parent: 'Settings',
	items: [
		{
			name: 'Create Tax Rate',
			description: 'Create a new tax rate',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: taxRateSchema.CreateTaxRateRequest,
			serverFunction: createTaxRate,
		},
		{
			name: 'Get Tax Rate By Id',
			description: 'Get tax rate details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getTaxRateById,
		},
		{
			name: 'Get Tax Rate List',
			description: 'Get paginated list of tax rates',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: taxRateSchema.GetListTaxRateRequest,
			serverFunction: getTaxRateList,
		},
		{
			name: 'Get Tax Rate Options',
			description: 'Get list of tax rate options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getTaxRateOptions,
		},
		{
			name: 'Update Tax Rate',
			description: 'Update an existing tax rate',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: taxRateSchema.UpdateTaxRateRequest,
			serverFunction: updateTaxRate,
		},
		{
			name: 'Delete Tax Rate',
			description: 'Delete a tax rate by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteTaxRate,
		},
	],
};

export default TaxRateCollection;
