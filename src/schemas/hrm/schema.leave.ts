import { t } from '@/integrations/translate';
import { isLeaveStatus } from '@/lib/validator';
import { z } from 'zod';
import { leaveActivitySchema, paginationSchema } from '..';

export const Leave = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	referenceNumber: z.string({
		invalid_type_error: t.m_reference_number_invalid_string(),
		required_error: t.m_reference_number_required(),
	}),
	leaveTypeId: z.number().int().positive(),
	leaveTypeName: z.string().nullable(),
	startDate: z.string(),
	endDate: z.string(),
	reason: z.string().nullable(),
	status: z.string().refine(isLeaveStatus, {
		message: t.m_leave_status_invalid(),
	}),
	createdBy: z.string(),
	createdAt: z.date(),
	updatedBy: z.string().nullable(),
	updatedAt: z.date().nullable(),
});

export type Leave = z.infer<typeof Leave>;

export const LeaveUser = z.object({
	id: z.number().int().min(1, 'ID is required'),
	leaveId: z.number().int().min(1, 'Leave ID is required'),
	userId: z.number().int().min(1, 'User ID is required'),
	userFirstName: z.string().nullable(),
	userLastName: z.string().nullable(),
	createdBy: z.string(),
	createdAt: z.date(),
});

export type LeaveUser = z.infer<typeof LeaveUser>;

export const LeaveListItem = Leave.omit({
	createdBy: true,
	createdAt: true,
	updatedBy: true,
	updatedAt: true,
}).extend({
	users: z.array(LeaveUser),
});

export type LeaveListItem = z.infer<typeof LeaveListItem>;

export const LeaveDetail = z.object({
	basicInfo: Leave,
	users: z.array(LeaveUser),
	activities: z.array(leaveActivitySchema.leaveActivity),
});

export type LeaveDetail = z.infer<typeof LeaveDetail>;

// ==============================================

export const CreateLeaveRequest = Leave.pick({
	leaveTypeId: true,
	startDate: true,
	endDate: true,
	reason: true,
	status: true,
}).extend({
	userIds: z.array(z.number().int().min(1, 'User ID is required')),
});

export type CreateLeaveRequest = z.infer<typeof CreateLeaveRequest>;

export const CreateLeaveResponse = z.object({
	leaveId: z.number(),
});

export type CreateLeaveResponse = z.infer<typeof CreateLeaveResponse>;

export const GetListLeaveRequest = paginationSchema.PaginationRequest;

export type GetListLeaveRequest = z.infer<typeof GetListLeaveRequest>;

export const GetListLeaveResponse = paginationSchema.PaginationResponse.extend({
	leaves: z.array(LeaveListItem),
	pagination: paginationSchema.PaginationResponse,
});

export type GetListLeaveResponse = z.infer<typeof GetListLeaveResponse>;

export const UpdateLeaveStatusRequest = Leave.pick({
	id: true,
	status: true,
}).extend({
	note: z.string().nullable(),
});

export type UpdateLeaveStatusRequest = z.infer<typeof UpdateLeaveStatusRequest>;
