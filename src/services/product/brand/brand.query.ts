import { queryOptions } from '@tanstack/react-query';

import type { productBrandSchema } from '@/schemas';
import { Q_BRAND_DETAIL, Q_BRAND_LIST, Q_BRAND_OPTIONS } from './brand.key';
import {
	getProductBrandById,
	getProductBrandList,
	getProductBrandOptions,
} from './brand.service';

export const brandListQueryOpts = (
	params: productBrandSchema.GetListProductBrandRequest,
) =>
	queryOptions({
		queryKey: [Q_BRAND_LIST, params],
		queryFn: () => getProductBrandList({ data: params }),
	});

export const brandDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_BRAND_DETAIL, id],
		queryFn: () => getProductBrandById({ data: { id: Number(id) } }),
	});

export const brandOptionsQueryOpts = () =>
	queryOptions({
		queryKey: [Q_BRAND_OPTIONS],
		queryFn: () => getProductBrandOptions(),
	});
