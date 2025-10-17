import type { authSchema } from '@/schemas';
import { useMutation } from '@tanstack/react-query';
import { login, logout } from './auth.service';

export const useLoginMutation = () =>
	useMutation({
		mutationFn: (payload: authSchema.LoginRequest) => login({ data: payload }),
	});

export const useLogoutMutation = () =>
	useMutation({
		mutationFn: () => logout(),
	});
