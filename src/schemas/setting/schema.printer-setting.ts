import { t } from '@/integrations/translate';
import {
	isPrinterCapabilityProfile,
	isPrinterConnectionType,
} from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const PrinterSetting = z.object({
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
	connectionType: z
		.string({
			invalid_type_error: t.m_connection_type_invalid_string(),
			required_error: t.m_connection_type_required(),
		})
		.refine(isPrinterConnectionType, {
			message: t.m_connection_type_invalid(),
		}),
	capabilityProfile: z
		.string({
			invalid_type_error: t.m_capability_profile_invalid_string(),
			required_error: t.m_capability_profile_required(),
		})
		.refine(isPrinterCapabilityProfile, {
			message: t.m_capability_profile_invalid(),
		}),
	charactersPerLine: z
		.number({
			invalid_type_error: t.m_characters_per_line_invalid_number(),
			required_error: t.m_characters_per_line_required(),
		})
		.int(t.m_characters_per_line_invalid_int())
		.min(1, t.m_characters_per_line_required()),
	ipAddress: z
		.string({
			invalid_type_error: t.m_ip_address_invalid_string(),
			required_error: t.m_ip_address_required(),
		})
		.min(1, t.m_ip_address_required()),
	port: z
		.number({
			invalid_type_error: t.m_port_invalid_number(),
			required_error: t.m_port_required(),
		})
		.int(t.m_port_invalid_int())
		.min(1, t.m_port_required()),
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

export type PrinterSetting = z.infer<typeof PrinterSetting>;

export const PrinterSettingListItem = PrinterSetting.pick({
	id: true,
	name: true,
	connectionType: true,
	capabilityProfile: true,
	charactersPerLine: true,
	ipAddress: true,
	port: true,
});

export type PrinterSettingListItem = z.infer<typeof PrinterSettingListItem>;

export const CreatePrinterSettingRequest = PrinterSetting.pick({
	name: true,
	connectionType: true,
	capabilityProfile: true,
	charactersPerLine: true,
	ipAddress: true,
	port: true,
});

export type CreatePrinterSettingRequest = z.infer<
	typeof CreatePrinterSettingRequest
>;

export const CreatePrinterSettingResponse = z.object({
	printerSettingId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreatePrinterSettingResponse = z.infer<
	typeof CreatePrinterSettingResponse
>;

export const GetListPrinterSettingRequest = paginationSchema.PaginationRequest;

export type GetListPrinterSettingRequest = z.infer<
	typeof GetListPrinterSettingRequest
>;

export const GetListPrinterSettingResponse = z.object({
	printerSettings: z.array(PrinterSettingListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListPrinterSettingResponse = z.infer<
	typeof GetListPrinterSettingResponse
>;

export const UpdatePrinterSettingRequest = CreatePrinterSettingRequest.extend({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type UpdatePrinterSettingRequest = z.infer<
	typeof UpdatePrinterSettingRequest
>;
