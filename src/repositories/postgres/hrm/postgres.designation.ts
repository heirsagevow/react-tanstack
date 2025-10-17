import { type Executor, db } from '@/integrations/drizzle/db';
import { designations } from '@/integrations/drizzle/schemas/hrm';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createDesignation(
	designation: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(designations)
			.values(designation)
			.returning({ id: designations.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'designationPostgresRepository.createDesignation');
	}
}

export async function getDesignationById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(designations)
			.where(eq(designations.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.getDesignationById');
	}
}

export async function getDesignationList(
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
					return [sortDirection(designations.id)];
				case 'name':
					return [sortDirection(designations.name)];
				case 'description':
					return [sortDirection(designations.description)];
				default:
					return [sortDirection(designations.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			const searchTerm = `%${pageInfo.search}%`;
			baseWhere.push(or(ilike(designations.name, searchTerm)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(designations)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: designations.id,
				name: designations.name,
				description: designations.description,
			})
			.from(designations)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			designations: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.getDesignationList');
	}
}

export async function getDesignationOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(designations)
			.orderBy(asc(designations.name));
		return result;
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.getDesignationOptions');
	}
}

export async function updateDesignationById(
	departmentId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(designations)
			.set(data)
			.where(eq(designations.id, departmentId));
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.updateDesignationById');
	}
}

export async function deleteDesignationById(
	departmentId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(designations).where(eq(designations.id, departmentId));
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.deleteDesignationById');
	}
}

export async function checkDuplicateDesignationName(
	designationName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(designations)
			.where(eq(designations.name, designationName));
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'departmentPostgresRepository.checkDuplicateDesignationName',
		);
	}
}
