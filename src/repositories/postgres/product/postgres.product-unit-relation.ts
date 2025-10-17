import { type Executor, db } from '@/integrations/drizzle/db';
import {
	productUnitRelations,
	productUnits,
} from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { asc, eq, inArray } from 'drizzle-orm';

export async function createProductUnitRelations(
	unitRelations: any[],
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productUnitRelations)
			.values(unitRelations)
			.returning({ id: productUnitRelations.id });
		return result.map((r) => r.id);
	} catch (e) {
		throw wrapError(
			e,
			'productUnitRelationPostgresRepository.createProductUnitRelations',
		);
	}
}

export async function getProductUnitRelationsByUnitId(
	unitId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				id: productUnitRelations.id,
				unitId: productUnitRelations.unitId,
				unitQuantity: productUnitRelations.unitQuantity,
				relatedUnitId: productUnitRelations.relatedUnitId,
				relatedUnitName: productUnits.name,
				relatedUnitShortName: productUnits.shortName,
				relatedUnitQuantity: productUnitRelations.relatedUnitQuantity,
				createdBy: productUnitRelations.createdBy,
				createdAt: productUnitRelations.createdAt,
				updatedBy: productUnitRelations.updatedBy,
				updatedAt: productUnitRelations.updatedAt,
			})
			.from(productUnitRelations)
			.leftJoin(
				productUnits,
				eq(productUnitRelations.relatedUnitId, productUnits.id),
			)
			.orderBy(asc(productUnitRelations.id))
			.where(eq(productUnitRelations.unitId, unitId));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'productUnitRelationPostgresRepository.getProductUnitRelationsByUnitId',
		);
	}
}

export async function getProductUnitRelationOptionsByUnitId(
	unitId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				relatedUnitId: productUnitRelations.relatedUnitId,
				relatedUnitName: productUnits.name,
				relatedUnitShortName: productUnits.shortName,
			})
			.from(productUnitRelations)
			.leftJoin(
				productUnits,
				eq(productUnitRelations.relatedUnitId, productUnits.id),
			)
			.where(eq(productUnitRelations.unitId, unitId));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'productUnitRelationPostgresRepository.getProductUnitRelationOptionsByUnitId',
		);
	}
}

export async function updateProductUnitRelations(
	unitRelations: any[],
	executor: Executor = db,
) {
	try {
		for (const unitRelation of unitRelations) {
			const { id, ...updateData } = unitRelation;

			await executor
				.update(productUnitRelations)
				.set(updateData)
				.where(eq(productUnitRelations.id, id));
		}
	} catch (e) {
		throw wrapError(
			e,
			'productUnitRelationPostgresRepository.updateProductUnitRelations',
		);
	}
}

export async function deleteProductUnitRelationsByUnitId(
	unitId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(productUnitRelations)
			.where(eq(productUnitRelations.unitId, unitId));
	} catch (e) {
		throw wrapError(
			e,
			'productUnitRelationPostgresRepository.deleteProductUnitRelationsByUnitId',
		);
	}
}

export async function deleteProductUnitRelationsByRelationIds(
	relatedUnitIds: number[],
	executor: Executor = db,
) {
	try {
		await executor
			.delete(productUnitRelations)
			.where(inArray(productUnitRelations.relatedUnitId, relatedUnitIds));
	} catch (e) {
		throw wrapError(
			e,
			'productUnitRelationPostgresRepository.deleteProductUnitRelationsByRelatedUnitIds',
		);
	}
}
