import { type Executor, db } from '@/integrations/drizzle/db';
import { productBrands } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createProductBrand(
	productBrand: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productBrands)
			.values(productBrand)
			.returning({ id: productBrands.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'productBrandPostgresRepository.createProductBrand');
	}
}

export async function getProductBrandById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(productBrands)
			.where(eq(productBrands.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'productBrandPostgresRepository.getProductBrandById');
	}
}

export async function getProductBrandList(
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
					return [sortDirection(productBrands.id)];
				case 'name':
					return [sortDirection(productBrands.name)];
				case 'description':
					return [sortDirection(productBrands.description)];
				case 'isActive':
					return [sortDirection(productBrands.isActive)];
				default:
					return [sortDirection(productBrands.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(productBrands.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			baseWhere.push(or(ilike(productBrands.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(productBrands)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: productBrands.id,
				name: productBrands.name,
				description: productBrands.description,
				isActive: productBrands.isActive,
			})
			.from(productBrands)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			productBrands: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'productBrandPostgresRepository.getProductBrandList');
	}
}

export async function getProductBrandOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: productBrands.name,
				value: productBrands.id,
			})
			.from(productBrands)
			.where(eq(productBrands.isActive, true));
		return result;
	} catch (e) {
		throw wrapError(e, 'productBrandPostgresRepository.getProductBrandOptions');
	}
}

export async function updateProductBrandById(
	productBrandId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(productBrands)
			.set(data)
			.where(eq(productBrands.id, productBrandId));
	} catch (e) {
		throw wrapError(e, 'productBrandPostgresRepository.updateProductBrandById');
	}
}

export async function deleteProductBrandById(
	productBrandId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(productBrands)
			.where(eq(productBrands.id, productBrandId));
	} catch (e) {
		throw wrapError(e, 'productBrandPostgresRepository.deleteProductBrandById');
	}
}

export async function checkDuplicateProductBrandName(
	productBrandName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: productBrands.id })
			.from(productBrands)
			.where(eq(productBrands.name, productBrandName))
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'productBrandPostgresRepository.checkDuplicateProductBrandName',
		);
	}
}
