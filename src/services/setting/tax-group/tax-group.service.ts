import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { taxGroupSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createTaxGroup = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('tax-group.add')])
	.validator(taxGroupSchema.CreateTaxGroupRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate = await postgresRepo.taxGroup.checkDuplicateTaxGroup(
				payload.name,
			);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: [t.m_tax_group_already_exists()],
						},
					],
				});
			}

			const taxGroupId = await postgresRepo.taxGroup.createTaxGroup({
				...payload,
				createdBy: session.userId.toString(),
			});

			const res: taxGroupSchema.CreateTaxGroupResponse = {
				taxGroupId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTaxGroupById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('tax-group.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: taxGroupId } }) => {
		try {
			const taxGroup = await postgresRepo.taxGroup.getTaxGroupById(taxGroupId);
			if (!taxGroup) {
				throw httpErrors.notFound({ message: t.m_tax_group_not_found() });
			}

			if (taxGroup.taxIds && taxGroup.taxIds.length > 0) {
				const taxes = await postgresRepo.taxRate.getTaxRatesByMultipleIds(
					taxGroup.taxIds,
				);

				return {
					...taxGroup,
					taxRate: taxes
						.reduce((acc, tax) => acc + Number.parseFloat(tax.rate), 0)
						.toFixed(2),
				};
			}

			return {
				...taxGroup,
				taxRate: '0.00',
			};
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTaxGroupList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('tax-group.view')])
	.validator(taxGroupSchema.GetTaxGroupListRequest)
	.handler(async ({ data: payload }) => {
		try {
			const data = await postgresRepo.taxGroup.getTaxGroupList(payload);
			const res = [];

			for (const tg of data.taxGroups) {
				if (tg.taxIds && tg.taxIds.length > 0) {
					const taxes = await postgresRepo.taxRate.getTaxRatesByMultipleIds(
						tg.taxIds,
					);

					res.push({
						...tg,
						taxRate: taxes
							.reduce((acc, tax) => acc + Number.parseFloat(tax.rate), 0)
							.toFixed(2),
						subTaxes: taxes,
					});
				} else {
					res.push({ ...tg, taxRate: '0.00', subTaxes: [] });
				}
			}

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTaxGroupOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.taxGroup.getTaxGroupOptions();
			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateTaxGroup = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('tax-group.edit')])
	.validator(taxGroupSchema.UpdateTaxGroupRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const taxGroupId = payload.id;

			const taxGroup = await postgresRepo.taxGroup.getTaxGroupById(taxGroupId);
			if (!taxGroup) {
				throw httpErrors.notFound({ message: t.m_tax_group_not_found() });
			}

			if (payload.name !== taxGroup.name) {
				const isDuplicate = await postgresRepo.taxGroup.checkDuplicateTaxGroup(
					payload.name,
				);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_tax_group_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.taxGroup.updateTaxGroup(taxGroupId, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});

			return {
				id: taxGroupId,
			};
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteTaxGroup = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('tax-group.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: taxGroupId } }) => {
		try {
			const taxGroup = await postgresRepo.taxGroup.getTaxGroupById(taxGroupId);
			if (!taxGroup) {
				throw httpErrors.notFound({ message: t.m_tax_group_not_found() });
			}

			await postgresRepo.taxGroup.deleteTaxGroup(taxGroupId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
