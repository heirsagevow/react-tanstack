import type { userSchema } from '@/schemas';
import { queryOptions } from '@tanstack/react-query';
import { Q_USER_DETAIL, Q_USER_LIST } from './user.key';
import { getUserById, getUserList } from './user.service';

export const userListQueryOpts = (params: userSchema.GetListUserRequest) =>
	queryOptions({
		queryKey: [Q_USER_LIST, params],
		queryFn: () => getUserList({ data: params }),
	});

export const userDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_USER_DETAIL, id],
		queryFn: () => getUserById({ data: { id: Number(id) } }),
	});
