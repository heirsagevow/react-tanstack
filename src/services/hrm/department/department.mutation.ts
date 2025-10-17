import type { departmentSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import {
	createDepartment,
	deleteDepartment,
	updateDepartment,
} from './department.service';

export const useCreateDepartmentMutation = () =>
	useMutation({
		mutationFn: (payload: departmentSchema.CreateDepartmentRequest) =>
			createDepartment({ data: payload }),
	});

export const useUpdateDepartmentMutation = () =>
	useMutation({
		mutationFn: (payload: departmentSchema.UpdateDepartmentRequest) =>
			updateDepartment({ data: payload }),
	});

export const useDeleteDepartmentMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteDepartment({ data: { id: Number(id) } }),
	});
