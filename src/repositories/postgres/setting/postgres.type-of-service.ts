import { type Executor, db } from '@/integrations/drizzle/db';
import { typeOfServices } from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createTypeOfService(
	typeOfService: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(typeOfServices)
			.values(typeOfService)
			.returning({ id: typeOfServices.id });
		return result[0].id;
	} catch (e) {
		throw wrapError(e, 'typeOfServicePostgresRepository.createTypeOfService');
	}
}

export async function getTypeOfServiceById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(typeOfServices)
			.where(eq(typeOfServices.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'typeOfServicePostgresRepository.getTypeOfServiceById');
	}
}

export async function getTypeOfServiceList(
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
					return [sortDirection(typeOfServices.id)];
				case 'name':
					return [sortDirection(typeOfServices.name)];
				case 'description':
					return [sortDirection(typeOfServices.description)];
				case 'packingChargeType':
					return [sortDirection(typeOfServices.packingChargeType)];
				case 'packingChargeValue':
					return [sortDirection(typeOfServices.packingChargeValue)];
				default:
					return [sortDirection(typeOfServices.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(or(ilike(typeOfServices.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(typeOfServices)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: typeOfServices.id,
				name: typeOfServices.name,
				description: typeOfServices.description,
				packingChargeType: typeOfServices.packingChargeType,
				packingChargeValue: typeOfServices.packingChargeValue,
			})
			.from(typeOfServices)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			typeOfServices: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'typeOfServicePostgresRepository.getTypeOfServiceList');
	}
}

export async function getTypeOfServiceOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: typeOfServices.name,
				value: typeOfServices.id,
			})
			.from(typeOfServices);
		return result;
	} catch (e) {
		throw wrapError(e, 'typeOfServicePostgresRepository.getTypeOfServiceOptions');
	}
}

export async function updateTypeOfService(
	typeOfServiceId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(typeOfServices)
			.set(data)
			.where(eq(typeOfServices.id, typeOfServiceId));
	} catch (e) {
		throw wrapError(e, 'typeOfServicePostgresRepository.updateTypeOfService');
	}
}

export async function deleteTypeOfService(
	typeOfServiceId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(typeOfServices)
			.where(eq(typeOfServices.id, typeOfServiceId));
	} catch (e) {
		throw wrapError(e, 'typeOfServicePostgresRepository.deleteTypeOfService');
	}
}

export async function checkDuplicateTypeOfService(
	name: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(typeOfServices)
			.where(eq(typeOfServices.name, name));
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'typeOfServicePostgresRepository.checkDuplicateTypeOfService',
		);
	}
}
