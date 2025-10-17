import { useMutation } from '@tanstack/react-query';

import type { productSubCategorySchema } from '@/schemas';
import {
	createProductSubCategory,
	deleteProductSubCategoryById,
	updateProductSubCategory,
} from './sub-category.service';

export const useCreateSubCategoryMutation = () =>
	useMutation({
		mutationFn: (
			payload: productSubCategorySchema.CreateProductSubCategoryRequest,
		) => createProductSubCategory({ data: payload }),
	});

export const useUpdateSubCategoryMutation = () =>
	useMutation({
		mutationFn: (
			payload: productSubCategorySchema.UpdateProductSubCategoryRequest,
		) => updateProductSubCategory({ data: payload }),
	});

export const useDeleteSubCategoryMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteProductSubCategoryById({ data: { id: Number(id) } }),
	});
