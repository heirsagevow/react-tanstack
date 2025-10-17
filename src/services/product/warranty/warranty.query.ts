import { queryOptions } from '@tanstack/react-query';

import type { productWarrantySchema } from '@/schemas';
import {
	Q_WARRANTY_DETAIL,
	Q_WARRANTY_LIST,
	Q_WARRANTY_OPTIONS,
} from './warranty.key';
import {
	getProductWarrantyById,
	getProductWarrantyList,
	getProductWarrantyOptions,
} from './warranty.service';

export const warrantyListQueryOpts = (
	params: productWarrantySchema.GetListProductWarrantyRequest,
) =>
	queryOptions({
		queryKey: [Q_WARRANTY_LIST, params],
		queryFn: () => getProductWarrantyList({ data: params }),
	});

export const warrantyDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_WARRANTY_DETAIL, id],
		queryFn: () => getProductWarrantyById({ data: { id: Number(id) } }),
	});

export const warrantyOptionsQueryOpts = () =>
	queryOptions({
		queryKey: [Q_WARRANTY_OPTIONS],
		queryFn: () => getProductWarrantyOptions(),
	});
