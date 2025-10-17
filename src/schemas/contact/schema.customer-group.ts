import { t } from '@/integrations/translate';
import { isNumeric, isPriceCalculationType } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const CustomerGroup = z.object({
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
	priceCalculationType: z
		.string({
			invalid_type_error: t.m_price_calculation_type_invalid_string(),
			required_error: t.m_price_calculation_type_required(),
		})
		.min(1, t.m_price_calculation_type_required())
		.refine(isPriceCalculationType, {
			message: t.m_price_calculation_type_invalid(),
		}),
	sellingPriceGroupId: z
		.number({
			invalid_type_error: t.m_selling_price_group_id_invalid_number(),
		})
		.int(t.m_selling_price_group_id_invalid_int())
		.optional()
		.nullable(),
	sellingPriceGroupName: z
		.string({
			invalid_type_error: t.m_selling_price_group_name_invalid_string(),
		})
		.optional()
		.nullable(),
	percentage: z
		.string({
			invalid_type_error: t.m_percentage_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, { message: t.m_percentage_invalid_numeric() }),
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

export type CustomerGroup = z.infer<typeof CustomerGroup>;

export const CustomerGroupListItem = CustomerGroup.pick({
	id: true,
	name: true,
	sellingPriceGroupId: true,
	sellingPriceGroupName: true,
	percentage: true,
	isActive: true,
});

export type CustomerGroupListItem = z.infer<typeof CustomerGroupListItem>;

export const CreateCustomerGroupRequest = CustomerGroup.omit({
	id: true,
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type CreateCustomerGroupRequest = z.infer<
	typeof CreateCustomerGroupRequest
>;

export const CreateCustomerGroupResponse = z.object({
	customerGroupId: z.number({
		invalid_type_error: t.m_customer_group_id_invalid_number(),
		required_error: t.m_customer_group_id_required(),
	}),
});
export type CreateCustomerGroupResponse = z.infer<
	typeof CreateCustomerGroupResponse
>;

export const GetListCustomerGroupRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z
			.boolean({
				invalid_type_error: t.m_is_active_invalid_boolean(),
			})
			.nullable()
			.optional(),
	});

export type GetListCustomerGroupRequest = z.infer<
	typeof GetListCustomerGroupRequest
>;

export const GetListCustomerGroupResponse = z.object({
	customerGroups: z.array(CustomerGroupListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListCustomerGroupResponse = z.infer<
	typeof GetListCustomerGroupResponse
>;

export const UpdateCustomerGroupRequest = CustomerGroup.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type UpdateCustomerGroupRequest = z.infer<
	typeof UpdateCustomerGroupRequest
>;

export const UpdateCustomerGroupResponse = z.object({
	customerGroupId: z.number({
		invalid_type_error: t.m_customer_group_id_invalid_number(),
		required_error: t.m_customer_group_id_required(),
	}),
});

export type UpdateCustomerGroupResponse = z.infer<
	typeof UpdateCustomerGroupResponse
>;
