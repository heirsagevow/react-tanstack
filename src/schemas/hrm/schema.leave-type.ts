import { t } from '@/integrations/translate';
import { isLeaveCountInterval } from '@/lib/validator';
import { z } from 'zod';
import { paginationSchema } from '..';

export const LeaveType = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	name: z.string().min(1, t.m_name_required()),
	maxLeaveCount: z
		.number({
			invalid_type_error: t.m_max_leave_count_invalid_number(),
		})
		.nullable(),
	leaveCountInterval: z
		.string({
			invalid_type_error: t.m_leave_count_interval_invalid_string(),
		})
		.nullable()
		.refine(isLeaveCountInterval, {
			message: t.m_leave_count_interval_invalid(),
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

export type LeaveType = z.infer<typeof LeaveType>;

export const LeaveTypeListItem = LeaveType.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
});

export type LeaveTypeListItem = z.infer<typeof LeaveTypeListItem>;

// ==============================================

export const CreateLeaveTypeRequest = LeaveType.pick({
	name: true,
	maxLeaveCount: true,
	leaveCountInterval: true,
});

export type CreateLeaveTypeRequest = z.infer<typeof CreateLeaveTypeRequest>;

export const CreateLeaveTypeResponse = z.object({
	leaveTypeId: z.number({
		invalid_type_error: t.m_leave_type_id_invalid_number(),
		required_error: t.m_leave_type_id_required(),
	}),
});

export type CreateLeaveTypeResponse = z.infer<typeof CreateLeaveTypeResponse>;

export const GetListLeaveTypeRequest = paginationSchema.PaginationRequest;

export type GetListLeaveTypeRequest = z.infer<typeof GetListLeaveTypeRequest>;

export const GetListLeaveTypeResponse =
	paginationSchema.PaginationResponse.extend({
		leaveTypes: z.array(LeaveTypeListItem),
		pagination: paginationSchema.PaginationResponse,
	});

export type GetListLeaveTypeResponse = z.infer<typeof GetListLeaveTypeResponse>;

export const UpdateLeaveTypeRequest = LeaveType.pick({
	id: true,
	name: true,
	maxLeaveCount: true,
	leaveCountInterval: true,
});

export type UpdateLeaveTypeRequest = z.infer<typeof UpdateLeaveTypeRequest>;
