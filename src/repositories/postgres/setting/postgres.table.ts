import { type Executor, db } from '@/integrations/drizzle/db';
import {
	businessLocations,
	tables,
} from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createTable(table: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(tables)
			.values(table)
			.returning({ id: tables.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'tablePostgresRepository.createTable');
	}
}

export async function getTableById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select({
				id: tables.id,
				businessLocationId: tables.businessLocationId,
				businessLocationName: businessLocations.name,
				name: tables.name,
				description: tables.description,
				createdBy: tables.createdBy,
				createdAt: tables.createdAt,
				updatedBy: tables.updatedBy,
				updatedAt: tables.updatedAt,
			})
			.from(tables)
			.leftJoin(
				businessLocations,
				eq(tables.businessLocationId, businessLocations.id),
			)
			.where(eq(tables.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'tablePostgresRepository.getTableById');
	}
}

export async function getTableList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(tables.id)];
				case 'name':
					return [sortDirection(tables.name)];
				case 'businessLocationName':
					return [sortDirection(businessLocations.name)];
				default:
					return [sortDirection(tables.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(
				or(
					ilike(tables.name, `%${pageInfo.search}%`),
					ilike(businessLocations.name, `%${pageInfo.search}%`),
				),
			);
		}

		if (pageInfo.businessLocationId) {
			baseWhere.push(eq(tables.businessLocationId, pageInfo.businessLocationId));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(tables)
			.leftJoin(
				businessLocations,
				eq(tables.businessLocationId, businessLocations.id),
			)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: tables.id,
				businessLocationId: tables.businessLocationId,
				businessLocationName: businessLocations.name,
				name: tables.name,
				description: tables.description,
				createdBy: tables.createdBy,
				createdAt: tables.createdAt,
				updatedBy: tables.updatedBy,
				updatedAt: tables.updatedAt,
			})
			.from(tables)
			.leftJoin(
				businessLocations,
				eq(tables.businessLocationId, businessLocations.id),
			)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			tables: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'tablePostgresRepository.getTableList');
	}
}

export async function getTableOptions(
	businessLocationId?: number,
	executor: Executor = db,
) {
	try {
		const query = executor
			.select({
				label: tables.name,
				value: tables.id,
			})
			.from(tables)
			.leftJoin(
				businessLocations,
				eq(tables.businessLocationId, businessLocations.id),
			);

		if (businessLocationId) {
			query.where(eq(tables.businessLocationId, businessLocationId));
		}

		const result = await query;
		return result;
	} catch (e) {
		throw wrapError(e, 'tablePostgresRepository.getTableOptions');
	}
}

export async function updateTableById(
	tableId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor.update(tables).set(data).where(eq(tables.id, tableId));
	} catch (e) {
		throw wrapError(e, 'tablePostgresRepository.updateTableById');
	}
}

export async function deleteTableById(
	tableId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(tables).where(eq(tables.id, tableId));
	} catch (e) {
		throw wrapError(e, 'tablePostgresRepository.deleteTableById');
	}
}

export async function checkDuplicateTable(
	tableName: string,
	businessLocationId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: tables.id })
			.from(tables)
			.where(
				and(
					eq(tables.name, tableName),
					eq(tables.businessLocationId, businessLocationId),
				),
			);
		return result.length > 0;
	} catch (e) {
		throw wrapError(e, 'tablePostgresRepository.checkDuplicateTable');
	}
}
