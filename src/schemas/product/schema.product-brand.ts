import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';

export const ProductBrand = z.object({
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

export type ProductBrand = z.infer<typeof ProductBrand>;

export const ProductBrandListItem = ProductBrand.pick({
	id: true,
	name: true,
	description: true,
	isActive: true,
});

export type ProductBrandListItem = z.infer<typeof ProductBrandListItem>;

// ==============================================

export const CreateProductBrandRequest = ProductBrand.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateProductBrandRequest = z.infer<
	typeof CreateProductBrandRequest
>;

export const CreateProductBrandResponse = z.object({
	productBrandId: z.number({
		invalid_type_error: t.m_product_brand_id_invalid_number(),
		required_error: t.m_product_brand_id_required(),
	}),
});

export type CreateProductBrandResponse = z.infer<
	typeof CreateProductBrandResponse
>;

export const GetListProductBrandRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z
			.boolean({
				invalid_type_error: t.m_is_active_invalid_boolean(),
			})
			.nullable()
			.optional(),
	});

export type GetListProductBrandRequest = z.infer<
	typeof GetListProductBrandRequest
>;

export const GetListProductBrandResponse = z.object({
	productBrands: z.array(ProductBrandListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListProductBrandResponse = z.infer<
	typeof GetListProductBrandResponse
>;

export const UpdateProductBrandRequest = ProductBrand.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateProductBrandRequest = z.infer<
	typeof UpdateProductBrandRequest
>;
