import { objectToFormData } from '@/lib/form-data';
import { productSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import { createProduct } from './product.service';

export const useCreateProductMutation = () =>
	useMutation({
		mutationFn: (payload: productSchema.CreateProductRequest) => {
			const formData = objectToFormData(
				payload,
				productSchema.CreateProductRequest,
			);
			return createProduct({ data: formData });
		},
	});
