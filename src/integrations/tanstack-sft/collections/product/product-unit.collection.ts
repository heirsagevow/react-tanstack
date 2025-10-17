import { productUnitSchema } from '@/schemas';
import {
	createProductUnit,
	deleteProductUnitById,
	getProductUnitById,
	getProductUnitList,
	getProductUnitOptions,
	getProductUnitRelationOptions,
	updateProductUnit,
} from '@/services/product/unit/unit.service';
import { z } from 'zod';

const ProductUnitCollection = {
	name: 'Product Unit',
	parent: 'Product',
	items: [
		{
			name: 'Create Product Unit',
			description: 'Create a new product unit',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productUnitSchema.CreateProductUnitRequest,
			serverFunction: createProductUnit,
		},
		{
			name: 'Get Product Unit By ID ',
			description: 'Get product unit details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getProductUnitById,
		},
		{
			name: 'Get Product Unit List',
			description: 'Get paginated list of product units',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productUnitSchema.GetListProductUnitRequest,
			serverFunction: getProductUnitList,
		},
		{
			name: 'Get Product Unit Options',
			description: 'Get list of product unit options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getProductUnitOptions,
		},
		{
			name: 'Get Product Unit Relation Options',
			description: 'Get list of product unit relation options by unit ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ unitId: z.number() }),
			serverFunction: getProductUnitRelationOptions,
		},
		{
			name: 'Update Product Unit',
			description: 'Update an existing product unit',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: productUnitSchema.UpdateProductUnitRequest,
			serverFunction: updateProductUnit,
		},
		{
			name: 'Delete Product Unit',
			description: 'Delete a product unit by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteProductUnitById,
		},
	],
};

export default ProductUnitCollection;
