import { t } from '@/integrations/translate';
import { isNumeric } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const ProductUnit = z.object({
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
	shortName: z
		.string({
			invalid_type_error: t.m_short_name_invalid_string(),
		})
		.nullable(),
	isAllowDecimal: z.boolean({
		invalid_type_error: t.m_is_allow_decimal_invalid_boolean(),
		required_error: t.m_is_allow_decimal_required(),
	}),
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

export type ProductUnit = z.infer<typeof ProductUnit>;

export const ProductUnitListItem = ProductUnit.pick({
	id: true,
	name: true,
	shortName: true,
	isAllowDecimal: true,
	isActive: true,
});

export type ProductUnitListItem = z.infer<typeof ProductUnitListItem>;

export const ProductUnitRelation = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	unitId: z
		.number({
			invalid_type_error: t.m_unit_id_invalid_number(),
			required_error: t.m_unit_id_required(),
		})
		.int(t.m_unit_id_invalid_int())
		.min(1, t.m_unit_id_required()),
	unitQuantity: z
		.string({
			invalid_type_error: t.m_unit_quentity_invalid_string(),
			required_error: t.m_unit_quentity_required(),
		})
		.refine(isNumeric, { message: t.m_unit_quentity_invalid_numeric() }),
	relatedUnitId: z
		.number({
			invalid_type_error: t.m_related_unit_id_invalid_number(),
			required_error: t.m_related_unit_id_required(),
		})
		.int(t.m_related_unit_id_invalid_int())
		.min(1, t.m_related_unit_id_required()),
	relatedUnitName: z
		.string({
			invalid_type_error: t.m_related_unit_name_invalid_string(),
		})
		.nullable(),
	relatedUnitShortName: z
		.string({
			invalid_type_error: t.m_related_unit_short_name_invalid_string(),
		})
		.nullable(),
	relatedUnitQuantity: z
		.string({
			invalid_type_error: t.m_related_unit_quantity_invalid_string(),
			required_error: t.m_related_unit_quantity_required(),
		})
		.refine(isNumeric, { message: t.m_related_unit_quantity_invalid_numeric() }),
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

export type ProductUnitRelation = z.infer<typeof ProductUnitRelation>;

export const ProductUnitDetail = z.object({
	basicInfo: ProductUnit,
	relations: z.array(ProductUnitRelation),
});

export type ProductUnitDetail = z.infer<typeof ProductUnitDetail>;

// ==============================================

export const CreateProductUnitBasicInfoRequest = ProductUnit.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateProductUnitBasicInfoRequest = z.infer<
	typeof CreateProductUnitBasicInfoRequest
>;

export const CreateProductUnitRelationRequest = ProductUnitRelation.omit({
	id: true,
	relatedUnitName: true,
	relatedUnitShortName: true,
	unitId: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateProductUnitRelationRequest = z.infer<
	typeof CreateProductUnitRelationRequest
>;

export const CreateProductUnitRequest = z.object({
	basicInfo: CreateProductUnitBasicInfoRequest,
	relations: z.array(CreateProductUnitRelationRequest),
});

export type CreateProductUnitRequest = z.infer<typeof CreateProductUnitRequest>;

export const CreateProductUnitResponse = z.object({
	productUnitId: z.number({
		invalid_type_error: t.m_product_unit_id_invalid_number(),
	}),
});

export type CreateProductUnitResponse = z.infer<
	typeof CreateProductUnitResponse
>;

export const GetListProductUnitRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z
			.boolean({
				invalid_type_error: t.m_is_active_invalid_boolean(),
			})
			.nullable()
			.optional(),
		isAllowDecimal: z
			.boolean({
				invalid_type_error: t.m_is_allow_decimal_invalid_boolean(),
			})
			.nullable()
			.optional(),
	});

export type GetListProductUnitRequest = z.infer<
	typeof GetListProductUnitRequest
>;

export const GetListProductUnitResponse = z.object({
	productUnits: z.array(ProductUnitListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListProductUnitResponse = z.infer<
	typeof GetListProductUnitResponse
>;

export const UpdateProductUnitBasicInfoRequest = ProductUnit.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateProductUnitBasicInfoRequest = z.infer<
	typeof UpdateProductUnitBasicInfoRequest
>;

export const UpdateProductUnitRelationRequest = ProductUnitRelation.omit({
	id: true,
	unitId: true,
	relatedUnitName: true,
	relatedUnitShortName: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
}).extend({
	id: z.number().int(),
});

export type UpdateProductUnitRelationRequest = z.infer<
	typeof UpdateProductUnitRelationRequest
>;

export const UpdateProductUnitRequest = z.object({
	basicInfo: UpdateProductUnitBasicInfoRequest,
	relations: z.array(UpdateProductUnitRelationRequest),
});

export type UpdateProductUnitRequest = z.infer<typeof UpdateProductUnitRequest>;
