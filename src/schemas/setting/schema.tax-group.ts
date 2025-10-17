import { t } from '@/integrations/translate';
import { isNumeric } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const TaxGroup = z.object({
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
	taxRate: z
		.string({
			invalid_type_error: t.m_tax_rate_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, {
			message: t.m_tax_rate_invalid_numeric(),
		}),
	taxIds: z
		.array(
			z
				.number({
					invalid_type_error: t.m_tax_id_invalid_number(),
					required_error: t.m_tax_id_required(),
				})
				.int(t.m_tax_id_invalid_int())
				.min(1, t.m_tax_id_required()),
		)
		.default([]),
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

export type TaxGroup = z.infer<typeof TaxGroup>;

export const TaxGroupListItem = TaxGroup.pick({
	id: true,
	name: true,
	taxRate: true,
}).extend({
	subTaxes: z.array(
		z.object({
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
		}),
	),
});

export type TaxGroupListItem = z.infer<typeof TaxGroupListItem>;

export const CreateTaxGroupRequest = TaxGroup.pick({
	name: true,
	taxIds: true,
});

export type CreateTaxGroupRequest = z.infer<typeof CreateTaxGroupRequest>;

export const CreateTaxGroupResponse = z.object({
	taxGroupId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreateTaxGroupResponse = z.infer<typeof CreateTaxGroupResponse>;

export const GetTaxGroupListRequest = paginationSchema.PaginationRequest;

export type GetTaxGroupListRequest = z.infer<typeof GetTaxGroupListRequest>;

export const GetTaxGroupListResponse = z.object({
	taxGroups: z.array(TaxGroupListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetTaxGroupListResponse = z.infer<typeof GetTaxGroupListResponse>;

export const UpdateTaxGroupRequest = TaxGroup.pick({
	id: true,
	name: true,
	taxIds: true,
});

export type UpdateTaxGroupRequest = z.infer<typeof UpdateTaxGroupRequest>;
