import { db } from '@/integrations/drizzle/db';
import { t } from '@/integrations/translate';
import { formDataToObject } from '@/lib/form-data';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo, s3Repo } from '@/repositories';
import { invoiceLayoutSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createInvoiceLayout = createServerFn({
	method: 'POST',
})
	.middleware([localeMiddleware, PBAC('invoice-layout.add')])
	.validator((data: FormData) => {
		return formDataToObject(data, invoiceLayoutSchema.CreateInvoiceLayoutRequest);
	})
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.invoiceLayout.checkDuplicateInvoiceLayout(payload.name);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{ path: 'name', messages: [t.m_invoice_layout_already_exists()] },
					],
				});
			}

			const { logo, ...generalSettings } = payload.generalSettings;

			const logoUrl = logo
				? await s3Repo.invoiceLayoutLogo.uploadFile(logo)
				: null;

			let invoiceLayoutId = 0;

			await db.transaction(async (tx) => {
				if (payload.isDefault) {
					await postgresRepo.invoiceLayout.unsetDefaultInvoiceLayout(tx);
				}

				invoiceLayoutId = await postgresRepo.invoiceLayout.createInvoiceLayout(
					{
						...payload,
						generalSettings: {
							...generalSettings,
							logoUrl,
						},
						createdBy: session.userId.toString(),
					},
					tx,
				);
			});

			const res: invoiceLayoutSchema.CreateInvoiceLayoutResponse = {
				invoiceLayoutId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getInvoiceLayoutById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('invoice-layout.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: invoiceLayoutId } }) => {
		try {
			const invoiceLayout =
				await postgresRepo.invoiceLayout.getInvoiceLayoutById(invoiceLayoutId);
			if (!invoiceLayout) {
				throw httpErrors.notFound({ message: t.m_invoice_layout_not_found() });
			}

			const logoUrl = invoiceLayout.generalSettings.logoUrl
				? await s3Repo.invoiceLayoutLogo.getUrl(
						invoiceLayout.generalSettings.logoUrl as any,
					)
				: null;

			return {
				...invoiceLayout,
				generalSettings: {
					...invoiceLayout.generalSettings,
					logoUrl,
				},
			} as any;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getInvoiceLayoutList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('invoice-layout.view')])
	.validator(invoiceLayoutSchema.GetListInvoiceLayoutRequest)
	.handler(async ({ data: payload }) => {
		try {
			const data = await postgresRepo.invoiceLayout.getInvoiceLayoutList(payload);

			const businessLocationInvoiceLayouts =
				await postgresRepo.businessLocation.getListBusinessLocationInvoiceLayout();

			const invoiceLayoutsWithUsage = data.invoiceLayouts.map((invoiceLayout) => {
				const usedInBusinessLocations = businessLocationInvoiceLayouts
					.filter(
						(businessLocation) =>
							businessLocation.posInvoiceLayoutId === invoiceLayout.id ||
							businessLocation.saleInvoiceLayoutId === invoiceLayout.id,
					)
					.map((businessLocation) => ({
						businessLocationId: businessLocation.id,
						businessLocationName: businessLocation.name,
					}));

				return {
					...invoiceLayout,
					usedInBusinessLocations,
				};
			});

			return {
				...data,
				invoiceLayouts: invoiceLayoutsWithUsage,
			};
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getInvoiceLayoutOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const invoiceLayoutOptions =
				await postgresRepo.invoiceLayout.getInvoiceLayoutOptions();

			return invoiceLayoutOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateInvoiceLayout = createServerFn({
	method: 'POST',
})
	.middleware([localeMiddleware, PBAC('invoice-layout.edit')])
	.validator((data: FormData) => {
		return formDataToObject(data, invoiceLayoutSchema.UpdateInvoiceLayoutRequest);
	})
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const invoiceLayoutId = payload.id;

			const invoiceLayout =
				await postgresRepo.invoiceLayout.getInvoiceLayoutById(invoiceLayoutId);
			if (!invoiceLayout) {
				throw httpErrors.notFound({ message: t.m_invoice_layout_not_found() });
			}

			if (invoiceLayout.name !== payload.name) {
				const isDuplicate =
					await postgresRepo.invoiceLayout.checkDuplicateInvoiceLayout(payload.name);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{ path: 'name', messages: [t.m_invoice_layout_already_exists()] },
						],
					});
				}
			}

			const { logo, ...generalSettings } = payload.generalSettings;

			const logoUrl = logo
				? await s3Repo.invoiceLayoutLogo.uploadFile(logo)
				: invoiceLayout.generalSettings.logoUrl;

			await db.transaction(async (tx) => {
				if (payload.isDefault) {
					await postgresRepo.invoiceLayout.unsetDefaultInvoiceLayout(tx);
				}

				await postgresRepo.invoiceLayout.updateInvoiceLayoutById(
					invoiceLayoutId,
					{
						...payload,
						generalSettings: {
							...generalSettings,
							logoUrl,
						},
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

export const deleteInvoiceLayoutById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('invoice-layout.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: invoiceLayoutId } }) => {
		try {
			const invoiceLayout =
				await postgresRepo.invoiceLayout.getInvoiceLayoutById(invoiceLayoutId);
			if (!invoiceLayout) {
				throw httpErrors.notFound({ message: t.m_invoice_layout_not_found() });
			}

			await postgresRepo.invoiceLayout.deleteInvoiceLayoutById(invoiceLayoutId);

			await s3Repo.invoiceLayoutLogo.deleteFile(
				invoiceLayout.generalSettings.logoUrl as any,
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getDefaultInvoiceLayout = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const invoiceLayout =
				await postgresRepo.invoiceLayout.getDefaultInvoiceLayout();
			if (!invoiceLayout) {
				throw httpErrors.notFound({ message: t.m_invoice_layout_not_found() });
			}

			const logoUrl = invoiceLayout.generalSettings.logoUrl
				? await s3Repo.invoiceLayoutLogo.getUrl(
						invoiceLayout.generalSettings.logoUrl as any,
					)
				: null;

			return {
				...invoiceLayout,
				generalSettings: {
					...invoiceLayout.generalSettings,
					logoUrl,
				},
			} as any;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
