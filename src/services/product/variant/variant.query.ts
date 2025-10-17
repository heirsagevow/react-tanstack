import type { productVariantSchema } from '@/schemas';
import { queryOptions } from '@tanstack/react-query';
import {
	Q_VARIANT_DETAIL,
	Q_VARIANT_LIST,
	Q_VARIANT_OPTIONS,
} from './variant.key';
import {
	getProductVariantById,
	getProductVariantList,
	getProductVariantOptions,
} from './variant.service';

export const variantListQueryOpts = (
	params: productVariantSchema.GetListProductVariantRequest,
) =>
	queryOptions({
		queryKey: [Q_VARIANT_LIST, params],
		queryFn: () => getProductVariantList({ data: params }),
	});

export const variantDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_VARIANT_DETAIL, id],
		queryFn: () => getProductVariantById({ data: { id: Number(id) } }),
	});

export const variantOptionsQueryOpts = () =>
	queryOptions({
		queryKey: [Q_VARIANT_OPTIONS],
		queryFn: () => getProductVariantOptions(),
	});
