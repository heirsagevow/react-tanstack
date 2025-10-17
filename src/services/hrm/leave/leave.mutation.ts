import type { leaveSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import {
	createLeave,
	deleteLeaveById,
	updateLeaveStatus,
} from './leave.service';

export const useCreateLeaveMutation = () =>
	useMutation({
		mutationFn: (payload: leaveSchema.CreateLeaveRequest) =>
			createLeave({ data: payload }),
	});

export const useUpdateLeaveStatusMutation = () =>
	useMutation({
		mutationFn: (payload: leaveSchema.UpdateLeaveStatusRequest) =>
			updateLeaveStatus({ data: payload }),
	});

export const useDeleteLeaveMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteLeaveById({ data: { id: Number(id) } }),
	});
