import { productSubCategorySchema } from '@/schemas';
import {
	createProductSubCategory,
	deleteProductSubCategoryById,
	getProductSubCategoryById,
	getProductSubCategoryList,
	getProductSubCategoryOptions,
	updateProductSubCategory,
} from '@/services/product/sub-category/sub-category.service';
import { z } from 'zod';

const ProductSubCategoryCollection = {
	name: 'Product Sub Category',
	parent: 'Product',
	items: [
		{
			name: 'Create Product Sub Category',
			description: 'Create a new product sub category',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productSubCategorySchema.CreateProductSubCategoryRequest,
			serverFunction: createProductSubCategory,
		},
		{
			name: 'Get Product Sub Category By Id',
			description: 'Get product sub category details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getProductSubCategoryById,
		},
		{
			name: 'Get Product Sub Category List',
			description: 'Get paginated list of product sub categories',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productSubCategorySchema.GetListProductSubCategoryRequest,
			serverFunction: getProductSubCategoryList,
		},
		{
			name: 'Get Product Sub Category Options',
			description: 'Get list of product sub category options by category ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ categoryId: z.number() }),
			serverFunction: getProductSubCategoryOptions,
		},
		{
			name: 'Update Product Sub Category',
			description: 'Update an existing product sub category',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productSubCategorySchema.UpdateProductSubCategoryRequest,
			serverFunction: updateProductSubCategory,
		},
		{
			name: 'Delete Product Sub Category',
			description: 'Delete a product sub category by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteProductSubCategoryById,
		},
	],
};

export default ProductSubCategoryCollection;
