import type { salesCommissionAgentSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import {
	createSalesCommissionAgent,
	deleteSalesCommissionAgentById,
	updateSalesCommissionAgent,
} from './sales-commission-agent.service';

export const useCreateSalesCommissionAgentMutation = () =>
	useMutation({
		mutationFn: (
			payload: salesCommissionAgentSchema.CreateSalesCommissionAgentRequest,
		) => createSalesCommissionAgent({ data: payload }),
	});

export const useUpdateSalesCommissionAgentMutation = () =>
	useMutation({
		mutationFn: (
			payload: salesCommissionAgentSchema.UpdateSalesCommissionAgentRequest,
		) => updateSalesCommissionAgent({ data: payload }),
	});

export const useDeleteSalesCommissionAgentMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteSalesCommissionAgentById({ data: { id: Number(id) } }),
	});
