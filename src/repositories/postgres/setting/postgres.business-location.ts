import { type Executor, db } from '@/integrations/drizzle/db';
import { businessLocations } from '@/integrations/drizzle/schemas/setting';
import { userBusinessLocations } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createBusinessLocation(
	businessLocation: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(businessLocations)
			.values(businessLocation)
			.returning({ id: businessLocations.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'businessLocationPostgresRepository.createBusinessLocation',
		);
	}
}

export async function getBusinessLocationById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(businessLocations)
			.where(eq(businessLocations.id, id))
			.limit(1);
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'businessLocationPostgresRepository.getBusinessLocationById',
		);
	}
}

export async function getAllBusinessLocations(executor: Executor = db) {
	try {
		const result = await executor.select().from(businessLocations);
		return result ?? [];
	} catch (e) {
		throw wrapError(
			e,
			'businessLocationPostgresRepository.getAllBusinessLocations',
		);
	}
}

export async function getBusinessLocationList(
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
					return [sortDirection(businessLocations.id)];
				case 'name':
					return [sortDirection(businessLocations.name)];
				case 'country':
					return [sortDirection(businessLocations.country)];
				case 'state':
					return [sortDirection(businessLocations.state)];
				case 'city':
					return [sortDirection(businessLocations.city)];
				case 'isActive':
					return [sortDirection(businessLocations.isActive)];
				default:
					return [sortDirection(businessLocations.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(businessLocations.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			const searchTerm = `%${pageInfo.search}%`;
			baseWhere.push(
				or(
					ilike(businessLocations.name, searchTerm),
					ilike(businessLocations.country, searchTerm),
					ilike(businessLocations.state, searchTerm),
					ilike(businessLocations.city, searchTerm),
				),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(businessLocations)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: businessLocations.id,
				name: businessLocations.name,
				country: businessLocations.country,
				state: businessLocations.state,
				city: businessLocations.city,
				isActive: businessLocations.isActive,
			})
			.from(businessLocations)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			businessLocations: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(
			e,
			'businessLocationPostgresRepository.getBusinessLocationList',
		);
	}
}

export async function getBusinessLocationsByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(userBusinessLocations)
			.leftJoin(
				businessLocations,
				eq(userBusinessLocations.businessLocationId, businessLocations.id),
			)
			.where(eq(userBusinessLocations.userId, userId));
		return result.map((res) => res.business_location!);
	} catch (e) {
		throw wrapError(
			e,
			'businessLocationPostgresRepository.getBusinessLocationsByUserId',
		);
	}
}

export async function getBusinessLocationOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(businessLocations)
			.where(eq(businessLocations.isActive, true));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'businessLocationPostgresRepository.getBusinessLocationOptions',
		);
	}
}

export async function updateBusinessLocationById(
	id: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(businessLocations)
			.set(data)
			.where(eq(businessLocations.id, id));
	} catch (e) {
		throw wrapError(
			e,
			'businessLocationPostgresRepository.updateBusinessLocationById',
		);
	}
}

export async function deleteBusinessLocationById(
	id: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(businessLocations).where(eq(businessLocations.id, id));
	} catch (e) {
		throw wrapError(
			e,
			'businessLocationPostgresRepository.deleteBusinessLocationById',
		);
	}
}

export async function checkDuplicateBusinessLocationName(
	name: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(businessLocations)
			.where(eq(businessLocations.name, name))
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'businessLocationPostgresRepository.checkDuplicateBusinessLocationName',
		);
	}
}

export async function getListBusinessLocationInvoiceLayout(
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				id: businessLocations.id,
				name: businessLocations.name,
				posInvoiceLayoutId: businessLocations.posInvoiceLayoutId,
				saleInvoiceLayoutId: businessLocations.saleInvoiceLayoutId,
			})
			.from(businessLocations)
			.orderBy(asc(businessLocations.name));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'businessLocationPostgresRepository.getListBusinessLocationInvoiceLayout',
		);
	}
}
