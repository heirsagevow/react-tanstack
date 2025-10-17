import { type Executor, db } from '@/integrations/drizzle/db';
import { customerGroups } from '@/integrations/drizzle/schemas/contact';
import { sellingPriceGroups } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createCustomerGroup(
	customerGroup: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(customerGroups)
			.values(customerGroup)
			.returning({ id: customerGroups.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'customerGroupPostgresRepository.createCustomerGroup');
	}
}

export async function getCustomerGroupById(
	customerGroupId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(customerGroups)
			.where(eq(customerGroups.id, customerGroupId))
			.limit(1);
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'customerGroupPostgresRepository.getCustomerGroupById');
	}
}

export async function getCustomerGroupList(
	pageInfo: any,
	executor: Executor = db,
) {
	try {
		const limit = pageInfo.pageSize;
		const offset =
			pageInfo.pageSize > 0 ? (pageInfo.page - 1) * pageInfo.pageSize : 0;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(customerGroups.id)];
				case 'name':
					return [sortDirection(customerGroups.name)];
				case 'priceCalculationType':
					return [sortDirection(customerGroups.priceCalculationType)];
				case 'sellingPriceGroupId':
					return [sortDirection(customerGroups.sellingPriceGroupId)];
				case 'percentage':
					return [sortDirection(customerGroups.percentage)];
				case 'isActive':
					return [sortDirection(customerGroups.isActive)];
				default:
					return [sortDirection(customerGroups.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(customerGroups.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			const searchTerm = `%${pageInfo.search}%`;
			baseWhere.push(or(ilike(customerGroups.name, searchTerm)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(customerGroups)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: customerGroups.id,
				name: customerGroups.name,
				priceCalculationType: customerGroups.priceCalculationType,
				sellingPriceGroupId: customerGroups.sellingPriceGroupId,
				sellingPriceGroupName: sellingPriceGroups.name,
				percentage: customerGroups.percentage,
				isActive: customerGroups.isActive,
			})
			.from(customerGroups)
			.leftJoin(
				sellingPriceGroups,
				eq(customerGroups.sellingPriceGroupId, sellingPriceGroups.id),
			)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			customerGroups: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'customerGroupPostgresRepository.getCustomerGroupList');
	}
}

export async function getCustomerGroupOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: customerGroups.name,
				value: customerGroups.id,
			})
			.from(customerGroups)
			.where(eq(customerGroups.isActive, true))
			.orderBy(asc(customerGroups.name));

		return result;
	} catch (e) {
		throw wrapError(e, 'customerGroupPostgresRepository.getCustomerGroupOptions');
	}
}

export async function updateCustomerGroupById(
	customerGroupId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(customerGroups)
			.set(data)
			.where(eq(customerGroups.id, customerGroupId));
	} catch (e) {
		throw wrapError(e, 'customerGroupPostgresRepository.updateCustomerGroupById');
	}
}

export async function deleteCustomerGroupById(
	customerGroupId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(customerGroups)
			.where(eq(customerGroups.id, customerGroupId));
	} catch (e) {
		throw wrapError(e, 'customerGroupPostgresRepository.deleteCustomerGroupById');
	}
}
