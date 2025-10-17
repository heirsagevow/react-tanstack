import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { productBrandSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createProductBrand = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-brand.add')])
	.validator(productBrandSchema.CreateProductBrandRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.productBrand.checkDuplicateProductBrandName(
					payload.name,
				);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: [t.m_brand_name_already_exists()],
						},
					],
				});
			}

			const productBrandId = await postgresRepo.productBrand.createProductBrand({
				...payload,
				createdBy: session.userId.toString(),
			});

			const res: productBrandSchema.CreateProductBrandResponse = {
				productBrandId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductBrandById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-brand.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productBrandId } }) => {
		try {
			const productBrand =
				await postgresRepo.productBrand.getProductBrandById(productBrandId);
			if (!productBrand) {
				throw httpErrors.notFound({ message: t.m_brand_not_found() });
			}

			return productBrand;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductBrandList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-brand.view')])
	.validator(productBrandSchema.GetListProductBrandRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.productBrand.getProductBrandList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductBrandOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const productBrandOptions =
				await postgresRepo.productBrand.getProductBrandOptions();

			return productBrandOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateProductBrand = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-brand.edit')])
	.validator(productBrandSchema.UpdateProductBrandRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const productBrandId = payload.id;

			const productBrand =
				await postgresRepo.productBrand.getProductBrandById(productBrandId);
			if (!productBrand) {
				throw httpErrors.notFound({ message: t.m_brand_not_found() });
			}

			if (productBrand.name !== payload.name) {
				const isDuplicate =
					await postgresRepo.productBrand.checkDuplicateProductBrandName(
						payload.name,
					);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_brand_name_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.productBrand.updateProductBrandById(productBrandId, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteProductBrandById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-brand.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productBrandId } }) => {
		try {
			const productBrand =
				await postgresRepo.productBrand.getProductBrandById(productBrandId);
			if (!productBrand) {
				throw httpErrors.notFound({ message: t.m_brand_not_found() });
			}

			await postgresRepo.productBrand.deleteProductBrandById(productBrandId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
