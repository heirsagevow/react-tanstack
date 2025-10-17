import type { roleSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import { createRole, deleteRoleById, updateRole } from './role.service';

export const useCreateRoleMutation = () =>
	useMutation({
		mutationFn: (payload: roleSchema.CreateRoleRequest) =>
			createRole({ data: payload }),
	});

export const useUpdateRoleMutation = () =>
	useMutation({
		mutationFn: (payload: roleSchema.UpdateRoleRequest) =>
			updateRole({ data: payload }),
	});

export const useDeleteRoleMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteRoleById({ data: { id: Number(id) } }),
	});
