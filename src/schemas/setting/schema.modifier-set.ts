import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';

export const ModifierSet = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int?.())
		.min(1, t.m_id_required()),
	name: z
		.string({
			invalid_type_error: t.m_name_invalid_string(),
			required_error: t.m_name_required(),
		})
		.min(1, t.m_name_required()),
	modifiers: z
		.array(
			z.object({
				name: z.string({
					invalid_type_error: t.m_modifier_name_invalid_string(),
					required_error: t.m_modifier_name_required(),
				}),
				price: z.number({
					invalid_type_error: t.m_modifier_price_invalid_number(),
					required_error: t.m_modifier_price_required(),
				}),
			}),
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

export type ModifierSet = z.infer<typeof ModifierSet>;

export const ModifierSetListItem = ModifierSet.pick({
	id: true,
	name: true,
}).extend({
	products: z.array(
		z.object({
			id: z.number({
				invalid_type_error: t.m_product_id_invalid_number(),
				required_error: t.m_product_id_required(),
			}),
			name: z.string({
				invalid_type_error: t.m_product_name_invalid_string(),
				required_error: t.m_product_name_required(),
			}),
		}),
	),
});

export type ModifierSetListItem = z.infer<typeof ModifierSetListItem>;

export const CreateModifierSetRequest = ModifierSet.pick({
	name: true,
	modifiers: true,
});

export type CreateModifierSetRequest = z.infer<typeof CreateModifierSetRequest>;

export const CreateModifierSetResponse = z.object({
	modifierSetId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreateModifierSetResponse = z.infer<
	typeof CreateModifierSetResponse
>;

export const GetListModifierSetRequest = paginationSchema.PaginationRequest;

export type GetListModifierSetRequest = z.infer<
	typeof GetListModifierSetRequest
>;

export const GetListModifierSetResponse = z.object({
	modifierSets: z.array(ModifierSetListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListModifierSetResponse = z.infer<
	typeof GetListModifierSetResponse
>;

export const UpdateModifierSetRequest = CreateModifierSetRequest.extend({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type UpdateModifierSetRequest = z.infer<typeof UpdateModifierSetRequest>;

export const manageModifierProductsRequest = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	productIds: z.array(
		z
			.number({
				invalid_type_error: t.m_product_id_invalid_number(),
				required_error: t.m_product_id_required(),
			})
			.min(1, t.m_product_id_required()),
	),
});

export type manageModifierProductsRequest = z.infer<
	typeof manageModifierProductsRequest
>;
