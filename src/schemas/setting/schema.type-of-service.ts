import { t } from '@/integrations/translate';
import { isNumeric, isPackingChargeType } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const TypeOfService = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_default_barcode_setting_id_invalid_int())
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
	locationPriceGroups: z.array(
		z.object({
			locationId: z
				.number({
					invalid_type_error: t.m_location_id_invalid_number(),
					required_error: t.m_location_id_required(),
				})
				.int(t.m_location_id_invalid_int())
				.min(1, t.m_location_id_required()),
			priceGroupId: z
				.number({
					invalid_type_error: t.m_price_group_id_invalid_number(),
					required_error: t.m_price_group_id_required(),
				})
				.int(t.m_price_group_id_invalid_int())
				.min(1, t.m_price_group_id_required()),
		}),
	),
	packingChargeType: z
		.string({
			invalid_type_error: t.m_packing_charge_type_invalid_string(),
		})
		.nullable()
		.refine(isPackingChargeType, {
			message: t.m_packing_charge_type_invalid(),
		}),
	packingChargeValue: z
		.string({
			invalid_type_error: t.m_packing_charge_value_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, {
			message: t.m_packing_charge_value_invalid_numeric(),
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

export type TypeOfService = z.infer<typeof TypeOfService>;

export const TypeOfServiceListItem = TypeOfService.pick({
	id: true,
	name: true,
	description: true,
	packingChargeType: true,
	packingChargeValue: true,
});

export type TypeOfServiceListItem = z.infer<typeof TypeOfServiceListItem>;

export const CreateTypeOfServiceRequest = TypeOfService.pick({
	name: true,
	description: true,
	locationPriceGroups: true,
	packingChargeType: true,
	packingChargeValue: true,
});

export type CreateTypeOfServiceRequest = z.infer<
	typeof CreateTypeOfServiceRequest
>;

export const CreateTypeOfServiceResponse = z.object({
	typeOfServiceId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_default_barcode_setting_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreateTypeOfServiceResponse = z.infer<
	typeof CreateTypeOfServiceResponse
>;

export const GetListTypeOfServiceRequest = paginationSchema.PaginationRequest;

export type GetListTypeOfServiceRequest = z.infer<
	typeof GetListTypeOfServiceRequest
>;

export const GetListTypeOfServiceResponse = z.object({
	typeOfServices: z.array(TypeOfServiceListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListTypeOfServiceResponse = z.infer<
	typeof GetListTypeOfServiceResponse
>;

export const UpdateTypeOfServiceRequest = CreateTypeOfServiceRequest.extend({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_default_barcode_setting_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type UpdateTypeOfServiceRequest = z.infer<
	typeof UpdateTypeOfServiceRequest
>;
