import { t } from '@/integrations/translate';
import { isIso8601Duration } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const ProductWarranty = z.object({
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
	duration: z
		.string({
			invalid_type_error: t.m_duration_invalid_string(),
			required_error: t.m_duration_required(),
		})
		.refine(isIso8601Duration, {
			message: t.m_duration_invalid_format(),
		}),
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

export type ProductWarranty = z.infer<typeof ProductWarranty>;

export const ProductWarrantyListItem = ProductWarranty.pick({
	id: true,
	name: true,
	duration: true,
	description: true,
	isActive: true,
});

export type ProductWarrantyListItem = z.infer<typeof ProductWarrantyListItem>;

// ==============================================

export const CreateProductWarrantyRequest = ProductWarranty.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateProductWarrantyRequest = z.infer<
	typeof CreateProductWarrantyRequest
>;

export const CreateProductWarrantyResponse = z.object({
	productWarrantyId: z.number({
		invalid_type_error: t.m_product_warranty_id_invalid_number(),
		required_error: t.m_product_warranty_id_required(),
	}),
});

export type CreateProductWarrantyResponse = z.infer<
	typeof CreateProductWarrantyResponse
>;

export const GetListProductWarrantyRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z
			.boolean({
				invalid_type_error: t.m_is_active_invalid_boolean(),
			})
			.nullable()
			.optional(),
	});

export type GetListProductWarrantyRequest = z.infer<
	typeof GetListProductWarrantyRequest
>;

export const GetListProductWarrantyResponse = z.object({
	productWarranties: z.array(ProductWarrantyListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListProductWarrantyResponse = z.infer<
	typeof GetListProductWarrantyResponse
>;

export const UpdateProductWarrantyRequest = ProductWarranty.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateProductWarrantyRequest = z.infer<
	typeof UpdateProductWarrantyRequest
>;
