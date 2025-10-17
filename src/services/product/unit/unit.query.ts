import { queryOptions } from '@tanstack/react-query';

import type { productUnitSchema } from '@/schemas';
import {
	Q_UNIT_DETAIL,
	Q_UNIT_LIST,
	Q_UNIT_OPTIONS,
	Q_UNIT_RELATION_OPTIONS,
} from './unit.key';
import {
	getProductUnitById,
	getProductUnitList,
	getProductUnitOptions,
	getProductUnitRelationOptions,
} from './unit.service';

export const unitListQueryOpts = (
	params: productUnitSchema.GetListProductUnitRequest,
) =>
	queryOptions({
		queryKey: [Q_UNIT_LIST, params],
		queryFn: () => getProductUnitList({ data: params }),
	});

export const unitDetailQueryOpts = (id: number | string) =>
	queryOptions({
		enabled: !!id,
		queryKey: [Q_UNIT_DETAIL, id],
		queryFn: () => getProductUnitById({ data: { id: Number(id) } }),
	});

export const unitOptionsQueryOpts = () =>
	queryOptions({
		queryKey: [Q_UNIT_OPTIONS],
		queryFn: () => getProductUnitOptions(),
	});

export const unitRelationOptionsQueryOpts = (unitId: number | string) =>
	queryOptions({
		enabled: !!unitId,
		queryKey: [Q_UNIT_RELATION_OPTIONS, unitId],
		queryFn: () =>
			getProductUnitRelationOptions({ data: { unitId: Number(unitId) } }),
	});
