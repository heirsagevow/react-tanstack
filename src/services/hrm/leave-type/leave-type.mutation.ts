import type { leaveTypeSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import {
	createLeaveType,
	deleteLeaveTypeById,
	updateLeaveType,
} from './leave-type.service';

export const useCreateLeaveTypeMutation = () =>
	useMutation({
		mutationFn: (payload: leaveTypeSchema.CreateLeaveTypeRequest) =>
			createLeaveType({ data: payload }),
	});

export const useUpdateLeaveTypeMutation = () =>
	useMutation({
		mutationFn: (payload: leaveTypeSchema.UpdateLeaveTypeRequest) =>
			updateLeaveType({ data: payload }),
	});

export const useDeleteLeaveTypeMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteLeaveTypeById({ data: { id: Number(id) } }),
	});
