import type { productSellingPriceSchema } from '@/schemas';
import { queryOptions } from '@tanstack/react-query';
import {
	Q_PRODUCT_SELLING_PRICE_BY_PRODUCT,
	Q_PRODUCT_SELLING_PRICE_DETAIL,
	Q_PRODUCT_SELLING_PRICE_LIST,
} from './product-selling-price.key';
import {
	getProductSellingPriceById,
	getProductSellingPriceByProductId,
	getProductSellingPriceList,
} from './product-selling-price.service';

export const productSellingPriceListQueryOpts = () =>
	queryOptions({
		queryKey: [Q_PRODUCT_SELLING_PRICE_LIST],
		queryFn: () => getProductSellingPriceList({ data: {} }),
	});

export const productSellingPriceDetailQueryOpts = (id: number | string) =>
	queryOptions({
		queryKey: [Q_PRODUCT_SELLING_PRICE_DETAIL, id],
		queryFn: () => getProductSellingPriceById({ data: { id: Number(id) } }),
	});

export const productSellingPriceByProductQueryOpts = (productId: number | string) =>
	queryOptions({
		queryKey: [Q_PRODUCT_SELLING_PRICE_BY_PRODUCT, productId],
		queryFn: () => getProductSellingPriceByProductId({ data: { productId: Number(productId) } }),
	}); 