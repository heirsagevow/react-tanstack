import { type Executor, db } from '@/integrations/drizzle/db';
import { sellingPriceGroups } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike } from 'drizzle-orm';

export async function createSellingPriceGroup(
	sellingPriceGroup: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(sellingPriceGroups)
			.values(sellingPriceGroup)
			.returning({ id: sellingPriceGroups.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'sellingPriceGroupPostgresRepository.createSellingPriceGroup',
		);
	}
}

export async function getSellingPriceGroupById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(sellingPriceGroups)
			.where(eq(sellingPriceGroups.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'sellingPriceGroupPostgresRepository.getSellingPriceGroupById',
		);
	}
}

export async function getSellingPriceGroupList(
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
					return [sortDirection(sellingPriceGroups.id)];
				case 'name':
					return [sortDirection(sellingPriceGroups.name)];
				case 'description':
					return [sortDirection(sellingPriceGroups.description)];
				case 'isActive':
					return [sortDirection(sellingPriceGroups.isActive)];
				default:
					return [sortDirection(sellingPriceGroups.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(sellingPriceGroups.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			baseWhere.push(ilike(sellingPriceGroups.name, `%${pageInfo.search}%`));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(sellingPriceGroups)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: sellingPriceGroups.id,
				name: sellingPriceGroups.name,
				description: sellingPriceGroups.description,
				isActive: sellingPriceGroups.isActive,
			})
			.from(sellingPriceGroups)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			sellingPriceGroups: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(
			e,
			'sellingPriceGroupPostgresRepository.getSellingPriceGroupList',
		);
	}
}

export async function getSellingPriceGroupOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: sellingPriceGroups.name,
				value: sellingPriceGroups.id,
			})
			.from(sellingPriceGroups)
			.where(eq(sellingPriceGroups.isActive, true));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'sellingPriceGroupPostgresRepository.getSellingPriceGroupOptions',
		);
	}
}

export async function updateSellingPriceGroupById(
	sellingPriceGroupId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(sellingPriceGroups)
			.set(data)
			.where(eq(sellingPriceGroups.id, sellingPriceGroupId));
	} catch (e) {
		throw wrapError(
			e,
			'sellingPriceGroupPostgresRepository.updateSellingPriceGroupById',
		);
	}
}

export async function deleteSellingPriceGroupById(
	sellingPriceGroupId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(sellingPriceGroups)
			.where(eq(sellingPriceGroups.id, sellingPriceGroupId));
	} catch (e) {
		throw wrapError(
			e,
			'sellingPriceGroupPostgresRepository.deleteSellingPriceGroupById',
		);
	}
}
