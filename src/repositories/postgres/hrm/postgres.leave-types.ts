import { type Executor, db } from '@/integrations/drizzle/db';
import { leaveTypes } from '@/integrations/drizzle/schemas/hrm';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createLeaveType(leaveType: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(leaveTypes)
			.values(leaveType)
			.returning({ id: leaveTypes.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'leaveTypePostgresRepository.createLeaveType');
	}
}

export async function getLeaveTypeById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(leaveTypes)
			.where(eq(leaveTypes.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'leaveTypePostgresRepository.getLeaveTypeById');
	}
}

export async function getLeaveTypeList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(leaveTypes.id)];
				case 'name':
					return [sortDirection(leaveTypes.name)];
				case 'maxLeaveCount':
					return [sortDirection(leaveTypes.maxLeaveCount)];
				case 'leaveCountInterval':
					return [sortDirection(leaveTypes.leaveCountInterval)];
				default:
					return [sortDirection(leaveTypes.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(or(ilike(leaveTypes.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(leaveTypes)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select()
			.from(leaveTypes)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			leaveTypes: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'leaveTypePostgresRepository.getLeaveTypeList');
	}
}

export async function getLeaveTypeOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({ id: leaveTypes.id, name: leaveTypes.name })
			.from(leaveTypes);
		return result;
	} catch (e) {
		throw wrapError(e, 'leaveTypePostgresRepository.getLeaveTypeOptions');
	}
}

export async function updateLeaveType(
	leaveTypeId: number,
	leaveType: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(leaveTypes)
			.set(leaveType)
			.where(eq(leaveTypes.id, leaveTypeId));
	} catch (e) {
		throw wrapError(e, 'leaveTypePostgresRepository.updateLeaveType');
	}
}

export async function deleteLeaveTypeById(id: number, executor: Executor = db) {
	try {
		await executor.delete(leaveTypes).where(eq(leaveTypes.id, id));
	} catch (e) {
		throw wrapError(e, 'leaveTypePostgresRepository.deleteLeaveTypeById');
	}
}

export async function checkDuplicateLeaveTypeName(
	leaveTypeName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: leaveTypes.id })
			.from(leaveTypes)
			.where(eq(leaveTypes.name, leaveTypeName))
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(e, 'leaveTypePostgresRepository.checkDuplicateLeaveTypeName');
	}
}
