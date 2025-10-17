import { db } from '@/integrations/drizzle/db';
import { formDataToObject } from '@/lib/form-data';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo, s3Repo } from '@/repositories';
import { productSchema } from '@/schemas';
import { PBAC, localeMiddleware } from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';

export const createProduct = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product.add')])
	.validator((data: FormData) => {
		return formDataToObject(data, productSchema.CreateProductRequest);
	})
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isSingle = payload.typePricing.productType === 'single';

			const isVariable =
				payload.typePricing.productType === 'variable' &&
				payload.typePricing.variables.length > 0;

			const isCombo =
				payload.typePricing.productType === 'combo' &&
				payload.typePricing.combos.length > 0;

			if (payload.basicInfo.sku) {
				const isDuplicateSku = await postgresRepo.product.checkDuplicateProductSku(
					payload.basicInfo.sku,
				);
				if (isDuplicateSku) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'basicInfo.sku',
								messages: ['Product SKU is already exists'],
							},
						],
					});
				}
			}

			if (isSingle && payload.typePricing.variables.length > 0) {
				throw httpErrors.badRequest({
					message: 'Variables must be empty for single product type',
				});
			}

			if (isSingle && payload.typePricing.combos.length > 0) {
				throw httpErrors.badRequest({
					message: 'Combos must be empty for single product type',
				});
			}

			if (isVariable && payload.typePricing.combos.length > 0) {
				throw httpErrors.badRequest({
					message: 'Combos must be empty for variable product type',
				});
			}

			if (isCombo && payload.typePricing.variables.length > 0) {
				throw httpErrors.badRequest({
					message: 'Variables must be empty for combo product type',
				});
			}

			const uploadImage = async (file: File | null): Promise<string | null> => {
				if (!file) return null;
				return await s3Repo.product.uploadFile(file);
			};

			const [productImageUrl, productBrochureImageUrl] = await Promise.all([
				uploadImage(payload.images.productImage),
				uploadImage(payload.images.productBrochureImage),
			]);

			async function uploadImagesInVariables(variables: any[]) {
				const uploadPromises: Promise<void>[] = [];

				for (const variable of variables) {
					for (const value of variable.values) {
						if (value.image) {
							uploadPromises.push(
								uploadImage(value.image).then((uploadedUrl) => {
									value.image = uploadedUrl;
								}),
							);
						}
					}
				}

				await Promise.all(uploadPromises);
			}

			if (isVariable) {
				await uploadImagesInVariables(payload.typePricing.variables);
			}

			let productId = 0;

			const { relatedUnitIds, businessLocationIds, ...basicInfo } =
				payload.basicInfo;

			const { variables, combos, ...typePricing } = payload.typePricing;

			await db.transaction(async (tx) => {
				productId = await postgresRepo.product.createProduct(
					{
						...basicInfo,
						productImageUrl,
						productBrochureImageUrl,
						...typePricing,
						createdBy: session.userId.toString(),
					},
					tx,
				);

				if (relatedUnitIds.length > 0) {
					await postgresRepo.productRelatedUnit.createProductRelatedUnits(
						relatedUnitIds.map((unitId: number) => {
							return {
								productId,
								unitId,
								createdBy: session.userId.toString(),
							};
						}),
						tx,
					);
				}

				if (businessLocationIds.length > 0) {
					await postgresRepo.productBusinessLocation.createProductBusinessLocations(
						businessLocationIds.map((businessLocationId) => {
							return {
								productId,
								businessLocationId,
								createdBy: session.userId.toString(),
							};
						}),
						tx,
					);
				}

				if (isVariable) {
					await Promise.all(
						variables.map(async (variable) => {
							variable.id =
								await postgresRepo.productTypeVariable.createProductTypeVariables(
									{
										productId,
										productVariantId: variable.productVariantId,
										createdBy: session.userId.toString(),
									},
									tx,
								);
						}),
					);

					const productTypeVariableValues = variables.flatMap((variable) =>
						(variable.values || []).map((value) => ({
							productTypeVariableId: variable.id,
							productVariantValueId: value.productVariantValueId,
							subSku: value.subSku,
							dppExcTax: value.dppExcTax,
							dppIncTax: value.dppIncTax,
							marginPercentage: value.marginPercentage,
							dspExcTax: value.dspExcTax,
							imageUrl: value.imageUrl,
							createdBy: session.userId.toString(),
						})),
					);

					await postgresRepo.productTypeVariableValue.createProductTypeVariableValues(
						productTypeVariableValues,
						tx,
					);
				}

				if (isCombo) {
					await postgresRepo.productTypeCombo.createProductTypeCombos(
						combos.map((combo) => ({
							productId,
							selectedProductId: combo.selectedProductId,
							quantity: combo.quantity,
							unitId: combo.unitId,
							createdBy: session.userId.toString(),
						})),
						tx,
					);
				}
			});

			const res: productSchema.CreateProductResponse = {
				productId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
