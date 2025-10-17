import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';

export const SellingPriceGroup = z.object({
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

export type SellingPriceGroup = z.infer<typeof SellingPriceGroup>;

export const SellingPriceGroupListItem = SellingPriceGroup.pick({
	id: true,
	name: true,
	description: true,
	isActive: true,
});

export type SellingPriceGroupListItem = z.infer<
	typeof SellingPriceGroupListItem
>;

// ==============================================

export const CreateSellingPriceGroupRequest = SellingPriceGroup.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateSellingPriceGroupRequest = z.infer<
	typeof CreateSellingPriceGroupRequest
>;

export const CreateSellingPriceGroupResponse = z.object({
	sellingPriceGroupId: z.number(),
});

export type CreateSellingPriceGroupResponse = z.infer<
	typeof CreateSellingPriceGroupResponse
>;

export const GetListSellingPriceGroupRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z
			.boolean({
				invalid_type_error: t.m_is_active_invalid_boolean(),
			})
			.nullable()
			.optional(),
	});

export type GetListSellingPriceGroupRequest = z.infer<
	typeof GetListSellingPriceGroupRequest
>;

export const GetListSellingPriceGroupResponse = z.object({
	sellingPriceGroups: z.array(SellingPriceGroupListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListSellingPriceGroupResponse = z.infer<
	typeof GetListSellingPriceGroupResponse
>;

export const UpdateSellingPriceGroupRequest = SellingPriceGroup.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateSellingPriceGroupRequest = z.infer<
	typeof UpdateSellingPriceGroupRequest
>;
