import { queryOptions } from '@tanstack/react-query';

import type { productSchema } from '@/schemas';
import { Q_PRODUCT_FILE_URL, Q_PRODUCT_LIST } from './product.key';
// import { getProductList, getProductFileUrl } from './product.service';

// export const productListQueryOpts = (
// 	params: productSchema.GetListProductRequest,
// ) =>
// 	queryOptions({
// 		queryKey: [Q_PRODUCT_LIST, params],
// 		queryFn: () => getProductList({ data: params }),
// 	});

// export const productFileUrlQueryOpts = (key: string) => {
// 	return queryOptions({
// 		enabled: !!key,
// 		queryKey: [Q_PRODUCT_FILE_URL, key],
// 		queryFn: () => getProductFileUrl({ data: { key } }),
// 		staleTime: 24 * 60 * 60 * 1000, // 1 day
// 		gcTime: 24 * 60 * 60 * 1000, // 1 day
// 	});
// };
