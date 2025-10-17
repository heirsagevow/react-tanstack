import { t } from '@/integrations/translate';
import { isInvoiceSchemeFormat } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const InvoiceScheme = z.object({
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
	format: z
		.string({
			invalid_type_error: t.m_format_invalid_string(),
			required_error: t.m_format_required(),
		})
		.refine(isInvoiceSchemeFormat, {
			message: t.m_format_invalid(),
		}),
	prefix: z.string({
		invalid_type_error: t.m_prefix_invalid_string(),
	}),
	startFrom: z
		.number({
			invalid_type_error: t.m_start_from_invalid_number(),
		})
		.default(0),
	numberOfDigits: z
		.number({
			invalid_type_error: t.m_number_of_digits_invalid_number(),
		})
		.default(4),
	isDefault: z
		.boolean({
			invalid_type_error: t.m_is_default_invalid_boolean(),
			required_error: t.m_is_default_required(),
		})
		.default(false),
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

export type InvoiceScheme = z.infer<typeof InvoiceScheme>;

export const InvoiceSchemeListItem = InvoiceScheme.pick({
	id: true,
	name: true,
	prefix: true,
	startFrom: true,
	numberOfDigits: true,
	isDefault: true,
});

export type InvoiceSchemeListItem = z.infer<typeof InvoiceSchemeListItem>;

export const CreateInvoiceSchemeRequest = InvoiceScheme.pick({
	name: true,
	format: true,
	prefix: true,
	startFrom: true,
	numberOfDigits: true,
	isDefault: true,
});

export type CreateInvoiceSchemeRequest = z.infer<
	typeof CreateInvoiceSchemeRequest
>;

export const CreateInvoiceSchemeResponse = z.object({
	invoiceSchemeId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreateInvoiceSchemeResponse = z.infer<
	typeof CreateInvoiceSchemeResponse
>;

export const GetListInvoiceSchemesRequest = paginationSchema.PaginationRequest;

export type GetListInvoiceSchemesRequest = z.infer<
	typeof GetListInvoiceSchemesRequest
>;

export const GetListInvoiceSchemesResponse = z.object({
	invoiceSchemes: z.array(InvoiceSchemeListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListInvoiceSchemesResponse = z.infer<
	typeof GetListInvoiceSchemesResponse
>;

export const UpdateInvoiceSchemeRequest = CreateInvoiceSchemeRequest.extend({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type UpdateInvoiceSchemeRequest = z.infer<
	typeof UpdateInvoiceSchemeRequest
>;
