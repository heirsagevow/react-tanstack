import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { productSellingPriceSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createProductSellingPrice = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-selling-price.add')])
	.validator(productSellingPriceSchema.CreateProductSellingPriceRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const productSellingPriceId =
				await postgresRepo.productSellingPrice.createProductSellingPrice({
					...payload,
					createdBy: session.userId.toString(),
				});

			const res: productSellingPriceSchema.CreateProductSellingPriceResponse = {
				productSellingPriceId: productSellingPriceId.id,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductSellingPriceById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-selling-price.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productSellingPriceId } }) => {
		try {
			const productSellingPrice =
				await postgresRepo.productSellingPrice.getProductSellingPriceById(
					productSellingPriceId,
				);

			if (!productSellingPrice) {
				throw httpErrors.notFound({ message: 'Product selling price not found' });
			}

			return productSellingPrice;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductSellingPriceList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-selling-price.view')])
	.validator(z.object({}))
	.handler(async () => {
		try {
			const data =
				await postgresRepo.productSellingPrice.getProductSellingPriceList();

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductSellingPriceByProductId = createServerFn({
	method: 'GET',
})
	.middleware([localeMiddleware, SessionProtection])
	.validator(z.object({ productId: z.number() }))
	.handler(async ({ data: { productId } }) => {
		try {
			const data =
				await postgresRepo.productSellingPrice.getProductSellingPriceByProductId(
					productId,
				);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateProductSellingPrice = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-selling-price.edit')])
	.validator(productSellingPriceSchema.UpdateProductSellingPriceRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const productSellingPriceId = payload.id;

			const productSellingPrice =
				await postgresRepo.productSellingPrice.getProductSellingPriceById(
					productSellingPriceId,
				);
			if (!productSellingPrice) {
				throw httpErrors.notFound({ message: 'Product selling price not found' });
			}

			await postgresRepo.productSellingPrice.updateProductSellingPriceById(
				productSellingPriceId,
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

export const deleteProductSellingPriceById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-selling-price.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productSellingPriceId } }) => {
		try {
			const productSellingPrice =
				await postgresRepo.productSellingPrice.getProductSellingPriceById(
					productSellingPriceId,
				);
			if (!productSellingPrice) {
				throw httpErrors.notFound({ message: 'Product selling price not found' });
			}

			await postgresRepo.productSellingPrice.deleteProductSellingPriceById(
				productSellingPriceId,
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
