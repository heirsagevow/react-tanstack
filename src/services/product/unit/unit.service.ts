import { db } from '@/integrations/drizzle/db';
import type { productUnitRelations } from '@/integrations/drizzle/schemas/product';
import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { productUnitSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createProductUnit = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-unit.add')])
	.validator(productUnitSchema.CreateProductUnitRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.productUnit.checkDuplicateProductUnitName(
					payload.basicInfo.name,
				);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'basicInfo.name',
							messages: [t.m_unit_already_exists()],
						},
					],
				});
			}

			let productUnitId = 0;
			await db.transaction(async (tx) => {
				productUnitId = await postgresRepo.productUnit.createProductUnit(
					{
						...payload.basicInfo,
						createdBy: session.userId.toString(),
					},
					tx,
				);

				if (payload.relations.length > 0) {
					await postgresRepo.productUnitRelation.createProductUnitRelations(
						payload.relations.map((relation) => {
							return {
								unitId: productUnitId,
								...relation,
								createdBy: session.userId.toString(),
							};
						}),
						tx,
					);
				}
			});

			const res: productUnitSchema.CreateProductUnitResponse = {
				productUnitId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductUnitById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-unit.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productUnitId } }) => {
		try {
			const productUnit =
				await postgresRepo.productUnit.getProductUnitById(productUnitId);
			if (!productUnit) {
				throw httpErrors.notFound({ message: t.m_unit_not_found() });
			}

			const productUnitRelations =
				await postgresRepo.productUnitRelation.getProductUnitRelationsByUnitId(
					productUnitId,
				);

			const productDetail: productUnitSchema.ProductUnitDetail = {
				basicInfo: productUnit,
				relations: productUnitRelations,
			};

			return productDetail;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductUnitList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('product-unit.view')])
	.validator(productUnitSchema.GetListProductUnitRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.productUnit.getProductUnitList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductUnitOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const productUnitOptions =
				await postgresRepo.productUnit.getProductUnitOptions();

			const formattedProductUnitOptions = productUnitOptions.map((productUnit) => {
				return {
					label: `${productUnit.name} ${productUnit.shortName ? `(${productUnit.shortName})` : ''}`,
					value: productUnit.id,
				};
			});

			return formattedProductUnitOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductUnitRelationOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.validator(z.object({ unitId: z.number() }))
	.handler(async ({ data: { unitId } }) => {
		try {
			const productUnitId = unitId;

			const productUnitRelationOptions =
				await postgresRepo.productUnitRelation.getProductUnitRelationOptionsByUnitId(
					productUnitId,
				);

			const formattedProductUnitRelationOptions = productUnitRelationOptions.map(
				(productUnitRelation) => {
					return {
						label: `${productUnitRelation.relatedUnitName} ${productUnitRelation.relatedUnitShortName ? `(${productUnitRelation.relatedUnitShortName})` : ''}`,
						value: productUnitRelation.relatedUnitId,
					};
				},
			);

			return formattedProductUnitRelationOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateProductUnit = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-unit.edit')])
	.validator(productUnitSchema.UpdateProductUnitRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const productUnitId = payload.basicInfo.id;

			const productUnit =
				await postgresRepo.productUnit.getProductUnitById(productUnitId);
			if (!productUnit) {
				throw httpErrors.notFound({ message: 'Unit not found' });
			}

			if (productUnit.name !== payload.basicInfo.name) {
				const isDuplicate =
					await postgresRepo.productUnit.checkDuplicateProductUnitName(
						payload.basicInfo.name,
					);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'basicInfo.name',
								messages: [t.m_unit_already_exists()],
							},
						],
					});
				}
			}

			const existingProductUnitRelations =
				await postgresRepo.productUnitRelation.getProductUnitRelationsByUnitId(
					productUnitId,
				);

			const productUnitRelationsToCreate: (typeof productUnitRelations.$inferInsert)[] =
				[];
			const productUnitRelationsToUpdate: (typeof productUnitRelations.$inferInsert)[] =
				[];
			const productUnitRelationIdsToDelete: number[] = [];

			// Process related units
			for (const relation of payload.relations) {
				if (!relation.id) {
					productUnitRelationsToCreate.push({
						unitId: productUnitId,
						unitQuantity: relation.unitQuantity,
						relatedUnitId: relation.relatedUnitId,
						relatedUnitQuantity: relation.relatedUnitQuantity,
						createdBy: session.userId.toString(),
						createdAt: new Date(),
					});
				} else {
					const existingRelation = existingProductUnitRelations.find(
						(eur) => eur.id === relation.id,
					);
					if (existingRelation) {
						productUnitRelationsToUpdate.push({
							id: relation.id,
							unitId: productUnitId,
							unitQuantity: relation.unitQuantity,
							relatedUnitId: relation.relatedUnitId,
							relatedUnitQuantity: relation.relatedUnitQuantity,
							updatedBy: session.userId.toString(),
							updatedAt: new Date(),
						});
					}
				}
			}

			// Find relations to delete
			for (const existingRelation of existingProductUnitRelations) {
				const shouldKeep = payload.relations.some(
					(r) => r.id === existingRelation.id,
				);
				if (!shouldKeep) {
					productUnitRelationIdsToDelete.push(existingRelation.id);
				}
			}

			await db.transaction(async (tx) => {
				await postgresRepo.productUnit.updateProductUnitById(
					productUnitId,
					{
						...payload.basicInfo,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				if (productUnitRelationsToCreate.length > 0) {
					await postgresRepo.productUnitRelation.createProductUnitRelations(
						productUnitRelationsToCreate,
						tx,
					);
				}

				if (productUnitRelationsToUpdate.length > 0) {
					await postgresRepo.productUnitRelation.updateProductUnitRelations(
						productUnitRelationsToUpdate,
						tx,
					);
				}

				if (productUnitRelationIdsToDelete.length > 0) {
					await postgresRepo.productUnitRelation.deleteProductUnitRelationsByRelationIds(
						productUnitRelationIdsToDelete,
						tx,
					);
				}
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteProductUnitById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-unit.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: productUnitId } }) => {
		try {
			const productUnit =
				await postgresRepo.productUnit.getProductUnitById(productUnitId);
			if (!productUnit) {
				throw httpErrors.notFound({ message: t.m_unit_not_found() });
			}

			await db.transaction(async (tx) => {
				await postgresRepo.productUnitRelation.deleteProductUnitRelationsByUnitId(
					productUnitId,
					tx,
				);
				await postgresRepo.productUnit.deleteProductUnitById(productUnitId, tx);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
