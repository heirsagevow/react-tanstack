import { objectToFormData } from '@/lib/form-data';
import { userSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import { createUser, deleteUserById, updateUser } from './user.service';

export const useCreateUserMutation = () =>
	useMutation({
		mutationFn: (payload: userSchema.CreateUserRequest) => {
			const formData = objectToFormData(payload, userSchema.CreateUserRequest);
			return createUser({ data: formData });
		},
	});

export const useUpdateUserMutation = () =>
	useMutation({
		mutationFn: (payload: userSchema.UpdateUserRequest) => {
			const formData = objectToFormData(payload, userSchema.UpdateUserRequest);
			return updateUser({ data: formData });
		},
	});

export const useDeleteUserMutation = () =>
	useMutation({
		mutationFn: (id: number | string) =>
			deleteUserById({ data: { id: Number(id) } }),
	});
