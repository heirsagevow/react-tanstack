import { typeOfServiceSchema } from '@/schemas';
import {
	createTypeOfService,
	deleteTypeOfService,
	getTypeOfServiceById,
	getTypeOfServiceList,
	getTypeOfServiceOptions,
	updateTypeOfService,
} from '@/services/setting/type-of-service/type-of-service.service';
import { z } from 'zod';

const TypeOfServiceCollection = {
	name: 'Type of Service',
	parent: 'Settings',
	items: [
		{
			name: 'Create Type of Service',
			description: 'Create a new type of service',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: typeOfServiceSchema.CreateTypeOfServiceRequest,
			serverFunction: createTypeOfService,
		},
		{
			name: 'Get Type of Service By Id',
			description: 'Get type of service details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getTypeOfServiceById,
		},
		{
			name: 'Get Type of Service List',
			description: 'Get paginated list of type of services',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: typeOfServiceSchema.GetListTypeOfServiceRequest,
			serverFunction: getTypeOfServiceList,
		},
		{
			name: 'Get Type of Service Options',
			description: 'Get list of type of service options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getTypeOfServiceOptions,
		},
		{
			name: 'Update Type of Service',
			description: 'Update an existing type of service',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: typeOfServiceSchema.UpdateTypeOfServiceRequest,
			serverFunction: updateTypeOfService,
		},
		{
			name: 'Delete Type of Service',
			description: 'Delete a type of service by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteTypeOfService,
		},
	],
};

export default TypeOfServiceCollection;
