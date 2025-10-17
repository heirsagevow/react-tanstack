import type { leaveSchema } from '@/schemas';
import { Q_LEAVE_LIST } from './leave.key';
import { getLeaveById, getLeaveList } from './leave.service';

export const leaveListQueryOpts = (
	params: leaveSchema.GetListLeaveRequest,
) => ({
	queryKey: [Q_LEAVE_LIST, params],
	queryFn: () => getLeaveList({ data: params }),
});

export const leaveDetailQueryOpts = (id: number | string) => ({
	enabled: !!id,
	queryKey: [Q_LEAVE_LIST, id],
	queryFn: () => getLeaveById({ data: { id: Number(id) } }),
});
