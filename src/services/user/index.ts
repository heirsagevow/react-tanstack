import { permissionKey, permissionQuery } from './permission';
import { profileKey, profileMutation, profileQuery } from './profile';
import { roleKey, roleMutation, roleQuery } from './role';
import {
	salesCommissionAgentKey,
	salesCommissionAgentMutation,
	salesCommissionAgentQuery,
} from './sales-commission-agent';
import * as key from './user.key';
import * as mutation from './user.mutation';
import * as query from './user.query';

export const userKey = {
	...key,
	profile: profileKey,
	role: roleKey,
	permission: permissionKey,
	salesCommissionAgent: salesCommissionAgentKey,
};

export const userQuery = {
	...query,
	profile: profileQuery,
	role: roleQuery,
	permission: permissionQuery,
	salesCommissionAgent: salesCommissionAgentQuery,
};

export const userMutation = {
	...mutation,
	profile: profileMutation,
	role: roleMutation,
	salesCommissionAgent: salesCommissionAgentMutation,
};
