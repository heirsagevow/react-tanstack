import { redirect } from '@tanstack/react-router';
import {
	createMiddleware,
	registerGlobalMiddleware,
} from '@tanstack/react-start';

const errorHandlingMiddleware = createMiddleware({ type: 'function' }).server(
	async ({ next }) => {
		try {
			return await next();
		} catch (error: any) {
			if (error?.statusCode === 401) {
				throw redirect({ to: '/login' });
			}
			throw error;
		}
	},
);

registerGlobalMiddleware({
	middleware: [errorHandlingMiddleware],
});
