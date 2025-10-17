import { type Executor, db } from '@/integrations/drizzle/db';
import { productCategories } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createProductCategory(
	productCategory: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productCategories)
			.values(productCategory)
			.returning({ id: productCategories.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'productCategoryPostgresRepository.createProductCategory');
	}
}

export async function getProductCategoryById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(productCategories)
			.where(eq(productCategories.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'productCategoryPostgresRepository.getProductCategoryById',
		);
	}
}

export async function getProductCategoryList(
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
					return [sortDirection(productCategories.id)];
				case 'name':
					return [sortDirection(productCategories.name)];
				case 'code':
					return [sortDirection(productCategories.code)];
				case 'description':
					return [sortDirection(productCategories.description)];
				case 'isActive':
					return [sortDirection(productCategories.isActive)];
				default:
					return [sortDirection(productCategories.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(productCategories.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			baseWhere.push(
				or(
					ilike(productCategories.name, `%${pageInfo.search}%`),
					ilike(productCategories.code, `%${pageInfo.search}%`),
				),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(productCategories)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: productCategories.id,
				name: productCategories.name,
				code: productCategories.code,
				description: productCategories.description,
				isActive: productCategories.isActive,
			})
			.from(productCategories)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			productCategories: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(
			e,
			'productCategoryPostgresRepository.getProductCategoryList',
		);
	}
}

export async function getProductCategoryOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: productCategories.name,
				value: productCategories.id,
			})
			.from(productCategories)
			.where(eq(productCategories.isActive, true));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'productCategoryPostgresRepository.getProductCategoryOptions',
		);
	}
}

export async function updateProductCategoryById(
	productCategoryId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(productCategories)
			.set(data)
			.where(eq(productCategories.id, productCategoryId));
	} catch (e) {
		throw wrapError(
			e,
			'productCategoryPostgresRepository.updateProductCategoryById',
		);
	}
}

export async function deleteProductCategoryById(
	productCategoryId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(productCategories)
			.where(eq(productCategories.id, productCategoryId));
	} catch (e) {
		throw wrapError(
			e,
			'productCategoryPostgresRepository.deleteProductCategoryById',
		);
	}
}

export async function checkDuplicateProductCategoryName(
	productCategoryName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: productCategories.id })
			.from(productCategories)
			.where(eq(productCategories.name, productCategoryName))
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'productCategoryPostgresRepository.checkDuplicateProductCategoryName',
		);
	}
}

export async function checkDuplicateProductCategoryCode(
	productCategoryCode: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: productCategories.id })
			.from(productCategories)
			.where(eq(productCategories.code, productCategoryCode))
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'productCategoryPostgresRepository.checkDuplicateProductCategoryCode',
		);
	}
}
