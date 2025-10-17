import type { businessLocationSchema } from '@/schemas';
import { queryOptions } from '@tanstack/react-query';
import {
	Q_BUSINESS_LOCATION_DETAIL,
	Q_BUSINESS_LOCATION_LIST,
	Q_BUSINESS_LOCATION_OPTIONS,
} from './business-location.key';
import {
	getBusinessLocationById,
	getBusinessLocationList,
	getBusinessLocationOptions,
} from './business-location.service';

export const businessLocationListQueryOpts = (
	params: businessLocationSchema.GetListBusinessLocationRequest,
) =>
	queryOptions({
		queryKey: [Q_BUSINESS_LOCATION_LIST, params],
		queryFn: () => getBusinessLocationList({ data: params }),
	});

export const businessLocationDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_BUSINESS_LOCATION_DETAIL, id],
		queryFn: () => getBusinessLocationById({ data: { id: Number(id) } }),
	});

export const businessLocationOptionsQueryOpts = (userId?: number | string) =>
	queryOptions({
		queryKey: [Q_BUSINESS_LOCATION_OPTIONS],
		queryFn: () =>
			getBusinessLocationOptions({
				data: { userId: userId ? Number(userId) : undefined },
			}),
	});
