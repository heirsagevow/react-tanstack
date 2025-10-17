import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { taxRateSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createTaxRate = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('tax-rate.add')])
	.validator(taxRateSchema.CreateTaxRateRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate = await postgresRepo.taxRate.checkDuplicateTaxRate(
				payload.name,
			);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: [t.m_modifier_set_already_exists()],
						},
					],
				});
			}

			const taxRateId = await postgresRepo.taxRate.createTaxRate({
				...payload,
				createdBy: session.userId.toString(),
			});

			const res: taxRateSchema.CreateTaxRateResponse = {
				taxRateId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTaxRateById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('tax-rate.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: taxRateId } }) => {
		try {
			const taxRate = await postgresRepo.taxRate.getTaxRateById(taxRateId);
			if (!taxRate) {
				throw httpErrors.notFound({ message: t.m_tax_rate_not_found() });
			}

			return taxRate;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTaxRateList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('tax-rate.view')])
	.validator(taxRateSchema.GetListTaxRateRequest)
	.handler(async ({ data: payload }) => {
		try {
			const data = await postgresRepo.taxRate.getTaxRateList(payload);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTaxRateOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.taxRate.getTaxRateOptions();

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateTaxRate = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('tax-rate.edit')])
	.validator(taxRateSchema.UpdateTaxRateRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const taxRateId = payload.id;

			const taxRate = await postgresRepo.taxRate.getTaxRateById(taxRateId);
			if (!taxRate) {
				throw httpErrors.notFound({ message: t.m_tax_rate_not_found() });
			}

			if (payload.name !== taxRate.name) {
				const isDuplicate = await postgresRepo.taxRate.checkDuplicateTaxRate(
					payload.name,
				);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_tax_rate_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.taxRate.updateTaxRate(taxRateId, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteTaxRate = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('tax-rate.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: taxRateId } }) => {
		try {
			const taxRate = await postgresRepo.taxRate.getTaxRateById(taxRateId);
			if (!taxRate) {
				throw httpErrors.notFound({ message: t.m_tax_rate_not_found() });
			}

			await postgresRepo.taxRate.deleteTaxRate(taxRateId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
