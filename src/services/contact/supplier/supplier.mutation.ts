import type { contactSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import {
	createSupplier,
	deleteSupplierById,
	updateSupplier,
} from './supplier.service';

export const useCreateSupplierMutation = () =>
	useMutation({
		mutationFn: (payload: contactSchema.CreateContactRequest) =>
			createSupplier({ data: payload }),
	});

export const useUpdateSupplierMutation = () =>
	useMutation({
		mutationFn: (payload: contactSchema.UpdateContactRequest) =>
			updateSupplier({ data: payload }),
	});

export const useDeleteSupplierMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteSupplierById({ data: { id: Number(id) } }),
	});
