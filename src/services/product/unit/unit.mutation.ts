import { useMutation } from '@tanstack/react-query';

import type { productUnitSchema } from '@/schemas';
import {
	createProductUnit,
	deleteProductUnitById,
	updateProductUnit,
} from './unit.service';

export const useCreateUnitMutation = () =>
	useMutation({
		mutationFn: (payload: productUnitSchema.CreateProductUnitRequest) =>
			createProductUnit({ data: payload }),
	});

export const useUpdateUnitMutation = () =>
	useMutation({
		mutationFn: (payload: productUnitSchema.UpdateProductUnitRequest) =>
			updateProductUnit({ data: payload }),
	});

export const useDeleteUnitMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteProductUnitById({ data: { id: Number(id) } }),
	});
