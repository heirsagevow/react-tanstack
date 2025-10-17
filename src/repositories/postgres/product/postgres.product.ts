import { type Executor, db } from '@/integrations/drizzle/db';
import {
	productBrands,
	products,
} from '@/integrations/drizzle/schemas/product';
import { businessLocations } from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createProduct(product: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(products)
			.values(product)
			.returning({ id: products.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'productPostgresRepository.createProduct');
	}
}

export async function getProductById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(products)
			.where(eq(products.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'productPostgresRepository.getProductById');
	}
}

export async function getProductList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(products.id)];
				case 'name':
					return [sortDirection(products.name)];
				case 'brandName':
					return [sortDirection(productBrands.name)];
				case 'sku':
					return [sortDirection(products.sku)];
				case 'businessLocationName':
					return [sortDirection(businessLocations.name)];
				case 'isActive':
					return [sortDirection(products.isActive)];
				default:
					return [sortDirection(products.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.brandId === true || pageInfo.brandId === false) {
			baseWhere.push(eq(products.brandId, pageInfo.brandId));
		}

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(products.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			baseWhere.push(or(ilike(products.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(products)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: products.id,
				name: products.name,
				brandId: products.brandId,
				brandName: productBrands.name,
				sku: products.sku,
				productImageUrl: products.productImageUrl,
				isActive: products.isActive,
			})
			.from(products)
			.leftJoin(productBrands, eq(productBrands.id, products.brandId))
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			products: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'productPostgresRepository.getProductList');
	}
}

export async function updateProductById(
	productId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor.update(products).set(data).where(eq(products.id, productId));
	} catch (e) {
		throw wrapError(e, 'productPostgresRepository.updateProductById');
	}
}

export async function deleteProductById(
	productId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(products).where(eq(products.id, productId));
	} catch (e) {
		throw wrapError(e, 'productPostgresRepository.deleteProductById');
	}
}

export async function checkDuplicateProductSku(
	productSku: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: products.id })
			.from(products)
			.where(eq(products.sku, productSku))
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(e, 'productPostgresRepository.checkDuplicateProductSku');
	}
}
