import { productWarrantySchema } from '@/schemas';
import {
	createProductWarranty,
	deleteProductWarrantyById,
	getProductWarrantyById,
	getProductWarrantyList,
	getProductWarrantyOptions,
	updateProductWarranty,
} from '@/services/product/warranty/warranty.service';
import { z } from 'zod';

const ProductWarrantyCollection = {
	name: 'Product Warranty',
	parent: 'Product',
	items: [
		{
			name: 'Create Product Warranty',
			description: 'Create a new product warranty',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productWarrantySchema.CreateProductWarrantyRequest,
			serverFunction: createProductWarranty,
		},
		{
			name: 'Get Product Warranty By Id',
			description: 'Get product warranty details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getProductWarrantyById,
		},
		{
			name: 'Get Product Warranty List',
			description: 'Get paginated list of product warranties',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productWarrantySchema.GetListProductWarrantyRequest,
			serverFunction: getProductWarrantyList,
		},
		{
			name: 'Get Product Warranty Options',
			description: 'Get list of product warranty options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getProductWarrantyOptions,
		},
		{
			name: 'Update Product Warranty',
			description: 'Update an existing product warranty',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productWarrantySchema.UpdateProductWarrantyRequest,
			serverFunction: updateProductWarranty,
		},
		{
			name: 'Delete Product Warranty',
			description: 'Delete a product warranty by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteProductWarrantyById,
		},
	],
};

export default ProductWarrantyCollection;
