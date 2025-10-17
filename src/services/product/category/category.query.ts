import { queryOptions } from '@tanstack/react-query';

import type { productCategorySchema } from '@/schemas';
import {
	Q_CATEGORY_DETAIL,
	Q_CATEGORY_LIST,
	Q_CATEGORY_OPTIONS,
} from './category.key';
import {
	getProductCategoryById,
	getProductCategoryList,
	getProductCategoryOptions,
} from './category.service';

export const categoryListQueryOpts = (
	params: productCategorySchema.GetListProductCategoryRequest,
) =>
	queryOptions({
		queryKey: [Q_CATEGORY_LIST, params],
		queryFn: () => getProductCategoryList({ data: params }),
	});

export const categoryDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_CATEGORY_DETAIL, id],
		queryFn: () => getProductCategoryById({ data: { id: Number(id) } }),
	});

export const categoryOptionsQueryOpts = () =>
	queryOptions({
		queryKey: [Q_CATEGORY_OPTIONS],
		queryFn: () => getProductCategoryOptions(),
	});
