import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { productSubCategorySchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createProductSubCategory = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-sub-category.add')])
	.validator(productSubCategorySchema.CreateProductSubCategoryRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicateName =
				await postgresRepo.productSubCategory.checkDuplicateProductSubCategoryName(
					payload.name,
					payload.categoryId,
				);
			if (isDuplicateName) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: [t.m_sub_category_name_already_exists()],
						},
					],
				});
			}

			if (payload.code) {
				const isDuplicateCode =
					await postgresRepo.productSubCategory.checkDuplicateProductSubCategoryCode(
						payload.code,
						payload.categoryId,
					);
				if (isDuplicateCode) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'code',
								messages: [t.m_sub_category_code_already_exists()],
							},
						],
					});
				}
			}

			const productSubCategoryId =
				await postgresRepo.productSubCategory.createProductSubCategory({
					...payload,
					createdBy: session.userId.toString(),
				});

			const res: productSubCategorySchema.CreateProductSubCategoryResponse = {
				productSubCategoryId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductSubCategoryById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-sub-category.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productSubCategoryId } }) => {
		try {
			const productSubCategory =
				await postgresRepo.productSubCategory.getProductSubCategoryById(
					productSubCategoryId,
				);
			if (!productSubCategory) {
				throw httpErrors.notFound({ message: t.m_sub_category_not_found() });
			}

			return productSubCategory;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductSubCategoryList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-sub-category.view')])
	.validator(productSubCategorySchema.GetListProductSubCategoryRequest)
	.handler(async ({ data: params }) => {
		try {
			const data =
				await postgresRepo.productSubCategory.getProductSubCategoryList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductSubCategoryOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.validator(z.object({ categoryId: z.number() }))
	.handler(async ({ data: { categoryId } }) => {
		try {
			const productSubCategoryOptions =
				await postgresRepo.productSubCategory.getProductSubCategoryOptions(
					categoryId,
				);

			return productSubCategoryOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateProductSubCategory = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-sub-category.edit')])
	.validator(productSubCategorySchema.UpdateProductSubCategoryRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const productSubCategoryId = payload.id;

			const productSubCategory =
				await postgresRepo.productSubCategory.getProductSubCategoryById(
					productSubCategoryId,
				);
			if (!productSubCategory) {
				throw httpErrors.notFound({ message: t.m_sub_category_not_found() });
			}

			if (productSubCategory.name !== payload.name) {
				const isDuplicateName =
					await postgresRepo.productSubCategory.checkDuplicateProductSubCategoryName(
						payload.name,
						payload.categoryId,
					);
				if (isDuplicateName) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_sub_category_name_already_exists()],
							},
						],
					});
				}
			}

			if (payload.code && productSubCategory.code !== payload.code) {
				const isDuplicateCode =
					await postgresRepo.productSubCategory.checkDuplicateProductSubCategoryCode(
						payload.code,
						payload.categoryId,
					);
				if (isDuplicateCode) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'code',
								messages: [t.m_sub_category_code_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.productSubCategory.updateProductSubCategoryById(
				productSubCategoryId,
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

export const deleteProductSubCategoryById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-sub-category.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productSubCategoryId } }) => {
		try {
			const productSubCategory =
				await postgresRepo.productSubCategory.getProductSubCategoryById(
					productSubCategoryId,
				);
			if (!productSubCategory) {
				throw httpErrors.notFound({ message: t.m_sub_category_not_found() });
			}

			await postgresRepo.productSubCategory.deleteProductSubCategoryById(
				productSubCategoryId,
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
