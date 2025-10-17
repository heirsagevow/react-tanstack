import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';

export const ProductSubCategory = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	categoryId: z
		.number({
			invalid_type_error: t.m_product_category_id_invalid_number(),
			required_error: t.m_product_category_id_required(),
		})
		.int(t.m_product_category_id_invalid_number())
		.min(1, t.m_product_category_id_required()),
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

export type ProductSubCategory = z.infer<typeof ProductSubCategory>;

export const ProductSubCategoryListItem = ProductSubCategory.pick({
	id: true,
	categoryId: true,
	name: true,
	code: true,
	description: true,
	isActive: true,
}).extend({
	categoryName: z.string().nullable(),
});

export type ProductSubCategoryListItem = z.infer<
	typeof ProductSubCategoryListItem
>;

// ==============================================

export const CreateProductSubCategoryRequest = ProductSubCategory.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateProductSubCategoryRequest = z.infer<
	typeof CreateProductSubCategoryRequest
>;

export const CreateProductSubCategoryResponse = z.object({
	productSubCategoryId: z.number({
		invalid_type_error: t.m_product_sub_category_id_invalid_number(),
		required_error: t.m_product_sub_category_id_required(),
	}),
});

export type CreateProductSubCategoryResponse = z.infer<
	typeof CreateProductSubCategoryResponse
>;

export const UpdateProductSubCategoryRequest = ProductSubCategory.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateProductSubCategoryRequest = z.infer<
	typeof UpdateProductSubCategoryRequest
>;

export const GetListProductSubCategoryRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z
			.boolean({
				invalid_type_error: t.m_is_active_invalid_boolean(),
			})
			.nullable()
			.optional(),
		categoryId: z
			.number({
				invalid_type_error: t.m_product_category_id_invalid_number(),
			})
			.int(t.m_product_category_id_invalid_number())
			.nullable()
			.optional(),
	});

export type GetListProductSubCategoryRequest = z.infer<
	typeof GetListProductSubCategoryRequest
>;

export const GetListProductSubCategoryResponse = z.object({
	productSubCategories: z.array(ProductSubCategoryListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListProductSubCategoryResponse = z.infer<
	typeof GetListProductSubCategoryResponse
>;
