import { t } from '@/integrations/translate';
import { z } from 'zod';
import { Role } from './user/schema.role';
import { User } from './user/schema.user';

export const SessionRole = Role.pick({
	id: true,
	name: true,
}).extend({
	permissions: z.array(
		z.string({
			invalid_type_error: t.m_permission_invalid_string(),
			required_error: t.m_permission_required(),
		}),
	),
});

export type SessionRole = z.infer<typeof SessionRole>;

export const SessionUser = User.pick({
	id: true,
	firstName: true,
	lastName: true,
	username: true,
	email: true,
	profileImageUrl: true,
}).extend({
	roleId: z
		.number({
			invalid_type_error: t.m_role_id_invalid_number(),
			required_error: t.m_role_id_required(),
		})
		.int(t.m_role_id_invalid_int())
		.positive(t.m_role_id_invalid_positive()),
	role: SessionRole.optional(),
});

export type SessionUser = z.infer<typeof SessionUser>;

export const Session = z
	.object({
		id: z.string({
			invalid_type_error: t.m_id_invalid_string(),
			required_error: t.m_id_required({ field: 'id' }),
		}),
		userId: z
			.number({
				invalid_type_error: t.m_user_id_invalid_number(),
				required_error: t.m_user_id_required(),
			})
			.int(t.m_user_id_invalid_int())
			.positive(t.m_user_id_invalid_positive()),
		ipAddress: z
			.string({
				invalid_type_error: t.m_ip_address_invalid_string(),
			})
			.min(7, t.m_ip_address_minimal_character({ count: 7 }))
			.max(45, t.m_ip_address_maximal_character({ count: 45 }))
			.nullable()
			.optional(),
		userAgent: z
			.string({
				invalid_type_error: t.m_user_agent_invalid_string(),
			})
			.max(255, t.m_user_agent_maximal_character({ count: 255 }))
			.nullable()
			.optional(),
		expiresAt: z.coerce.date(),
	})
	.extend({
		user: SessionUser.optional(),
	});

export type Session = z.infer<typeof Session>;
