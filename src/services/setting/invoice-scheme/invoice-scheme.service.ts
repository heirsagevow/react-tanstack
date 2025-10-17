import { db } from '@/integrations/drizzle/db';
import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { invoiceSchemeSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createInvoiceScheme = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('invoice-scheme.add')])
	.validator(invoiceSchemeSchema.CreateInvoiceSchemeRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.invoiceScheme.checkDuplicateInvoiceScheme(payload.name);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{ path: 'name', messages: [t.m_invoice_scheme_already_exists()] },
					],
				});
			}

			let invoiceSchemeId = 0;

			await db.transaction(async (tx) => {
				if (payload.isDefault) {
					await postgresRepo.invoiceScheme.unsetDefaultInvoiceScheme(tx);
				}

				invoiceSchemeId = await postgresRepo.invoiceScheme.createInvoiceScheme(
					{
						...payload,
						createdBy: session.userId.toString(),
					},
					tx,
				);
			});

			const res: invoiceSchemeSchema.CreateInvoiceSchemeResponse = {
				invoiceSchemeId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getInvoiceSchemeById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('invoice-scheme.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: invoiceSchemeId } }) => {
		try {
			const invoiceScheme =
				await postgresRepo.invoiceScheme.getInvoiceSchemeById(invoiceSchemeId);
			if (!invoiceScheme) {
				throw httpErrors.notFound({
					message: t.m_invoice_scheme_not_found(),
				});
			}

			return invoiceScheme;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getInvoiceSchemeList = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('invoice-scheme.view')])
	.validator(invoiceSchemeSchema.GetListInvoiceSchemesRequest)
	.handler(async ({ data }) => {
		try {
			const invoiceSchemes =
				await postgresRepo.invoiceScheme.getInvoiceSchemeList(data);

			return invoiceSchemes;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getInvoiceSchemeOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const invoiceSchemeOptions =
				await postgresRepo.invoiceScheme.getInvoiceSchemeOptions();

			return invoiceSchemeOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateInvoiceScheme = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('invoice-scheme.edit')])
	.validator(invoiceSchemeSchema.UpdateInvoiceSchemeRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const invoiceSchemeId = payload.id;

			const invoiceScheme =
				await postgresRepo.invoiceScheme.getInvoiceSchemeById(invoiceSchemeId);
			if (!invoiceScheme) {
				throw httpErrors.notFound({
					message: t.m_invoice_scheme_not_found(),
				});
			}

			if (invoiceScheme.name !== payload.name) {
				const isDuplicate =
					await postgresRepo.invoiceScheme.checkDuplicateInvoiceScheme(payload.name);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_invoice_scheme_already_exists()],
							},
						],
					});
				}
			}

			await db.transaction(async (tx) => {
				if (payload.isDefault) {
					await postgresRepo.invoiceScheme.unsetDefaultInvoiceScheme(tx);
				}

				await postgresRepo.invoiceScheme.updateInvoiceSchemeById(
					invoiceSchemeId,
					{
						name: payload.name,
						prefix: payload.prefix,
						format: payload.format,
						startFrom: payload.startFrom,
						numberOfDigits: payload.numberOfDigits,
						isDefault: payload.isDefault,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteInvoiceSchemeById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('invoice-scheme.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: invoiceSchemeId } }) => {
		try {
			const invoiceScheme =
				await postgresRepo.invoiceScheme.getInvoiceSchemeById(invoiceSchemeId);
			if (!invoiceScheme) {
				throw httpErrors.notFound({
					message: t.m_invoice_scheme_not_found(),
				});
			}

			await postgresRepo.invoiceScheme.deleteInvoiceSchemeById(invoiceSchemeId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getDefaultInvoiceScheme = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const defaultInvoiceScheme =
				await postgresRepo.invoiceScheme.getDefaultInvoiceScheme();
			if (!defaultInvoiceScheme) {
				throw httpErrors.notFound({ message: t.m_invoice_scheme_not_found() });
			}

			return defaultInvoiceScheme;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
