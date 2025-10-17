import { type Executor, db } from '@/integrations/drizzle/db';
import { products } from '@/integrations/drizzle/schemas/product';
import {
	modifierProducts,
	modifierSets,
} from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import {
	and,
	asc,
	count,
	desc,
	eq,
	ilike,
	inArray,
	or,
	sql,
} from 'drizzle-orm';

export async function createModifierSet(
	modifierSet: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(modifierSets)
			.values(modifierSet)
			.returning({ id: modifierSets.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'modifierSetPostgresRepository.createModifierSet');
	}
}

export async function getModifierSetById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(modifierSets)
			.where(eq(modifierSets.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'modifierSetPostgresRepository.getModifierSetById');
	}
}

export async function getModifierSetList(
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
					return [sortDirection(modifierSets.id)];
				case 'name':
					return [sortDirection(modifierSets.name)];
				default:
					return [sortDirection(modifierSets.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(or(ilike(modifierSets.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(modifierSets)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: modifierSets.id,
				name: modifierSets.name,
				modifiers: modifierSets.modifiers,
			})
			.from(modifierSets)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			modifierSets: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'modifierSetPostgresRepository.getModifierSetList');
	}
}

export async function getModifierSetOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: modifierSets.name,
				value: modifierSets.id,
			})
			.from(modifierSets)
			.orderBy(asc(modifierSets.name));

		return result;
	} catch (e) {
		throw wrapError(e, 'modifierSetPostgresRepository.getModifierSetOptions');
	}
}

export async function updateModifierSetById(
	modifierSetId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(modifierSets)
			.set(data)
			.where(eq(modifierSets.id, modifierSetId));
	} catch (e) {
		throw wrapError(e, 'modifierSetPostgresRepository.updateModifierSetById');
	}
}

export async function deleteModifierSetById(
	modifierSetId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(modifierSets).where(eq(modifierSets.id, modifierSetId));
	} catch (e) {
		throw wrapError(e, 'modifierSetPostgresRepository.deleteModifierSetById');
	}
}

export async function checkDuplicateModifierSet(
	name: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(modifierSets)
			.where(eq(modifierSets.name, name));
		return result.length > 0;
	} catch (e) {
		throw wrapError(e, 'modifierSetPostgresRepository.checkDuplicateModifierSet');
	}
}

export async function bulkCreateModifierProducts(
	modifierProducts: any[],
	executor: Executor = db,
) {
	try {
		await executor.insert(modifierSets).values(modifierProducts);
	} catch (e) {
		throw wrapError(
			e,
			'modifierSetPostgresRepository.bulkCreateModifierProducts',
		);
	}
}

export async function deleteModifierProductsByModifierSetId(
	modifierSetId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(modifierSets).where(eq(modifierSets.id, modifierSetId));
	} catch (e) {
		throw wrapError(
			e,
			'modifierSetPostgresRepository.deleteModifierProductsByModifierSetId',
		);
	}
}

export async function getGroupedModifierProductsByMultipleModifierSetIds(
	modifierSetIds: number[],
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				id: modifierSets.id,
				name: modifierSets.name,
				products: sql<Array<{ id: number; name: string }>>`
          json_agg(
            json_build_object(
              'id', products.id,
              'name', products.name
            )
          )`,
			})
			.from(modifierSets)
			.innerJoin(
				modifierProducts,
				eq(modifierProducts.modifierSetId, modifierSets.id),
			)
			.innerJoin(products, eq(modifierProducts.productId, products.id))
			.where(inArray(modifierSets.id, modifierSetIds))
			.groupBy(modifierSets.id);

		return result;
	} catch (e) {
		throw wrapError(
			e,
			'modifierSetPostgresRepository.getGroupedModifierProductsByMultipleModifierSetIds',
		);
	}
}
