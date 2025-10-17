import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { productWarrantySchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createProductWarranty = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-warranty.add')])
	.validator(productWarrantySchema.CreateProductWarrantyRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.productWarranty.checkDuplicateProductWarrantyName(
					payload.name,
				);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: [t.m_warranty_name_already_exists()],
						},
					],
				});
			}

			const productWarrantyId =
				await postgresRepo.productWarranty.createProductWarranty({
					...payload,
					createdBy: session.userId.toString(),
				});

			const res: productWarrantySchema.CreateProductWarrantyResponse = {
				productWarrantyId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductWarrantyById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-warranty.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productWarrantyId } }) => {
		try {
			const productWarranty =
				await postgresRepo.productWarranty.getProductWarrantyById(
					productWarrantyId,
				);
			if (!productWarranty) {
				throw httpErrors.notFound({ message: t.m_warranty_not_found() });
			}

			return productWarranty;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductWarrantyList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-warranty.view')])
	.validator(productWarrantySchema.GetListProductWarrantyRequest)
	.handler(async ({ data: params }) => {
		try {
			const data =
				await postgresRepo.productWarranty.getProductWarrantyList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductWarrantyOptions = createServerFn({
	method: 'GET',
})
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const productWarrantyOptions =
				await postgresRepo.productWarranty.getProductWarrantyOptions();

			return productWarrantyOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateProductWarranty = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-warranty.edit')])
	.validator(productWarrantySchema.UpdateProductWarrantyRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const productWarrantyId = payload.id;

			const productWarranty =
				await postgresRepo.productWarranty.getProductWarrantyById(
					productWarrantyId,
				);
			if (!productWarranty) {
				throw httpErrors.notFound({ message: t.m_warranty_not_found() });
			}

			if (productWarranty.name !== payload.name) {
				const isDuplicate =
					await postgresRepo.productWarranty.checkDuplicateProductWarrantyName(
						payload.name,
					);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_warranty_name_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.productWarranty.updateProductWarrantyById(
				productWarrantyId,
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

export const deleteProductWarrantyById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-warranty.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productWarrantyId } }) => {
		try {
			const productWarranty =
				await postgresRepo.productWarranty.getProductWarrantyById(
					productWarrantyId,
				);
			if (!productWarranty) {
				throw httpErrors.notFound({ message: t.m_warranty_not_found() });
			}

			await postgresRepo.productWarranty.deleteProductWarrantyById(
				productWarrantyId,
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
