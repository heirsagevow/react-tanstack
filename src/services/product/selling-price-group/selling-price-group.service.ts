import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { sellingPriceGroupSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createSellingPriceGroup = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('selling-price-group.add')])
	.validator(sellingPriceGroupSchema.CreateSellingPriceGroupRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const sellingPriceGroupId =
				await postgresRepo.sellingPriceGroup.createSellingPriceGroup({
					...payload,
					createdBy: session.userId.toString(),
				});

			const res: sellingPriceGroupSchema.CreateSellingPriceGroupResponse = {
				sellingPriceGroupId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getSellingPriceGroupById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('selling-price-group.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: sellingPriceGroupId } }) => {
		try {
			const sellingPriceGroup =
				await postgresRepo.sellingPriceGroup.getSellingPriceGroupById(
					sellingPriceGroupId,
				);

			if (!sellingPriceGroup) {
				throw httpErrors.notFound({ message: t.m_selling_price_group_not_found() });
			}

			return sellingPriceGroup;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getSellingPriceGroupList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('selling-price-group.view')])
	.validator(sellingPriceGroupSchema.GetListSellingPriceGroupRequest)
	.handler(async ({ data: params }) => {
		try {
			const data =
				await postgresRepo.sellingPriceGroup.getSellingPriceGroupList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getSellingPriceGroupOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const sellingPriceGroupOptions =
				await postgresRepo.sellingPriceGroup.getSellingPriceGroupOptions();

			return sellingPriceGroupOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateSellingPriceGroup = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('selling-price-group.edit')])
	.validator(sellingPriceGroupSchema.UpdateSellingPriceGroupRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const sellingPriceGroupId = payload.id;

			const sellingPriceGroup =
				await postgresRepo.sellingPriceGroup.getSellingPriceGroupById(
					sellingPriceGroupId,
				);
			if (!sellingPriceGroup) {
				throw httpErrors.notFound({ message: t.m_selling_price_group_not_found() });
			}

			await postgresRepo.sellingPriceGroup.updateSellingPriceGroupById(
				sellingPriceGroupId,
				{
					...payload,
					updatedBy: session.userId.toString(),
					updatedAt: new Date(),
				},
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteSellingPriceGroupById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('selling-price-group.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: sellingPriceGroupId } }) => {
		try {
			const sellingPriceGroup =
				await postgresRepo.sellingPriceGroup.getSellingPriceGroupById(
					sellingPriceGroupId,
				);
			if (!sellingPriceGroup) {
				throw httpErrors.notFound({ message: t.m_selling_price_group_not_found() });
			}

			await postgresRepo.sellingPriceGroup.deleteSellingPriceGroupById(
				sellingPriceGroupId,
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
