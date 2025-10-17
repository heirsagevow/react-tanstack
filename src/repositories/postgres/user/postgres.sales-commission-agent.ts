import { type Executor, db } from '@/integrations/drizzle/db';
import { salesCommissionAgents } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createSalesCommissionAgent(
	data: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(salesCommissionAgents)
			.values(data)
			.returning({ id: salesCommissionAgents.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'salesCommissionAgentPostgresRepository.createSalesCommissionAgent',
		);
	}
}

export async function getSalesCommissionAgentById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(salesCommissionAgents)
			.where(eq(salesCommissionAgents.id, id))
			.limit(1);
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'salesCommissionAgentPostgresRepository.getSalesCommissionAgentById',
		);
	}
}

export async function getSalesCommissionAgentList(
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
					return [sortDirection(salesCommissionAgents.id)];
				case 'name':
					return [
						sortDirection(salesCommissionAgents.firstName),
						sortDirection(salesCommissionAgents.lastName),
					];
				case 'email':
					return [sortDirection(salesCommissionAgents.email)];
				case 'phoneNumber':
					return [sortDirection(salesCommissionAgents.phoneNumber)];
				case 'address':
					return [sortDirection(salesCommissionAgents.address)];
				case 'salesCommissionPercentage':
					return [sortDirection(salesCommissionAgents.salesCommissionPercentage)];
				default:
					return [sortDirection(salesCommissionAgents.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			const searchTerm = `%${pageInfo.search}%`;
			baseWhere.push(
				or(
					ilike(salesCommissionAgents.firstName, searchTerm),
					ilike(salesCommissionAgents.lastName, searchTerm),
				),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(salesCommissionAgents)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: salesCommissionAgents.id,
				firstName: salesCommissionAgents.firstName,
				lastName: salesCommissionAgents.lastName,
				email: salesCommissionAgents.email,
				phoneNumber: salesCommissionAgents.phoneNumber,
				address: salesCommissionAgents.address,
				salesCommissionPercentage: salesCommissionAgents.salesCommissionPercentage,
			})
			.from(salesCommissionAgents)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			salesCommissionAgents: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(
			e,
			'salesCommissionAgentPostgresRepository.getSalesCommissionAgentList',
		);
	}
}

export async function getSalesCommissionAgentOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				id: salesCommissionAgents.id,
				firstName: salesCommissionAgents.firstName,
				lastName: salesCommissionAgents.lastName,
			})
			.from(salesCommissionAgents);
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'salesCommissionAgentPostgresRepository.getSalesCommissionAgentOptions',
		);
	}
}

export async function updateSalesCommissionAgentById(
	id: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(salesCommissionAgents)
			.set(data)
			.where(eq(salesCommissionAgents.id, id));
	} catch (e) {
		throw wrapError(
			e,
			'salesCommissionAgentPostgresRepository.updateSalesCommissionAgentById',
		);
	}
}

export async function deleteSalesCommissionAgentById(
	id: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(salesCommissionAgents)
			.where(eq(salesCommissionAgents.id, id));
	} catch (e) {
		throw wrapError(
			e,
			'salesCommissionAgentPostgresRepository.deleteSalesCommissionAgentById',
		);
	}
}
