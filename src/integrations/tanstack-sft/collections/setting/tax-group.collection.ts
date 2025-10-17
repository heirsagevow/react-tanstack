import { taxGroupSchema } from '@/schemas';
import {
	createTaxGroup,
	deleteTaxGroup,
	getTaxGroupById,
	getTaxGroupList,
	getTaxGroupOptions,
	updateTaxGroup,
} from '@/services/setting/tax-group/tax-group.service';
import { z } from 'zod';

const TaxGroupCollection = {
	name: 'Tax Groups',
	parent: 'Settings',
	items: [
		{
			name: 'Create Tax Group',
			description: 'Create a new tax group',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: taxGroupSchema.CreateTaxGroupRequest,
			serverFunction: createTaxGroup,
		},
		{
			name: 'Get Tax Group By Id',
			description: 'Get tax group details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getTaxGroupById,
		},
		{
			name: 'Get Tax Group List',
			description: 'Get paginated list of tax groups',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: taxGroupSchema.GetTaxGroupListRequest,
			serverFunction: getTaxGroupList,
		},
		{
			name: 'Get Tax Group Options',
			description: 'Get list of tax group options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getTaxGroupOptions,
		},
		{
			name: 'Update Tax Group',
			description: 'Update an existing tax group',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: taxGroupSchema.UpdateTaxGroupRequest,
			serverFunction: updateTaxGroup,
		},
		{
			name: 'Delete Tax Group',
			description: 'Delete a tax group by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteTaxGroup,
		},
	],
};

export default TaxGroupCollection;
