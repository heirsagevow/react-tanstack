import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';

export const ProductVariant = z.object({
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

export type ProductVariant = z.infer<typeof ProductVariant>;

export const ProductVariantListItem = ProductVariant.pick({
	id: true,
	name: true,
	isActive: true,
}).extend({
	values: z.array(z.string()),
});

export type ProductVariantListItem = z.infer<typeof ProductVariantListItem>;

export const ProductVariantBasicInfo = ProductVariant.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type ProductVariantBasicInfo = z.infer<typeof ProductVariantBasicInfo>;

export const ProductVariantValue = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	productVariantId: z
		.number({
			invalid_type_error: t.m_product_variant_id_invalid_number(),
			required_error: t.m_product_variant_id_required(),
		})
		.int(t.m_product_variant_id_invalid_number())
		.min(1, t.m_product_variant_id_required()),
	value: z
		.string({
			invalid_type_error: t.m_value_invalid_string(),
			required_error: t.m_value_required(),
		})
		.min(1, t.m_value_required()),
	createdBy: z.string({
		invalid_type_error: t.m_created_by_invalid_string(),
		required_error: t.m_created_by_required(),
	}),
	createdAt: z.date({
		invalid_type_error: t.m_created_at_invalid_date(),
		required_error: t.m_created_at_required(),
	}),
});

export type ProductVariantValue = z.infer<typeof ProductVariantValue>;

export const ProductVariantDetail = z.object({
	basicInfo: ProductVariant,
	values: z.array(ProductVariantValue),
});

export type ProductVariantDetail = z.infer<typeof ProductVariantDetail>;

// ==============================================

export const CreateProductVariantBasicInfoRequest = ProductVariant.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateProductVariantBasicInfoRequest = z.infer<
	typeof CreateProductVariantBasicInfoRequest
>;

export const CreateProductVariantRequest = z.object({
	basicInfo: CreateProductVariantBasicInfoRequest,
	values: z.array(ProductVariantValue.pick({ value: true })),
});

export type CreateProductVariantRequest = z.infer<
	typeof CreateProductVariantRequest
>;

export const CreateProductVariantResponse = z.object({
	productVariantId: z.number({
		invalid_type_error: t.m_product_variant_id_invalid_number(),
		required_error: t.m_product_variant_id_required(),
	}),
});

export type CreateProductVariantResponse = z.infer<
	typeof CreateProductVariantResponse
>;

export const UpdateProductVariantBasicInfoRequest = ProductVariant.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateProductVariantBasicInfoRequest = z.infer<
	typeof UpdateProductVariantBasicInfoRequest
>;

export const UpdateProductVariantRequest = z.object({
	basicInfo: UpdateProductVariantBasicInfoRequest,
	values: z.array(
		ProductVariantValue.pick({ value: true }).extend({ id: z.number().int() }),
	),
});

export type UpdateProductVariantRequest = z.infer<
	typeof UpdateProductVariantRequest
>;

export const GetListProductVariantRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z
			.boolean({
				invalid_type_error: t.m_is_active_invalid_boolean(),
			})
			.nullable()
			.optional(),
	});

export type GetListProductVariantRequest = z.infer<
	typeof GetListProductVariantRequest
>;

export const GetProductVariantListResponse = z.object({
	productVariants: z.array(ProductVariantListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetProductVariantListResponse = z.infer<
	typeof GetProductVariantListResponse
>;
