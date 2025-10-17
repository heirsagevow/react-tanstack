import { useMutation } from '@tanstack/react-query';

import type { productCategorySchema } from '@/schemas';
import {
	createProductCategory,
	deleteProductCategoryById,
	updateProductCategory,
} from './category.service';

export const useCreateCategoryMutation = () =>
	useMutation({
		mutationFn: (payload: productCategorySchema.CreateProductCategoryRequest) =>
			createProductCategory({ data: payload }),
	});

export const useUpdateCategoryMutation = () =>
	useMutation({
		mutationFn: (payload: productCategorySchema.UpdateProductCategoryRequest) =>
			updateProductCategory({ data: payload }),
	});

export const useDeleteCategoryMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteProductCategoryById({ data: { id: Number(id) } }),
	});
