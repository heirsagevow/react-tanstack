import type { contactSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import {
	createCustomer,
	deleteCustomerById,
	updateCustomer,
} from './customer.service';

export const useCreateCustomerMutation = () =>
	useMutation({
		mutationFn: (payload: contactSchema.CreateContactRequest) =>
			createCustomer({ data: payload }),
	});

export const useUpdateCustomerMutation = () =>
	useMutation({
		mutationFn: (payload: contactSchema.UpdateContactRequest) =>
			updateCustomer({ data: payload }),
	});

export const useDeleteCustomerMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteCustomerById({ data: { id: Number(id) } }),
	});
