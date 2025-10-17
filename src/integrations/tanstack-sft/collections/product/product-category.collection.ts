import { productCategorySchema } from '@/schemas';
import {
	createProductCategory,
	deleteProductCategoryById,
	getProductCategoryById,
	getProductCategoryList,
	getProductCategoryOptions,
	updateProductCategory,
} from '@/services/product/category/category.service';
import { z } from 'zod';

const ProductCategoryCollection = {
	name: 'Product Category',
	parent: 'Product',
	items: [
		{
			name: 'Create Product Category',
			description: 'Create a new product category',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productCategorySchema.CreateProductCategoryRequest,
			serverFunction: createProductCategory,
		},
		{
			name: 'Get Product Category By Id',
			description: 'Get product category details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getProductCategoryById,
		},
		{
			name: 'Get Product Category List',
			description: 'Get paginated list of product categories',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productCategorySchema.GetListProductCategoryRequest,
			serverFunction: getProductCategoryList,
		},
		{
			name: 'Get Product Category Options',
			description: 'Get list of product category options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getProductCategoryOptions,
		},
		{
			name: 'Update Product Category',
			description: 'Update an existing product category',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productCategorySchema.UpdateProductCategoryRequest,
			serverFunction: updateProductCategory,
		},
		{
			name: 'Delete Product Category',
			description: 'Delete a product category by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteProductCategoryById,
		},
	],
};

export default ProductCategoryCollection;
