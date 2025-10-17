import { authSchema } from '@/schemas';
import {
	forceLogoutAllUsers,
	forceLogoutUser,
	getSession,
	login,
	logout,
} from '@/services/auth/auth.service';
import { z } from 'zod';

const AuthCollection = {
	name: 'Auth',
	items: [
		{
			name: 'Login',
			description: 'Login user',
			requiresAuth: false,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: authSchema.LoginRequest,
			serverFunction: login,
			templates: [
				{
					name: 'Invalid Credentials',
					data: {
						username: 'wrong@user.com',
						password: 'wrongpass',
					},
				},
			],
		},
		{
			name: 'Logout',
			description: 'Logout user',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: logout,
		},
		{
			name: 'Get Session',
			description: 'Get current user session',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getSession,
		},
		{
			name: 'Force Logout User',
			description: 'Force logout a specific user by user ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({
				userId: z.number().min(1),
			}),
			serverFunction: forceLogoutUser,
		},
		{
			name: 'Force Logout All Users',
			description: 'Force logout all users',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: forceLogoutAllUsers,
		},
	],
};

export default AuthCollection;
