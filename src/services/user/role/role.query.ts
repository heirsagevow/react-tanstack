import type { roleSchema } from '@/schemas';
import { queryOptions } from '@tanstack/react-query';
import { Q_ROLE_DETAIL, Q_ROLE_LIST, Q_ROLE_OPTIONS } from './role.key';
import { getRoleById, getRoleList, getRoleOptions } from './role.service';

export const roleListQueryOpts = (params: roleSchema.GetListRoleRequest) =>
	queryOptions({
		queryKey: [Q_ROLE_LIST, params],
		queryFn: () => getRoleList({ data: params }),
	});

export const roleDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_ROLE_DETAIL, id],
		queryFn: () => getRoleById({ data: { id: Number(id) } }),
	});

export const roleOptionsQueryOpts = () =>
	queryOptions({
		queryKey: [Q_ROLE_OPTIONS],
		queryFn: () => getRoleOptions(),
	});
