import type { permissionSchema } from '@/schemas';
import { queryOptions } from '@tanstack/react-query';
import { Q_PERMISSION_LIST } from './permission.key';
import { getPermissionList } from './permission.service';

export const permissionListQueryOpts = (
	params: permissionSchema.GetListPermissionRequest,
) =>
	queryOptions({
		queryKey: [Q_PERMISSION_LIST, params],
		queryFn: () => getPermissionList({ data: params }),
	});
