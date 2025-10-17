import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';

export const ProductCategory = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	name: z
		.string({
			invalid_type_error: t.m_name_invalid_string(),
			required_error: t.m_name_required(),
		})
		.min(1, t.m_name_required()),
	code: z
		.string({
			invalid_type_error: t.m_code_invalid_string(),
		})
		.nullable(),
	description: z
		.string({
			invalid_type_error: t.m_description_invalid_string(),
		})
		.nullable(),
	isActive: z.boolean({
		invalid_type_error: t.m_is_active_invalid_boolean(),
		required_error: t.m_is_active_required(),
	}),
	createdBy: z.string({
		invalid_type_error: t.m_created_by_invalid_string(),
		required_error: t.m_created_by_required(),
	}),
	createdAt: z.date({
		invalid_type_error: t.m_created_at_invalid_date(),
		required_error: t.m_created_at_required(),
	}),
	updatedBy: z
		.string({
			invalid_type_error: t.m_updated_by_invalid_string(),
		})
		.nullable(),
	updatedAt: z
		.date({
			invalid_type_error: t.m_updated_at_invalid_date(),
		})
		.nullable(),
});

export type ProductCategory = z.infer<typeof ProductCategory>;

export const ProductCategoryListItem = ProductCategory.pick({
	id: true,
	name: true,
	code: true,
	description: true,
	isActive: true,
});

export type ProductCategoryListItem = z.infer<typeof ProductCategoryListItem>;

// ==============================================

export const CreateProductCategoryRequest = ProductCategory.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateProductCategoryRequest = z.infer<
	typeof CreateProductCategoryRequest
>;

export const CreateProductCategoryResponse = z.object({
	productCategoryId: z.number({
		invalid_type_error: t.m_product_category_id_invalid_number(),
		required_error: t.m_product_category_id_required(),
	}),
});

export type CreateProductCategoryResponse = z.infer<
	typeof CreateProductCategoryResponse
>;

export const GetListProductCategoryRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z
			.boolean({
				invalid_type_error: t.m_is_active_invalid_boolean(),
			})
			.nullable()
			.optional(),
	});

export type GetListProductCategoryRequest = z.infer<
	typeof GetListProductCategoryRequest
>;

export const GetListProductCategoryResponse = z.object({
	productCategories: z.array(ProductCategoryListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListProductCategoryResponse = z.infer<
	typeof GetListProductCategoryResponse
>;

export const UpdateProductCategoryRequest = ProductCategory.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateProductCategoryRequest = z.infer<
	typeof UpdateProductCategoryRequest
>;
