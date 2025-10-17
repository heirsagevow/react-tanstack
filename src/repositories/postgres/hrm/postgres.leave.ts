import { type Executor, db } from '@/integrations/drizzle/db';
import { leaveTypes, leaves } from '@/integrations/drizzle/schemas/hrm';
import { users } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, gte, ilike, lte, or } from 'drizzle-orm';

export async function createLeave(leave: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(leaves)
			.values(leave)
			.returning({ id: leaves.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'leavePostgresRepository.createLeave');
	}
}

export async function getLeaveById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select({
				id: leaves.id,
				referenceNumber: leaves.referenceNumber,
				leaveTypeId: leaves.leaveTypeId,
				leaveTypeName: leaveTypes.name,
				startDate: leaves.startDate,
				endDate: leaves.endDate,
				reason: leaves.reason,
				status: leaves.status,
				createdBy: leaves.createdBy,
				createdAt: leaves.createdAt,
				updatedBy: leaves.updatedBy,
				updatedAt: leaves.updatedAt,
			})
			.from(leaves)
			.leftJoin(leaveTypes, eq(leaves.leaveTypeId, leaveTypes.id))
			.where(eq(leaves.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'leavePostgresRepository.getLeaveById');
	}
}

export async function getLastLeaveReferenceNumber(executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(leaves)
			.orderBy(desc(leaves.id))
			.limit(1);
		return result[0]?.referenceNumber ?? null;
	} catch (e) {
		throw wrapError(e, 'leavePostgresRepository.getLastLeaveReferenceNumber');
	}
}

export async function getLeaveList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(leaves.id)];
				case 'referenceNumber':
					return [sortDirection(leaves.referenceNumber)];
				case 'leaveTypeId':
					return [sortDirection(leaves.leaveTypeId)];
				case 'userFullName':
					return [sortDirection(users.firstName), sortDirection(users.lastName)];
				case 'date':
					return [sortDirection(leaves.startDate), sortDirection(leaves.endDate)];
				case 'reason':
					return [sortDirection(leaves.reason)];
				case 'status':
					return [sortDirection(leaves.status)];
				default:
					return [sortDirection(leaves.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.status) {
			baseWhere.push(eq(leaves.status, pageInfo.status));
		}

		if (pageInfo.leaveTypeId) {
			baseWhere.push(eq(leaves.leaveTypeId, pageInfo.leaveTypeId));
		}

		if (pageInfo.startDate && pageInfo.endDate) {
			baseWhere.push(
				and(
					gte(leaves.startDate, pageInfo.startDate),
					lte(leaves.endDate, pageInfo.endDate),
				),
			);
		}

		if (pageInfo.search) {
			const searchTerm = `%${pageInfo.search}%`;
			baseWhere.push(
				or(
					ilike(leaves.referenceNumber, searchTerm),
					ilike(leaveTypes.name, searchTerm),
					ilike(users.firstName, searchTerm),
					ilike(users.lastName, searchTerm),
				),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(leaves)
			.leftJoin(leaveTypes, eq(leaves.leaveTypeId, leaveTypes.id))
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: leaves.id,
				referenceNumber: leaves.referenceNumber,
				leaveTypeId: leaves.leaveTypeId,
				leaveTypeName: leaveTypes.name,
				startDate: leaves.startDate,
				endDate: leaves.endDate,
				reason: leaves.reason,
				status: leaves.status,
			})
			.from(leaves)
			.leftJoin(leaveTypes, eq(leaves.leaveTypeId, leaveTypes.id))
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			leaves: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'leavePostgresRepository.getLeaveList');
	}
}

export async function updateLeave(leave: any, executor: Executor = db) {
	try {
		await executor.update(leaves).set(leave).where(eq(leaves.id, leave.id));
	} catch (e) {
		throw wrapError(e, 'leavePostgresRepository.updateLeave');
	}
}

export async function deleteLeaveById(id: number, executor: Executor = db) {
	try {
		await executor.delete(leaves).where(eq(leaves.id, id));
	} catch (e) {
		throw wrapError(e, 'leavePostgresRepository.deleteLeaveById');
	}
}
