import { productBrandSchema } from '@/schemas';
import {
	createProductBrand,
	deleteProductBrandById,
	getProductBrandById,
	getProductBrandList,
	getProductBrandOptions,
	updateProductBrand,
} from '@/services/product/brand/brand.service';
import { z } from 'zod';

const ProductBrandCollection = {
	name: 'Product Brand',
	parent: 'Product',
	items: [
		{
			name: 'Create Product Brand',
			description: 'Create a new product brand',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productBrandSchema.CreateProductBrandRequest,
			serverFunction: createProductBrand,
		},
		{
			name: 'Get Product Brand By Id',
			description: 'Get product brand details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getProductBrandById,
		},
		{
			name: 'Get Product Brand List',
			description: 'Get paginated list of product brands',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productBrandSchema.GetListProductBrandRequest,
			serverFunction: getProductBrandList,
		},
		{
			name: 'Get Product Brand Options',
			description: 'Get list of product brand options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getProductBrandOptions,
		},
		{
			name: 'Update Product Brand',
			description: 'Update an existing product brand',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productBrandSchema.UpdateProductBrandRequest,
			serverFunction: updateProductBrand,
		},
		{
			name: 'Delete Product Brand',
			description: 'Delete a product brand by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteProductBrandById,
		},
	],
};

export default ProductBrandCollection;
