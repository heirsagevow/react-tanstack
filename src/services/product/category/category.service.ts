import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { productCategorySchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createProductCategory = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-category.add')])
	.validator(productCategorySchema.CreateProductCategoryRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicateName =
				await postgresRepo.productCategory.checkDuplicateProductCategoryName(
					payload.name,
				);
			if (isDuplicateName) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: [t.m_category_name_already_exists()],
						},
					],
				});
			}

			if (payload.code) {
				const isDuplicateCode =
					await postgresRepo.productCategory.checkDuplicateProductCategoryCode(
						payload.code,
					);
				if (isDuplicateCode) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'code',
								messages: [t.m_category_code_already_exists()],
							},
						],
					});
				}
			}

			const productCategoryId =
				await postgresRepo.productCategory.createProductCategory({
					...payload,
					createdBy: session.userId.toString(),
				});

			const res: productCategorySchema.CreateProductCategoryResponse = {
				productCategoryId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductCategoryById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-category.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productCategoryId } }) => {
		try {
			const productCategory =
				await postgresRepo.productCategory.getProductCategoryById(
					productCategoryId,
				);
			if (!productCategory) {
				throw httpErrors.notFound({ message: t.m_category_not_found() });
			}

			return productCategory;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductCategoryList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-category.view')])
	.validator(productCategorySchema.GetListProductCategoryRequest)
	.handler(async ({ data: params }) => {
		try {
			const data =
				await postgresRepo.productCategory.getProductCategoryList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductCategoryOptions = createServerFn({
	method: 'GET',
})
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const productCategoryOptions =
				await postgresRepo.productCategory.getProductCategoryOptions();

			return productCategoryOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateProductCategory = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-category.edit')])
	.validator(productCategorySchema.UpdateProductCategoryRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const productCategoryId = payload.id;

			const productCategory =
				await postgresRepo.productCategory.getProductCategoryById(
					productCategoryId,
				);
			if (!productCategory) {
				throw httpErrors.notFound({ message: t.m_category_not_found() });
			}

			if (productCategory.name !== payload.name) {
				const isDuplicateName =
					await postgresRepo.productCategory.checkDuplicateProductCategoryName(
						payload.name,
					);
				if (isDuplicateName) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_category_name_already_exists()],
							},
						],
					});
				}
			}

			if (payload.code && productCategory.code !== payload.code) {
				const isDuplicateCode =
					await postgresRepo.productCategory.checkDuplicateProductCategoryCode(
						payload.code,
					);
				if (isDuplicateCode) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'code',
								messages: [t.m_category_code_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.productCategory.updateProductCategoryById(
				productCategoryId,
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

export const deleteProductCategoryById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-category.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productCategoryId } }) => {
		try {
			const productCategory =
				await postgresRepo.productCategory.getProductCategoryById(
					productCategoryId,
				);
			if (!productCategory) {
				throw httpErrors.notFound({ message: t.m_category_not_found() });
			}

			await postgresRepo.productCategory.deleteProductCategoryById(
				productCategoryId,
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
