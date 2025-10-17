import { type Executor, db } from '@/integrations/drizzle/db';
import { taxGroups } from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createTaxGroup(taxGroup: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(taxGroups)
			.values(taxGroup)
			.returning({ id: taxGroups.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'taxGroupPostgresRepository.createTaxGroup');
	}
}

export async function getTaxGroupById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(taxGroups)
			.where(eq(taxGroups.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'taxGroupPostgresRepository.getTaxGroupById');
	}
}

export async function getTaxGroupList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(taxGroups.id)];
				case 'name':
					return [sortDirection(taxGroups.name)];
				default:
					return [sortDirection(taxGroups.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(or(ilike(taxGroups.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(taxGroups)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: taxGroups.id,
				name: taxGroups.name,
				taxIds: taxGroups.taxIds,
			})
			.from(taxGroups)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			taxGroups: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'taxGroupPostgresRepository.getTaxGroupList');
	}
}

export async function getTaxGroupOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: taxGroups.name,
				value: taxGroups.id,
			})
			.from(taxGroups)
			.orderBy(asc(taxGroups.name));
		return result;
	} catch (e) {
		throw wrapError(e, 'taxGroupPostgresRepository.getTaxGroupOptions');
	}
}

export async function updateTaxGroup(
	taxGroupId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(taxGroups)
			.set(data)
			.where(eq(taxGroups.id, taxGroupId));
		return true;
	} catch (e) {
		throw wrapError(e, 'taxGroupPostgresRepository.updateTaxGroup');
	}
}

export async function deleteTaxGroup(
	taxGroupId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(taxGroups).where(eq(taxGroups.id, taxGroupId));
		return true;
	} catch (e) {
		throw wrapError(e, 'taxGroupPostgresRepository.deleteTaxGroup');
	}
}

export async function checkDuplicateTaxGroup(
	name: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(taxGroups)
			.where(eq(taxGroups.name, name));
		return result.length > 0;
	} catch (e) {
		throw wrapError(e, 'taxGroupPostgresRepository.checkDuplicateTaxGroup');
	}
}
