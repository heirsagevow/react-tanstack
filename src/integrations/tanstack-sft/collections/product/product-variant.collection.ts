import { productVariantSchema } from '@/schemas';
import {
	createProductVariant,
	deleteProductVariantById,
	getProductVariantById,
	getProductVariantList,
	getProductVariantOptions,
	updateProductVariant,
} from '@/services/product/variant/variant.service';
import { z } from 'zod';

const ProductVariantCollection = {
	name: 'Product Variant',
	parent: 'Product',
	items: [
		{
			name: 'Create Product Variant',
			description: 'Create a new product variant with values',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productVariantSchema.CreateProductVariantRequest,
			serverFunction: createProductVariant,
		},
		{
			name: 'Get Product Variant By Id',
			description: 'Get product variant details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getProductVariantById,
		},
		{
			name: 'Get Product Variant List',
			description: 'Get paginated list of product variants',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productVariantSchema.GetListProductVariantRequest,
			serverFunction: getProductVariantList,
		},
		{
			name: 'Get Product Variant Options',
			description: 'Get list of product variant options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getProductVariantOptions,
		},
		{
			name: 'Update Product Variant',
			description: 'Update an existing product variant',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productVariantSchema.UpdateProductVariantRequest,
			serverFunction: updateProductVariant,
		},
		{
			name: 'Delete Product Variant',
			description: 'Delete a product variant by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteProductVariantById,
		},
	],
};

export default ProductVariantCollection;
