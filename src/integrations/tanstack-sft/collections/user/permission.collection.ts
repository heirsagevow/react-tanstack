import { permissionSchema } from '@/schemas';
import { getPermissionList } from '@/services/user/permission/permission.service';

const PermissionCollection = {
	name: 'Permission',
	parent: 'User',
	items: [
		{
			name: 'List Permissions',
			description: 'Get a list of all permissions',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: permissionSchema.GetListPermissionRequest,
			serverFunction: getPermissionList,
		},
	],
};

export default PermissionCollection;
