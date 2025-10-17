import type { productSellingPriceSchema } from '@/schemas';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
	createProductSellingPrice,
	deleteProductSellingPriceById,
	updateProductSellingPrice,
} from './product-selling-price.service';
import { Q_PRODUCT_SELLING_PRICE_LIST } from './product-selling-price.key';

export const useCreateProductSellingPriceMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (payload: productSellingPriceSchema.CreateProductSellingPriceRequest) =>
			createProductSellingPrice({ data: payload }),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [Q_PRODUCT_SELLING_PRICE_LIST] });
		},
	});
};

export const useUpdateProductSellingPriceMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (payload: productSellingPriceSchema.UpdateProductSellingPriceRequest) =>
			updateProductSellingPrice({ data: payload }),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [Q_PRODUCT_SELLING_PRICE_LIST] });
		},
	});
};

export const useDeleteProductSellingPriceMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (id: number | string) =>
			deleteProductSellingPriceById({ data: { id: Number(id) } }),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: [Q_PRODUCT_SELLING_PRICE_LIST] });
		},
	});
}; 