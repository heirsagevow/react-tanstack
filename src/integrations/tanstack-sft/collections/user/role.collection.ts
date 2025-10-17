import { roleSchema } from '@/schemas';
import {
	createRole,
	deleteRoleById,
	getRoleById,
	getRoleList,
	getRoleOptions,
	updateRole,
} from '@/services/user/role/role.service';
import { z } from 'zod';

const RoleCollection = {
	name: 'Role',
	parent: 'User',
	items: [
		{
			name: 'Create Role',
			description: 'Create a new role',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: roleSchema.CreateRoleRequest,
			serverFunction: createRole,
		},
		{
			name: 'Get Role By Id',
			description: 'Get role details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getRoleById,
		},
		{
			name: 'Get Role List',
			description: 'Get paginated list of roles',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: roleSchema.GetListRoleRequest,
			serverFunction: getRoleList,
		},
		{
			name: 'Get Role Options',
			description: 'Get list of role options',
			requiresAuth: false,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getRoleOptions,
		},
		{
			name: 'Update Role',
			description: 'Update an existing role',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: roleSchema.UpdateRoleRequest,
			serverFunction: updateRole,
		},
		{
			name: 'Delete Role',
			description: 'Delete a role by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteRoleById,
		},
	],
};

export default RoleCollection;
