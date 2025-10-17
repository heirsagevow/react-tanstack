import * as customerGroupSchema from '@/schemas/contact/schema.customer-group';
import {
	createCustomerGroup,
	deleteCustomerGroupById,
	getCustomerGroupById,
	getCustomerGroupList,
	getCustomerGroupOptions,
	updateCustomerGroup,
} from '@/services/contact/customer-group/customer-group.service';
import { z } from 'zod';

const CustomerGroupCollection = {
	name: 'Customer Group',
	parent: 'Contact',
	items: [
		{
			name: 'Create Customer Group',
			description: 'Create a new customer group',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: customerGroupSchema.CreateCustomerGroupRequest,
			serverFunction: createCustomerGroup,
		},
		{
			name: 'Get Customer Group by ID',
			description: 'Get customer group details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({
				id: z.number().int().min(1),
			}),
			serverFunction: getCustomerGroupById,
		},
		{
			name: 'Get Customer Group List',
			description: 'Get paginated list of customer groups',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: customerGroupSchema.GetListCustomerGroupRequest,
			serverFunction: getCustomerGroupList,
		},
		{
			name: 'Get Customer Group Options',
			description: 'Get customer group options for dropdown/select',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({}),
			serverFunction: getCustomerGroupOptions,
		},
		{
			name: 'Update Customer Group',
			description: 'Update existing customer group',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: customerGroupSchema.UpdateCustomerGroupRequest,
			serverFunction: updateCustomerGroup,
		},
		{
			name: 'Delete Customer Group',
			description: 'Delete customer group by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({
				id: z.number().int().min(1),
			}),
			serverFunction: deleteCustomerGroupById,
		},
	],
};

export default CustomerGroupCollection;
