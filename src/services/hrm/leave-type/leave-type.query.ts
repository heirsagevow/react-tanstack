import type { leaveTypeSchema } from '@/schemas';
import { Q_LEAVE_TYPE_LIST, Q_LEAVE_TYPE_OPTIONS } from './leave-type.key';
import {
	getLeaveTypeById,
	getLeaveTypeList,
	getLeaveTypeOptions,
} from './leave-type.service';

export const leaveTypeListQueryOpts = (
	params: leaveTypeSchema.GetListLeaveTypeRequest,
) => ({
	queryKey: [Q_LEAVE_TYPE_LIST, params],
	queryFn: () => getLeaveTypeList({ data: params }),
});

export const leaveTypeDetailQueryOpts = (id: number | string) => ({
	enabled: !!id,
	queryKey: [Q_LEAVE_TYPE_LIST, id],
	queryFn: () => getLeaveTypeById({ data: { id: Number(id) } }),
});

export const leaveTypeOptionsQueryOpts = () => ({
	queryKey: [Q_LEAVE_TYPE_OPTIONS],
	queryFn: () => getLeaveTypeOptions(),
});
