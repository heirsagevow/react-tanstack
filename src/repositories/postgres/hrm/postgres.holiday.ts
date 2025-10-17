import { type Executor, db } from '@/integrations/drizzle/db';
import { holidays } from '@/integrations/drizzle/schemas/hrm';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, gte, ilike, lte, or } from 'drizzle-orm';

export async function createHoliday(holiday: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(holidays)
			.values(holiday)
			.returning({ id: holidays.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'holidayPostgresRepository.createHoliday');
	}
}

export async function getHolidayById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(holidays)
			.where(eq(holidays.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'holidayPostgresRepository.getHolidayById');
	}
}

export async function getHolidayList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(holidays.id)];
				case 'name':
					return [sortDirection(holidays.name)];
				case 'date':
					return [
						sortDirection(holidays.startDate),
						sortDirection(holidays.endDate),
					];
				case 'businessLocationId':
					return [sortDirection(holidays.businessLocationId)];
				case 'note':
					return [sortDirection(holidays.note)];
				default:
					return [sortDirection(holidays.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.businessLocationId) {
			baseWhere.push(eq(holidays.businessLocationId, pageInfo.businessLocationId));
		}

		if (pageInfo.startDate && pageInfo.endDate) {
			baseWhere.push(
				and(
					gte(holidays.startDate, pageInfo.startDate),
					lte(holidays.endDate, pageInfo.endDate),
				),
			);
		}

		if (pageInfo.search) {
			const searchTerm = `%${pageInfo.search}%`;
			baseWhere.push(or(ilike(holidays.name, searchTerm)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(holidays)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: holidays.id,
				name: holidays.name,
				startDate: holidays.startDate,
				endDate: holidays.endDate,
				businessLocationId: holidays.businessLocationId,
				note: holidays.note,
			})
			.from(holidays)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			holidays: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'holidayPostgresRepository.getHolidayList');
	}
}

export async function getHolidayOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(holidays)
			.orderBy(asc(holidays.name));
		return result;
	} catch (e) {
		throw wrapError(e, 'holidayPostgresRepository.getHolidayOptions');
	}
}

export async function updateHolidayById(
	holidayId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor.update(holidays).set(data).where(eq(holidays.id, holidayId));
	} catch (e) {
		throw wrapError(e, 'holidayPostgresRepository.updateHolidayById');
	}
}

export async function deleteHolidayById(
	holidayId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(holidays).where(eq(holidays.id, holidayId));
	} catch (e) {
		throw wrapError(e, 'holidayPostgresRepository.deleteHolidayById');
	}
}

export async function checkDuplicateHolidayName(
	holidayName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(holidays)
			.where(eq(holidays.name, holidayName));
		return result.length > 0;
	} catch (e) {
		throw wrapError(e, 'holidayPostgresRepository.checkDuplicateHolidayName');
	}
}
