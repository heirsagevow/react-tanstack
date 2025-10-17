import { db } from '@/integrations/drizzle/db';
import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { productVariantSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createProductVariant = createServerFn({
	method: 'POST',
})
	.middleware([localeMiddleware, PBAC('product-variant.add')])
	.validator(productVariantSchema.CreateProductVariantRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicateName =
				await postgresRepo.productVariant.checkDuplicateProductVariantName(
					payload.basicInfo.name,
				);
			if (isDuplicateName) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'basicInfo.name',
							messages: [t.m_variant_name_already_exists()],
						},
					],
				});
			}

			let productVariantId = 0;

			await db.transaction(async (tx) => {
				productVariantId = await postgresRepo.productVariant.createProductVariant(
					{
						...payload.basicInfo,
						createdBy: session.userId.toString(),
					},
					tx,
				);

				await postgresRepo.productVariantValue.createProductVariantValues(
					payload.values.map((v) => ({
						productVariantId,
						value: v.value,
						createdBy: session.userId.toString(),
					})),
					tx,
				);
			});

			const res: productVariantSchema.CreateProductVariantResponse = {
				productVariantId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductVariantById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-variant.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id } }) => {
		try {
			const variant = await postgresRepo.productVariant.getProductVariantById(id);
			if (!variant) {
				throw httpErrors.notFound({ message: t.m_variant_not_found() });
			}

			const values =
				await postgresRepo.productVariantValue.getProductVariantValuesByVariantId(
					id,
				);

			return {
				basicInfo: variant,
				values,
			};
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductVariantList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-variant.view')])
	.validator(productVariantSchema.GetListProductVariantRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.productVariant.getProductVariantList(params);

			const formattedData = data.productVariants.map(async (variant) => ({
				...variant,
				values: await postgresRepo.productVariantValue
					.getProductVariantValuesByVariantId(variant.id)
					.then((values) => values.map((v) => v.value)),
			}));

			const res: productVariantSchema.GetProductVariantListResponse = {
				pagination: data.pagination,
				productVariants: await Promise.all(formattedData),
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductVariantOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const productVariantOptions =
				await postgresRepo.productVariant.getProductVariantOptions();

			return productVariantOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateProductVariant = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-variant.edit')])
	.validator(productVariantSchema.UpdateProductVariantRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const variant = await postgresRepo.productVariant.getProductVariantById(
				payload.basicInfo.id,
			);
			if (!variant) {
				throw httpErrors.notFound({ message: t.m_variant_not_found() });
			}

			if (variant.name !== payload.basicInfo.name) {
				const isDuplicate =
					await postgresRepo.productVariant.checkDuplicateProductVariantName(
						payload.basicInfo.name,
					);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'basicInfo.name',
								messages: [t.m_variant_name_already_exists()],
							},
						],
					});
				}
			}

			const existingValues =
				await postgresRepo.productVariantValue.getProductVariantValuesByVariantId(
					payload.basicInfo.id,
				);

			const existingValueIds = existingValues.map((v) => v.id);

			await db.transaction(async (tx) => {
				await postgresRepo.productVariant.updateProductVariantById(
					payload.basicInfo.id,
					{
						...payload.basicInfo,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				if (existingValueIds.length > 0) {
					await postgresRepo.productVariantValue.deleteProductVariantValues(
						existingValueIds,
						tx,
					);
				}

				if (payload.values.length > 0) {
					await postgresRepo.productVariantValue.createProductVariantValues(
						payload.values.map((v) => ({
							productVariantId: payload.basicInfo.id,
							value: v.value,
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

export const deleteProductVariantById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-variant.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id } }) => {
		try {
			const variant = await postgresRepo.productVariant.getProductVariantById(id);
			if (!variant) {
				throw httpErrors.notFound({ message: t.m_variant_not_found() });
			}

			const values =
				await postgresRepo.productVariantValue.getProductVariantValuesByVariantId(
					id,
				);

			const valueIds = values.map((v: any) => v.id);

			await db.transaction(async (tx) => {
				if (valueIds.length > 0) {
					await postgresRepo.productVariantValue.deleteProductVariantValues(
						valueIds,
						tx,
					);
				}

				await postgresRepo.productVariant.deleteProductVariantById(id, tx);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
