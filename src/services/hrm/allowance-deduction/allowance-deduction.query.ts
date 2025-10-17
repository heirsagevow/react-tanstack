import type { allowanceDeductionSchema } from '@/schemas';
import { queryOptions } from '@tanstack/react-query';
import { Q_ALLOWANCE_DEDUCTION_LIST } from './allowance-deduction.key';
import {
	getAllowanceDeductionById,
	getAllowanceDeductionList,
	getAllowanceDeductionOptions,
} from './allowance-deduction.service';

export const allowanceDeductionListQueryOpts = (
	params: allowanceDeductionSchema.GetListAllowanceDeductionRequest,
) =>
	queryOptions({
		queryKey: [Q_ALLOWANCE_DEDUCTION_LIST, params],
		queryFn: () => getAllowanceDeductionList({ data: params }),
	});

export const allowanceDeductionDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_ALLOWANCE_DEDUCTION_LIST, id],
		queryFn: () => getAllowanceDeductionById({ data: { id: Number(id) } }),
	});

export const allowanceDeductionOptionsQueryOpts = () =>
	queryOptions({
		queryKey: [Q_ALLOWANCE_DEDUCTION_LIST],
		queryFn: () => getAllowanceDeductionOptions(),
	});
