import { t } from '@/integrations/translate';
import { z } from 'zod';
import { paginationSchema } from '..';

export const Table = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	businessLocationId: z
		.number({
			invalid_type_error: t.m_business_location_id_invalid_number(),
			required_error: t.m_business_location_id_required(),
		})
		.int(t.m_business_location_id_invalid_int())
		.min(1, t.m_business_location_id_required()),
	businessLocationName: z.string({
		invalid_type_error: t.m_business_location_name_invalid_string(),
		required_error: t.m_business_location_name_required(),
	}),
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

export type Table = z.infer<typeof Table>;

export const TableListItem = Table.pick({
	id: true,
	businessLocationId: true,
	name: true,
	description: true,
});

export type TableListItem = z.infer<typeof TableListItem>;

export const CreateTableRequest = Table.pick({
	businessLocationId: true,
	name: true,
	description: true,
});

export type CreateTableRequest = z.infer<typeof CreateTableRequest>;

export const CreateTableResponse = z.object({
	tableId: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type CreateTableResponse = z.infer<typeof CreateTableResponse>;

export const GetListTableRequest = paginationSchema.PaginationRequest;

export type GetListTableRequest = z.infer<typeof GetListTableRequest>;

export const GetListTableResponse = z.object({
	tables: z.array(TableListItem),
	pagination: paginationSchema.PaginationResponse,
});

export const UpdateTableRequest = CreateTableRequest.extend({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
});

export type UpdateTableRequest = z.infer<typeof UpdateTableRequest>;
