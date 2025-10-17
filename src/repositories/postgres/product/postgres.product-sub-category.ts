import { type Executor, db } from '@/integrations/drizzle/db';
import {
	productCategories,
	productSubCategories,
} from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createProductSubCategory(
	productSubCategory: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productSubCategories)
			.values(productSubCategory)
			.returning({ id: productSubCategories.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'productSubCategoryPostgresRepository.createProductSubCategory',
		);
	}
}

export async function getProductSubCategoryById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(productSubCategories)
			.where(eq(productSubCategories.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'productSubCategoryPostgresRepository.getProductSubCategoryById',
		);
	}
}

export async function getProductSubCategoryList(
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
					return [sortDirection(productSubCategories.id)];
				case 'categoryId':
					return [sortDirection(productSubCategories.categoryId)];
				case 'name':
					return [sortDirection(productSubCategories.name)];
				case 'code':
					return [sortDirection(productSubCategories.code)];
				case 'description':
					return [sortDirection(productSubCategories.description)];
				case 'isActive':
					return [sortDirection(productSubCategories.isActive)];
				default:
					return [sortDirection(productSubCategories.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(productSubCategories.isActive, pageInfo.isActive));
		}

		if (pageInfo.categoryId) {
			baseWhere.push(eq(productSubCategories.categoryId, pageInfo.categoryId));
		}

		if (pageInfo.search) {
			baseWhere.push(
				or(
					ilike(productSubCategories.name, `%${pageInfo.search}%`),
					ilike(productSubCategories.code, `%${pageInfo.search}%`),
				),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(productSubCategories)
			.leftJoin(
				productCategories,
				eq(productSubCategories.categoryId, productCategories.id),
			)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: productSubCategories.id,
				categoryId: productSubCategories.categoryId,
				categoryName: productCategories.name,
				name: productSubCategories.name,
				code: productSubCategories.code,
				description: productSubCategories.description,
				isActive: productSubCategories.isActive,
			})
			.from(productSubCategories)
			.leftJoin(
				productCategories,
				eq(productSubCategories.categoryId, productCategories.id),
			)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			productSubCategories: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(
			e,
			'productSubCategoryPostgresRepository.getProductSubCategoryList',
		);
	}
}

export async function getProductSubCategoryOptions(
	categoryId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				label: productSubCategories.name,
				value: productSubCategories.id,
			})
			.from(productSubCategories)
			.where(
				and(
					eq(productSubCategories.isActive, true),
					eq(productSubCategories.categoryId, categoryId),
				),
			);
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'productSubCategoryPostgresRepository.getProductSubCategoryOptions',
		);
	}
}

export async function updateProductSubCategoryById(
	productSubCategoryId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(productSubCategories)
			.set(data)
			.where(eq(productSubCategories.id, productSubCategoryId));
	} catch (e) {
		throw wrapError(
			e,
			'productSubCategoryPostgresRepository.updateProductSubCategoryById',
		);
	}
}

export async function deleteProductSubCategoryById(
	productSubCategoryId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(productSubCategories)
			.where(eq(productSubCategories.id, productSubCategoryId));
	} catch (e) {
		throw wrapError(
			e,
			'productSubCategoryPostgresRepository.deleteProductSubCategoryById',
		);
	}
}

export async function checkDuplicateProductSubCategoryName(
	productSubCategoryName: string,
	categoryId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: productSubCategories.id })
			.from(productSubCategories)
			.where(
				and(
					eq(productSubCategories.name, productSubCategoryName),
					eq(productSubCategories.categoryId, categoryId),
				),
			)
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'productSubCategoryPostgresRepository.checkDuplicateProductSubCategoryName',
		);
	}
}

export async function checkDuplicateProductSubCategoryCode(
	productSubCategoryCode: string,
	categoryId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: productSubCategories.id })
			.from(productSubCategories)
			.where(
				and(
					eq(productSubCategories.code, productSubCategoryCode),
					eq(productSubCategories.categoryId, categoryId),
				),
			)
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'productSubCategoryPostgresRepository.checkDuplicateProductSubCategoryCode',
		);
	}
}
