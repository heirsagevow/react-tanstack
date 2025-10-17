import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';

export const PaymentAccountType = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	parentAccountTypeId: z
		.number({
			invalid_type_error: t.m_parent_account_type_id_invalid_number(),
		})
		.int(t.m_parent_account_type_id_invalid_int())
		.nullable(),
	parentAccountTypeName: z
		.string({
			invalid_type_error: t.m_parent_account_type_name_invalid_string(),
		})
		.nullable(),
	name: z
		.string({
			invalid_type_error: t.m_name_invalid_string(),
			required_error: t.m_name_required(),
		})
		.min(1, t.m_name_required()),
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

export type PaymentAccountType = z.infer<typeof PaymentAccountType>;

export const PaymentAccountTypeListItem = PaymentAccountType.pick({
	id: true,
	parentAccountTypeId: true,
	parentAccountTypeName: true,
	name: true,
	isActive: true,
});

export type PaymentAccountTypeListItem = z.infer<
	typeof PaymentAccountTypeListItem
>;

// ==============================================

export const CreatePaymentAccountTypeRequest = PaymentAccountType.pick({
	parentAccountTypeId: true,
	name: true,
	isActive: true,
});

export type CreatePaymentAccountTypeRequest = z.infer<
	typeof CreatePaymentAccountTypeRequest
>;

export const CreatePaymentAccountTypeResponse = z.object({
	paymentAccountTypeId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreatePaymentAccountTypeResponse = z.infer<
	typeof CreatePaymentAccountTypeResponse
>;

export const GetListPaymentAccountTypeRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z.boolean().nullable().optional(),
	});

export type GetListPaymentAccountTypeRequest = z.infer<
	typeof GetListPaymentAccountTypeRequest
>;

export const UpdatePaymentAccountTypeRequest =
	CreatePaymentAccountTypeRequest.extend({
		id: z.number().int().min(1, ''),
	});

export type UpdatePaymentAccountTypeRequest = z.infer<
	typeof UpdatePaymentAccountTypeRequest
>;
