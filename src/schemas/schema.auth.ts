import { t } from '@/integrations/translate';
import { z } from 'zod';

export const LoginRequest = z.object({
	username: z
		.string({
			invalid_type_error: t.m_username_invalid_string(),
			required_error: t.m_username_required(),
		})
		.min(3, t.m_username_minimal_character({ count: 3 })),
	password: z
		.string({
			invalid_type_error: t.m_password_invalid_string(),
			required_error: t.m_password_required(),
		})
		.min(8, t.m_password_minimal_character({ count: 8 })),
});

export type LoginRequest = z.infer<typeof LoginRequest>;

export const ForgotPasswordRequest = z.object({
	email: z
		.string({
			invalid_type_error: t.m_email_invalid_string(),
			required_error: t.m_email_required(),
		})
		.email({
			message: t.m_email_invalid_format(),
		}),
});

export type ForgotPasswordRequest = z.infer<typeof ForgotPasswordRequest>;
