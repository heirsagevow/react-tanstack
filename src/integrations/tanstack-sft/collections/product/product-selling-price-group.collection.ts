import { sellingPriceGroupSchema } from '@/schemas';
import { updateProductSellingPrice } from '@/services/product/product-selling-price/product-selling-price.service';
import {
	createSellingPriceGroup,
	deleteSellingPriceGroupById,
	getSellingPriceGroupById,
	getSellingPriceGroupList,
	getSellingPriceGroupOptions,
} from '@/services/product/selling-price-group/selling-price-group.service';
import { z } from 'zod';

const SellingPriceGroupCollection = {
	name: 'Selling Price Group',
	parent: 'Product',
	items: [
		{
			name: 'Create Selling Price Group',
			description: 'Create a new selling price group',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: sellingPriceGroupSchema.CreateSellingPriceGroupRequest,
			serverFunction: createSellingPriceGroup,
		},
		{
			name: 'Get Selling Price Group By Id',
			description: 'Get selling price group details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getSellingPriceGroupById,
		},
		{
			name: 'Get Selling Price Group List',
			description: 'Get paginated list of selling price groups',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: sellingPriceGroupSchema.GetListSellingPriceGroupRequest,
			serverFunction: getSellingPriceGroupList,
		},
		{
			name: 'Get Selling Price Group Options',
			description: 'Get all active selling price group options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getSellingPriceGroupOptions,
		},
		{
			name: 'Update Selling Price Group',
			description: 'Update an existing selling price group',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: sellingPriceGroupSchema.UpdateSellingPriceGroupRequest,
			serverFunction: updateProductSellingPrice,
		},
		{
			name: 'Delete Selling Price Group By Id',
			description: 'Delete a selling price group by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteSellingPriceGroupById,
		},
	],
};

export default SellingPriceGroupCollection;
