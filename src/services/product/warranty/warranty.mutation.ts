import { useMutation } from '@tanstack/react-query';

import type { productWarrantySchema } from '@/schemas';
import {
	createProductWarranty,
	deleteProductWarrantyById,
	updateProductWarranty,
} from './warranty.service';

export const useCreateWarrantyMutation = () =>
	useMutation({
		mutationFn: (payload: productWarrantySchema.CreateProductWarrantyRequest) =>
			createProductWarranty({ data: payload }),
	});

export const useUpdateWarrantyMutation = () =>
	useMutation({
		mutationFn: (payload: productWarrantySchema.UpdateProductWarrantyRequest) =>
			updateProductWarranty({ data: payload }),
	});

export const useDeleteWarrantyMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteProductWarrantyById({ data: { id: Number(id) } }),
	});
