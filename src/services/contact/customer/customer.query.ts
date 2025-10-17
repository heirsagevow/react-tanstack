import { queryOptions } from '@tanstack/react-query';

import type { contactSchema } from '@/schemas';
import { Q_CUSTOMER_DETAIL, Q_CUSTOMER_LIST } from './customer.key';
import { getCustomerById, getCustomerList } from './customer.service';

export const customerListQueryOpts = (
	params: contactSchema.GetListContactRequest,
) =>
	queryOptions({
		queryKey: [Q_CUSTOMER_LIST, params],
		queryFn: () => getCustomerList({ data: params }),
	});

export const customerDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_CUSTOMER_DETAIL, id],
		queryFn: () => getCustomerById({ data: { id: Number(id) } }),
	});
