import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';

export const BarcodeSetting = z.object({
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
	settings: z.record(z.any()),
	isDefault: z.boolean({
		invalid_type_error: t.m_is_default_invalid_boolean(),
		required_error: t.m_is_default_required(),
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

export type BarcodeSetting = z.infer<typeof BarcodeSetting>;

export const BarcodeSettingListItem = BarcodeSetting.pick({
	id: true,
	name: true,
	description: true,
	isDefault: true,
});

export type BarcodeSettingListItem = z.infer<typeof BarcodeSettingListItem>;

export const CreateBarcodeSettingRequest = BarcodeSetting.pick({
	name: true,
	description: true,
	settings: true,
	isDefault: true,
});

export type CreateBarcodeSettingRequest = z.infer<
	typeof CreateBarcodeSettingRequest
>;

export const CreateBarcodeSettingResponse = z.object({
	barcodeSettingId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_default_barcode_setting_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreateBarcodeSettingResponse = z.infer<
	typeof CreateBarcodeSettingResponse
>;

export const GetListBarcodeSettingRequest = paginationSchema.PaginationRequest;

export type GetListBarcodeSettingRequest = z.infer<
	typeof GetListBarcodeSettingRequest
>;

export const GetListBarcodeSettingResponse = z.object({
	barcodeSettings: z.array(BarcodeSettingListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListBarcodeSettingResponse = z.infer<
	typeof GetListBarcodeSettingResponse
>;

export const UpdateBarcodeSettingRequest = CreateBarcodeSettingRequest.extend({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_default_barcode_setting_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type UpdateBarcodeSettingRequest = z.infer<
	typeof UpdateBarcodeSettingRequest
>;
