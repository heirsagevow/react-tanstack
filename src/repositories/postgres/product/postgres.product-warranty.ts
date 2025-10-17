import { type Executor, db } from '@/integrations/drizzle/db';
import { productWarranties } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createProductWarranty(
	productWarranty: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productWarranties)
			.values(productWarranty)
			.returning({ id: productWarranties.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'productWarrantyPostgresRepository.createProductWarranty');
	}
}

export async function getProductWarrantyById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(productWarranties)
			.where(eq(productWarranties.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'productWarrantyPostgresRepository.getProductWarrantyById',
		);
	}
}

export async function getProductWarrantyList(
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
					return [sortDirection(productWarranties.id)];
				case 'name':
					return [sortDirection(productWarranties.name)];
				case 'duration':
					return [sortDirection(productWarranties.duration)];
				case 'description':
					return [sortDirection(productWarranties.description)];
				case 'isActive':
					return [sortDirection(productWarranties.isActive)];
				default:
					return [sortDirection(productWarranties.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(productWarranties.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			baseWhere.push(or(ilike(productWarranties.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(productWarranties)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: productWarranties.id,
				name: productWarranties.name,
				duration: productWarranties.duration,
				description: productWarranties.description,
				isActive: productWarranties.isActive,
			})
			.from(productWarranties)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			productWarranties: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(
			e,
			'productWarrantyPostgresRepository.getProductWarrantyList',
		);
	}
}

export async function getProductWarrantyOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: productWarranties.name,
				value: productWarranties.id,
			})
			.from(productWarranties)
			.where(eq(productWarranties.isActive, true));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'productWarrantyPostgresRepository.getProductWarrantyOptions',
		);
	}
}

export async function updateProductWarrantyById(
	productWarrantyId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(productWarranties)
			.set(data)
			.where(eq(productWarranties.id, productWarrantyId));
	} catch (e) {
		throw wrapError(
			e,
			'productWarrantyPostgresRepository.updateProductWarrantyById',
		);
	}
}

export async function deleteProductWarrantyById(
	productWarrantyId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(productWarranties)
			.where(eq(productWarranties.id, productWarrantyId));
	} catch (e) {
		throw wrapError(
			e,
			'productWarrantyPostgresRepository.deleteProductWarrantyById',
		);
	}
}

export async function checkDuplicateProductWarrantyName(
	productWarrantyName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: productWarranties.id })
			.from(productWarranties)
			.where(eq(productWarranties.name, productWarrantyName))
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'productWarrantyPostgresRepository.checkDuplicateProductWarrantyName',
		);
	}
}
