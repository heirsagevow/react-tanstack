import * as salesCommissionAgentSchema from '@/schemas/user/schema.sales-commssion-agent';
import {
	createSalesCommissionAgent,
	deleteSalesCommissionAgentById,
	getSalesCommissionAgentById,
	getSalesCommissionAgentList,
	getSalesCommissionAgentOptions,
	updateSalesCommissionAgent,
} from '@/services/user/sales-commission-agent/sales-commission-agent.service';
import { z } from 'zod';

const SalesCommissionAgentCollection = {
	name: 'Sales Commission Agent',
	parent: 'User',
	items: [
		{
			name: 'Create Sales Commission Agent',
			description: 'Create a new sales commission agent',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: salesCommissionAgentSchema.CreateSalesCommissionAgentRequest,
			serverFunction: createSalesCommissionAgent,
		},
		{
			name: 'Get Sales Commission Agent By Id',
			description: 'Get sales commission agent details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getSalesCommissionAgentById,
		},
		{
			name: 'Get Sales Commission Agent List',
			description: 'Get paginated list of sales commission agents',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: salesCommissionAgentSchema.GetListSalesCommissionAgentRequest,
			serverFunction: getSalesCommissionAgentList,
		},
		{
			name: 'Get Sales Commission Agent Options',
			description: 'Get list of sales commission agent options',
			requiresAuth: false,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getSalesCommissionAgentOptions,
		},
		{
			name: 'Update Sales Commission Agent',
			description: 'Update an existing sales commission agent',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: salesCommissionAgentSchema.UpdateSalesCommissionAgentRequest,
			serverFunction: updateSalesCommissionAgent,
		},
		{
			name: 'Delete Sales Commission Agent',
			description: 'Delete a sales commission agent by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteSalesCommissionAgentById,
		},
	],
};

export default SalesCommissionAgentCollection;
