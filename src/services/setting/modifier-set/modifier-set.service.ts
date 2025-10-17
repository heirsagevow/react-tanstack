import { db } from '@/integrations/drizzle/db';
import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { modifierSetSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createModifierSet = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('modifier-set.add')])
	.validator(modifierSetSchema.CreateModifierSetRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate = await postgresRepo.modifierSet.checkDuplicateModifierSet(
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

			const modifierSetId = await postgresRepo.modifierSet.createModifierSet({
				...payload,
				createdBy: session.userId.toString(),
			});

			const res: modifierSetSchema.CreateModifierSetResponse = {
				modifierSetId,
			};
			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getModifierSetById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('modifier-set.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: modifierSetId } }) => {
		try {
			const modifierSet =
				await postgresRepo.modifierSet.getModifierSetById(modifierSetId);
			if (!modifierSet) {
				throw httpErrors.notFound({ message: t.m_modifier_set_not_found() });
			}

			return modifierSet;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getModifierSetList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('modifier-set.view')])
	.validator(modifierSetSchema.GetListModifierSetRequest)
	.handler(async ({ data: payload }) => {
		try {
			const data = await postgresRepo.modifierSet.getModifierSetList(payload);

			if (data.modifierSets.length === 0) {
				return data;
			}

			const groupedModifierProducts =
				await postgresRepo.modifierSet.getGroupedModifierProductsByMultipleModifierSetIds(
					data.modifierSets.map((ms) => ms.id),
				);

			data.modifierSets = data.modifierSets.map((modifierSet) => ({
				...modifierSet,
				products:
					groupedModifierProducts.find((g) => g.id === modifierSet.id)?.products ||
					[],
			}));

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getModifierSetOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const modifierSetOptions =
				await postgresRepo.modifierSet.getModifierSetOptions();

			return modifierSetOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateModifierSet = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('modifier-set.edit')])
	.validator(modifierSetSchema.UpdateModifierSetRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const modifierSetId = payload.id;

			const modifierSet =
				await postgresRepo.modifierSet.getModifierSetById(modifierSetId);
			if (!modifierSet) {
				throw httpErrors.notFound({ message: t.m_modifier_set_not_found() });
			}

			if (payload.name !== modifierSet.name) {
				const isDuplicate =
					await postgresRepo.modifierSet.checkDuplicateModifierSet(payload.name);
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
			}

			await postgresRepo.modifierSet.updateModifierSetById(modifierSetId, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteModifierSet = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('modifier-set.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: modifierSetId } }) => {
		try {
			const modifierSet =
				await postgresRepo.modifierSet.getModifierSetById(modifierSetId);
			if (!modifierSet) {
				throw httpErrors.notFound({ message: t.m_modifier_set_not_found() });
			}

			await postgresRepo.modifierSet.deleteModifierSetById(modifierSetId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const manageModifierProducts = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('modifier-set.manage-products')])
	.validator(modifierSetSchema.manageModifierProductsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const modifierSet = await postgresRepo.modifierSet.getModifierSetById(
				payload.id,
			);
			if (!modifierSet) {
				throw httpErrors.notFound({ message: t.m_modifier_set_not_found() });
			}

			await db.transaction(async (tx) => {
				await postgresRepo.modifierSet.deleteModifierProductsByModifierSetId(
					payload.id,
					tx,
				);

				if (payload.productIds.length > 0) {
					await postgresRepo.modifierSet.bulkCreateModifierProducts(
						payload.productIds.map((productId) => ({
							modifierSetId: payload.id,
							productId,
							createdBy: session.userId.toString(),
						})),
						tx,
					);
				}
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
