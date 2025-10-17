import { type Executor, db } from '@/integrations/drizzle/db';
import { departments } from '@/integrations/drizzle/schemas/hrm';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createDepartment(
	department: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(departments)
			.values(department)
			.returning({ id: departments.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.createDepartment');
	}
}

export async function getDepartmentById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(departments)
			.where(eq(departments.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.getDepartmentById');
	}
}

export async function getDepartmentList(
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
					return [sortDirection(departments.id)];
				case 'name':
					return [sortDirection(departments.name)];
				case 'code':
					return [sortDirection(departments.code)];
				case 'description':
					return [sortDirection(departments.description)];
				default:
					return [sortDirection(departments.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			const searchTerm = `%${pageInfo.search}%`;
			baseWhere.push(
				or(
					ilike(departments.name, searchTerm),
					ilike(departments.code, searchTerm),
				),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(departments)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: departments.id,
				name: departments.name,
				code: departments.code,
				description: departments.description,
			})
			.from(departments)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			departments: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.getDepartmentList');
	}
}

export async function getDepartmentOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(departments)
			.orderBy(asc(departments.name));
		return result;
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.getDepartmentOptions');
	}
}

export async function updateDepartmentById(
	departmentId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(departments)
			.set(data)
			.where(eq(departments.id, departmentId));
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.updateDepartmentById');
	}
}

export async function deleteDepartmentById(
	departmentId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(departments).where(eq(departments.id, departmentId));
	} catch (e) {
		throw wrapError(e, 'departmentPostgresRepository.deleteDepartmentById');
	}
}

export async function checkDuplicateDepartmentName(
	departmentName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(departments)
			.where(eq(departments.name, departmentName));
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'departmentPostgresRepository.checkDuplicateDepartmentName',
		);
	}
}
