import type { allowanceDeductionSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import {
	createAllowanceDeduction,
	deleteAllowanceDeduction,
	updateAllowanceDeduction,
} from './allowance-deduction.service';

export const useCreateAllowanceDeductionMutation = () =>
	useMutation({
		mutationFn: (
			payload: allowanceDeductionSchema.CreateAllowanceDeductionRequest,
		) => createAllowanceDeduction({ data: payload }),
	});

export const useUpdateAllowanceDeductionMutation = () =>
	useMutation({
		mutationFn: (
			payload: allowanceDeductionSchema.UpdateAllowanceDeductionRequest,
		) => updateAllowanceDeduction({ data: payload }),
	});

export const useDeleteAllowanceDeductionMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteAllowanceDeduction({ data: { id: Number(id) } }),
	});
