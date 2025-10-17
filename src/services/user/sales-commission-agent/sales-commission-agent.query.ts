import type { salesCommissionAgentSchema } from '@/schemas';
import { queryOptions } from '@tanstack/react-query';
import {
	Q_SALES_COMMISSION_AGENT_DETAIL,
	Q_SALES_COMMISSION_AGENT_LIST,
	Q_SALES_COMMISSION_AGENT_OPTIONS,
} from './sales-commission-agent.key';
import {
	getSalesCommissionAgentById,
	getSalesCommissionAgentList,
	getSalesCommissionAgentOptions,
} from './sales-commission-agent.service';

export const salesCommissionAgentListQueryOpts = (
	params: salesCommissionAgentSchema.GetListSalesCommissionAgentRequest,
) =>
	queryOptions({
		queryKey: [Q_SALES_COMMISSION_AGENT_LIST, params],
		queryFn: () => getSalesCommissionAgentList({ data: params }),
	});

export const salesCommissionAgentDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_SALES_COMMISSION_AGENT_DETAIL, id],
		queryFn: () => getSalesCommissionAgentById({ data: { id: Number(id) } }),
	});

export const salesCommissionAgentOptionsQueryOpts = () =>
	queryOptions({
		queryKey: [Q_SALES_COMMISSION_AGENT_OPTIONS],
		queryFn: () => getSalesCommissionAgentOptions(),
	});
