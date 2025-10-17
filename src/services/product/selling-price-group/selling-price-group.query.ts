import { queryOptions } from '@tanstack/react-query';

import type { sellingPriceGroupSchema } from '@/schemas';
import { Q_SELLING_PRICE_GROUP_DETAIL, Q_SELLING_PRICE_GROUP_LIST, Q_SELLING_PRICE_GROUP_OPTIONS } from './selling-price-group.key';
import {
	getSellingPriceGroupById,
	getSellingPriceGroupList,
	getSellingPriceGroupOptions,
} from './selling-price-group.service';

export const sellingPriceGroupListQueryOpts = (
	params: sellingPriceGroupSchema.GetListSellingPriceGroupRequest,
) =>
	queryOptions({
		queryKey: [Q_SELLING_PRICE_GROUP_LIST, params],
		queryFn: () => getSellingPriceGroupList({ data: params }),
	});

export const sellingPriceGroupDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_SELLING_PRICE_GROUP_DETAIL, id],
		queryFn: () => getSellingPriceGroupById({ data: { id: Number(id) } }),
	});

export const sellingPriceGroupOptiionsQueryOpts = () =>
	queryOptions({
		queryKey: [Q_SELLING_PRICE_GROUP_OPTIONS],
		queryFn: () => getSellingPriceGroupOptions(),
	});
