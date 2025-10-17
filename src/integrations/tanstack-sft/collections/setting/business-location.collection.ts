import { businessLocationSchema } from '@/schemas';
import {
	createBusinessLocation,
	deleteBusinessLocationById,
	getBusinessLocationById,
	getBusinessLocationList,
	getBusinessLocationOptions,
	updateBusinessLocation,
} from '@/services/setting/business-location/business-location.service';
import { z } from 'zod';

const BusinessLocationCollection = {
	name: 'Business Location',
	parent: 'Settings',
	items: [
		{
			name: 'Create Business Location',
			description: 'Create a new business location',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: businessLocationSchema.CreateBusinessLocationRequest,
			serverFunction: createBusinessLocation,
		},
		{
			name: 'Get Business Location By Id',
			description: 'Get business location details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getBusinessLocationById,
		},
		{
			name: 'Get Business Location List',
			description: 'Get paginated list of business locations',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: businessLocationSchema.GetListBusinessLocationRequest,
			serverFunction: getBusinessLocationList,
		},
		{
			name: 'Get Business Location Options',
			description: 'Get list of business location options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getBusinessLocationOptions,
		},
		{
			name: 'Update Business Location',
			description: 'Update an existing business location',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: businessLocationSchema.UpdateBusinessLocationRequest,
			serverFunction: updateBusinessLocation,
		},
		{
			name: 'Delete Business Location By Id',
			description: 'Delete a business location by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteBusinessLocationById,
		},
	],
};

export default BusinessLocationCollection;
