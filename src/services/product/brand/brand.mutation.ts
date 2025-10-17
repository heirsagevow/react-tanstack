import { useMutation } from '@tanstack/react-query';

import type { productBrandSchema } from '@/schemas';
import {
	createProductBrand,
	deleteProductBrandById,
	updateProductBrand,
} from './brand.service';

export const useCreateBrandMutation = () =>
	useMutation({
		mutationFn: (payload: productBrandSchema.CreateProductBrandRequest) =>
			createProductBrand({ data: payload }),
	});

export const useUpdateBrandMutation = () =>
	useMutation({
		mutationFn: (payload: productBrandSchema.UpdateProductBrandRequest) =>
			updateProductBrand({ data: payload }),
	});

export const useDeleteBrandMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteProductBrandById({ data: { id: Number(id) } }),
	});
