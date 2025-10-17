import { queryOptions } from '@tanstack/react-query';

import type { productSubCategorySchema } from '@/schemas';
import {
	Q_SUB_CATEGORY_DETAIL,
	Q_SUB_CATEGORY_LIST,
	Q_SUB_CATEGORY_OPTIONS,
} from './sub-category.key';
import {
	getProductSubCategoryById,
	getProductSubCategoryList,
	getProductSubCategoryOptions,
} from './sub-category.service';

export const subCategoryListQueryOpts = (
	params: productSubCategorySchema.GetListProductSubCategoryRequest,
) =>
	queryOptions({
		queryKey: [Q_SUB_CATEGORY_LIST, params],
		queryFn: () => getProductSubCategoryList({ data: params }),
	});

export const subCategoryDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_SUB_CATEGORY_DETAIL, id],
		queryFn: () => getProductSubCategoryById({ data: { id: Number(id) } }),
	});

export const subCategoryOptionsQueryOpts = (categoryId: number | string) =>
	queryOptions({
		enabled: !!categoryId,
		queryKey: [Q_SUB_CATEGORY_OPTIONS, categoryId],
		queryFn: () =>
			getProductSubCategoryOptions({
				data: { categoryId: Number(categoryId) },
			}),
	});
