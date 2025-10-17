import { type Executor, db } from '@/integrations/drizzle/db';
import { productUnits } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createProductUnit(
	productUnit: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productUnits)
			.values(productUnit)
			.returning({ id: productUnits.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'productUnitPostgresRepository.createProductUnit');
	}
}

export async function getProductUnitById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(productUnits)
			.where(eq(productUnits.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'productUnitPostgresRepository.getProductUnitById');
	}
}

export async function getProductUnitList(
	pageInfo: any,
	executor: Executor = db,
) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(productUnits.id)];
				case 'name':
					return [sortDirection(productUnits.name)];
				case 'shortName':
					return [sortDirection(productUnits.shortName)];
				case 'isAllowDecimal':
					return [sortDirection(productUnits.isAllowDecimal)];
				case 'isActive':
					return [sortDirection(productUnits.isActive)];
				default:
					return [sortDirection(productUnits.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(productUnits.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			baseWhere.push(or(ilike(productUnits.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(productUnits)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select()
			.from(productUnits)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			productUnits: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'productUnitPostgresRepository.getProductUnitList');
	}
}

export async function getProductUnitOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				id: productUnits.id,
				name: productUnits.name,
				shortName: productUnits.shortName,
			})
			.from(productUnits)
			.where(eq(productUnits.isActive, true));
		return result;
	} catch (e) {
		throw wrapError(e, 'productUnitPostgresRepository.getProductUnitOptions');
	}
}

export async function updateProductUnitById(
	productUnitId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(productUnits)
			.set(data)
			.where(eq(productUnits.id, productUnitId));
	} catch (e) {
		throw wrapError(e, 'productUnitPostgresRepository.updateProductUnitById');
	}
}

export async function deleteProductUnitById(
	productUnitId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(productUnits)
			.where(eq(productUnits.id, productUnitId));
	} catch (e) {
		throw wrapError(e, 'productUnitPostgresRepository.deleteProductUnitById');
	}
}

export async function checkDuplicateProductUnitName(
	productUnitName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ count: count() })
			.from(productUnits)
			.where(eq(productUnits.name, productUnitName));
		return result[0].count > 0;
	} catch (e) {
		throw wrapError(
			e,
			'productUnitPostgresRepository.checkDuplicateProductUnitName',
		);
	}
}
