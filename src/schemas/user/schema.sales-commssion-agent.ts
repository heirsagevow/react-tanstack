import { t } from '@/integrations/translate';
import { isNumeric, isPhoneNumber, isPrefix } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const SalesCommissionAgent = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	prefix: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable()
		.refine(isPrefix, {
			message: t.m_prefix_invalid(),
		}),
	firstName: z
		.string({
			invalid_type_error: t.m_first_name_invalid_string(),
			required_error: t.m_first_name_required(),
		})
		.min(1, t.m_first_name_required()),
	lastName: z
		.string({
			invalid_type_error: t.m_last_name_invalid_string(),
		})
		.nullable(),
	email: z
		.string({
			invalid_type_error: t.m_email_invalid_string(),
			required_error: t.m_email_required(),
		})
		.email(t.m_email_invalid_format()),
	phoneNumber: z
		.string({
			invalid_type_error: t.m_phone_number_invalid_string(),
		})
		.nullable()
		.refine(isPhoneNumber, {
			message: t.m_phone_number_invalid_format(),
		}),
	address: z
		.string({
			invalid_type_error: t.m_address_invalid_string(),
		})
		.nullable(),
	salesCommissionPercentage: z
		.string({
			invalid_type_error: t.m_sales_commission_percentage_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, {
			message: t.m_sales_commission_percentage_invalid_numeric(),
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

export type SalesCommissionAgent = z.infer<typeof SalesCommissionAgent>;

export const SalesCommissionAgentListItem = SalesCommissionAgent.pick({
	firstName: true,
	lastName: true,
	email: true,
	phoneNumber: true,
	address: true,
	salesCommissionPercentage: true,
});

export type SalesCommissionAgentListItem = z.infer<
	typeof SalesCommissionAgentListItem
>;

export const CreateSalesCommissionAgentRequest = SalesCommissionAgent.pick({
	prefix: true,
	firstName: true,
	lastName: true,
	email: true,
	phoneNumber: true,
	address: true,
	salesCommissionPercentage: true,
});

export type CreateSalesCommissionAgentRequest = z.infer<
	typeof CreateSalesCommissionAgentRequest
>;

export const GetListSalesCommissionAgentRequest =
	paginationSchema.PaginationRequest;

export type GetListSalesCommissionAgentRequest = z.infer<
	typeof GetListSalesCommissionAgentRequest
>;

export const GetListSalesCommissionAgentResponse = z.object({
	salesCommissionAgents: z.array(SalesCommissionAgentListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListSalesCommissionAgentResponse = z.infer<
	typeof GetListSalesCommissionAgentResponse
>;

export const UpdateSalesCommissionAgentRequest = SalesCommissionAgent.pick({
	id: true,
	prefix: true,
	firstName: true,
	lastName: true,
	email: true,
	phoneNumber: true,
	address: true,
	salesCommissionPercentage: true,
});

export type UpdateSalesCommissionAgentRequest = z.infer<
	typeof UpdateSalesCommissionAgentRequest
>;
