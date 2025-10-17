import { t } from '@/integrations/translate';
import { setResponseStatus } from '@tanstack/react-start/server';

export class HttpError extends Error {
	statusCode: number;
	errors?: any;

	constructor({
		message,
		statusCode,
		errors,
	}: {
		message: string;
		statusCode: number;
		errors?: any;
	}) {
		super(message);
		this.name = new.target.name;
		this.statusCode = statusCode;
		this.errors = errors;

		if (Error.captureStackTrace) {
			Error.captureStackTrace(this, new.target);
		}
	}
}

function createHttpError({
	message,
	statusCode,
	errors,
}: {
	message: string;
	statusCode: number;
	errors?: any;
}) {
	if (errors instanceof HttpError) {
		return errors;
	}

	setResponseStatus(statusCode);
	return new HttpError({
		message: message,
		statusCode: statusCode,
		errors: errors,
	});
}

export function badRequest({ message = 'Bad Request' }: { message?: string }) {
	return createHttpError({
		message: message,
		statusCode: 400,
	});
}

export function unauthorized({
	message = 'Unauthorized',
}: {
	message?: string;
	errors?: any;
}) {
	return createHttpError({
		message: message,
		statusCode: 401,
	});
}

export function forbidden({
	message = 'Forbidden',
}: {
	message?: string;
	errors?: any;
}) {
	return createHttpError({
		message: message,
		statusCode: 403,
	});
}

export function notFound({ message = 'Not Found' }: { message?: string }) {
	return createHttpError({
		message: message,
		statusCode: 404,
	});
}

export function validationError({
	message = 'Validation Error',
	errors,
}: {
	message?: string;
	errors: { path: string; messages: string[] }[];
}) {
	const formattedErrors = errors.map(({ path, messages }) => ({
		path,
		message: messages.join(', '),
	}));

	return createHttpError({
		message: message,
		statusCode: 422,
		errors: formattedErrors,
	});
}

export function invalidAccountError() {
	return validationError({
		errors: [
			{
				path: 'username',
				messages: [t.m_username_or_password_incorrect()],
			},
			{
				path: 'password',
				messages: [t.m_username_or_password_incorrect()],
			},
		],
	});
}

export function internalServerError({
	message = 'Internal Server Error',
	errors,
}: {
	message?: string;
	errors: any;
}) {
	return createHttpError({
		message: message,
		statusCode: 500,
		errors: errors,
	});
}
