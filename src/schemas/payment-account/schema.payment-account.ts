import { t } from '@/integrations/translate';
import { isNumeric } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const PaymentAccount = z.object({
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
	accountTypeId: z
		.number({
			invalid_type_error: t.m_account_type_id_invalid_number(),
		})
		.nullable(),
	accountTypeName: z
		.string({
			invalid_type_error: t.m_account_type_name_invalid_string(),
		})
		.nullable(),
	accountSubTypeId: z
		.number({
			invalid_type_error: t.m_account_sub_type_id_invalid_number(),
		})
		.nullable(),
	accountSubTypeName: z
		.string({
			invalid_type_error: t.m_account_sub_type_name_invalid_string(),
		})
		.nullable(),
	accountNumber: z
		.string({
			invalid_type_error: t.m_account_number_invalid_string(),
			required_error: t.m_account_number_required(),
		})
		.min(1, t.m_account_number_required()),
	openingBalance: z
		.string({
			invalid_type_error: t.m_opening_balance_invalid_string(),
			required_error: t.m_opening_balance_required(),
		})
		.refine(isNumeric, { message: t.m_opening_balance_invalid() }),
	details: z.array(
		z.object({
			label: z.string(),
			value: z.any(),
		}),
	),
	note: z
		.string({
			invalid_type_error: t.m_note_invalid_string(),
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

export type PaymentAccount = z.infer<typeof PaymentAccount>;

export const PaymentAccountListItem = PaymentAccount.pick({
	id: true,
	accountTypeId: true,
	accountTypeName: true,
	accountSubTypeId: true,
	accountSubTypeName: true,
	name: true,
	accountNumber: true,
	details: true,
	note: true,
	openingBalance: true,
	isActive: true,
});

export type PaymentAccountListItem = z.infer<typeof PaymentAccountListItem>;

// ==============================================

export const CreatePaymentAccountRequest = PaymentAccount.pick({
	name: true,
	accountTypeId: true,
	accountSubTypeId: true,
	accountNumber: true,
	openingBalance: true,
	details: true,
	note: true,
	isActive: true,
});

export type CreatePaymentAccountRequest = z.infer<
	typeof CreatePaymentAccountRequest
>;

export const CreatePaymentAccountResponse = z.object({
	paymentAccountId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreatePaymentAccountResponse = z.infer<
	typeof CreatePaymentAccountResponse
>;

export const GetListPaymentAccountRequest =
	paginationSchema.PaginationRequest.extend({
		isActive: z.boolean().nullable().optional(),
	});

export type GetListPaymentAccountRequest = z.infer<
	typeof GetListPaymentAccountRequest
>;

export const UpdatePaymentAccountRequest = CreatePaymentAccountRequest.extend({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type UpdatePaymentAccountRequest = z.infer<
	typeof UpdatePaymentAccountRequest
>;
