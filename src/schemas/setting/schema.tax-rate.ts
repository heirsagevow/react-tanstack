import { t } from '@/integrations/translate';
import { isNumeric } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const TaxRate = z.object({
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
	rate: z
		.string({
			invalid_type_error: t.m_rate_invalid_string(),
		})
		.refine(isNumeric, {
			message: t.m_rate_invalid_numeric(),
		}),
	forTaxGroupOnly: z
		.boolean({
			invalid_type_error: t.m_for_tax_group_only_invalid_boolean(),
			required_error: t.m_for_tax_group_only_required(),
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

export type TaxRate = z.infer<typeof TaxRate>;

export const TaxRateListItem = TaxRate.pick({
	id: true,
	name: true,
	rate: true,
	forTaxGroupOnly: true,
});

export type TaxRateListItem = z.infer<typeof TaxRateListItem>;

export const CreateTaxRateRequest = TaxRate.pick({
	name: true,
	rate: true,
	forTaxGroupOnly: true,
});

export type CreateTaxRateRequest = z.infer<typeof CreateTaxRateRequest>;

export const CreateTaxRateResponse = z.object({
	taxRateId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreateTaxRateResponse = z.infer<typeof CreateTaxRateResponse>;

export const GetListTaxRateRequest = paginationSchema.PaginationRequest;

export type GetListTaxRateRequest = z.infer<typeof GetListTaxRateRequest>;

export const GetListTaxRateResponse = z.object({
	taxRates: z.array(TaxRateListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListTaxRateResponse = z.infer<typeof GetListTaxRateResponse>;

export const UpdateTaxRateRequest = CreateTaxRateRequest.extend({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type UpdateTaxRateRequest = z.infer<typeof UpdateTaxRateRequest>;
