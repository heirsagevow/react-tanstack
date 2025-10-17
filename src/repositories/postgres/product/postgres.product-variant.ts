import { type Executor, db } from '@/integrations/drizzle/db';
import { productVariants } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createProductVariant(
	variant: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productVariants)
			.values(variant)
			.returning({ id: productVariants.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'productVariantPostgresRepository.createProductVariant');
	}
}

export async function getProductVariantById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(productVariants)
			.where(eq(productVariants.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'productVariantPostgresRepository.getProductVariantById');
	}
}

export async function getProductVariantList(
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
					return [sortDirection(productVariants.id)];
				case 'name':
					return [sortDirection(productVariants.name)];
				case 'isActive':
					return [sortDirection(productVariants.isActive)];
				default:
					return [sortDirection(productVariants.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(productVariants.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			baseWhere.push(or(ilike(productVariants.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(productVariants)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select()
			.from(productVariants)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			productVariants: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'productVariantPostgresRepository.getProductVariantList');
	}
}

export async function getProductVariantOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: productVariants.name,
				value: productVariants.id,
			})
			.from(productVariants)
			.where(eq(productVariants.isActive, true));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'productVariantPostgresRepository.getProductVariantOptions',
		);
	}
}

export async function updateProductVariantById(
	variantId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(productVariants)
			.set(data)
			.where(eq(productVariants.id, variantId));
	} catch (e) {
		throw wrapError(
			e,
			'productVariantPostgresRepository.updateProductVariantById',
		);
	}
}

export async function deleteProductVariantById(
	variantId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(productVariants)
			.where(eq(productVariants.id, variantId));
	} catch (e) {
		throw wrapError(
			e,
			'productVariantPostgresRepository.deleteProductVariantById',
		);
	}
}

export async function checkDuplicateProductVariantName(
	variantName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: productVariants.id })
			.from(productVariants)
			.where(eq(productVariants.name, variantName))
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'productVariantPostgresRepository.checkDuplicateProductVariantName',
		);
	}
}
