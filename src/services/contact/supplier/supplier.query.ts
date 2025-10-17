import { queryOptions } from '@tanstack/react-query';

import type { contactSchema } from '@/schemas';
import { Q_SUPPLIER_DETAIL, Q_SUPPLIER_LIST } from './supplier.key';
import { getSupplierById, getSupplierList } from './supplier.service';

export const supplierListQueryOpts = (
	params: contactSchema.GetListContactRequest,
) =>
	queryOptions({
		queryKey: [Q_SUPPLIER_LIST, params],
		queryFn: () => getSupplierList({ data: params }),
	});

export const supplierDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_SUPPLIER_DETAIL, id],
		queryFn: () => getSupplierById({ data: { id: Number(id) } }),
	});
