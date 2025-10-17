import type { productVariantSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import {
	createProductVariant,
	deleteProductVariantById,
	updateProductVariant,
} from './variant.service';

export const useCreateVariantMutation = () =>
	useMutation({
		mutationFn: (payload: productVariantSchema.CreateProductVariantRequest) =>
			createProductVariant({ data: payload }),
	});

export const useUpdateVariantMutation = () =>
	useMutation({
		mutationFn: (payload: productVariantSchema.UpdateProductVariantRequest) =>
			updateProductVariant({ data: payload }),
	});

export const useDeleteVariantMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteProductVariantById({ data: { id: Number(id) } }),
	});
