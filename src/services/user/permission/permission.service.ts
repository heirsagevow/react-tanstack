import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { permissionSchema } from '@/schemas';
import { SessionProtection, localeMiddleware } from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';

export const getPermissionList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.validator(permissionSchema.GetListPermissionRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.permission.getPermissionList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
