import { type Executor, db } from '@/integrations/drizzle/db';
import {
	paymentAccountTypes,
	paymentAccounts,
} from '@/integrations/drizzle/schemas/payment-account';
import { users } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or, sql } from 'drizzle-orm';

export async function createPaymentAccount(
	paymentAccount: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(paymentAccounts)
			.values(paymentAccount)
			.returning({ id: paymentAccounts.id });

		return result[0].id;
	} catch (e) {
		throw wrapError(e, 'paymentAccountPostgresRepository.createPaymentAccount');
	}
}

export async function getPaymentAccountById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				id: paymentAccounts.id,
				name: paymentAccounts.name,
				accountTypeId: paymentAccounts.accountTypeId,
				accountTypeName: paymentAccountTypes.name,
				accountNumber: paymentAccounts.accountNumber,
				openingBalance: paymentAccounts.openingBalance,
				details: paymentAccounts.details,
				note: paymentAccounts.note,
				isActive: paymentAccounts.isActive,
				createdBy: paymentAccounts.createdBy,
				createdAt: paymentAccounts.createdAt,
				updatedBy: paymentAccounts.updatedBy,
				updatedAt: paymentAccounts.updatedAt,
			})
			.from(paymentAccounts)
			.leftJoin(
				paymentAccountTypes,
				eq(paymentAccounts.accountTypeId, paymentAccountTypes.id),
			)
			.where(eq(paymentAccounts.id, id));

		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'paymentAccountPostgresRepository.getPaymentAccountById');
	}
}

export async function getPaymentAccountList(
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
					return [sortDirection(paymentAccounts.id)];
				case 'name':
					return [sortDirection(paymentAccounts.name)];
				case 'accountTypeId':
					return [sortDirection(paymentAccounts.accountTypeId)];
				case 'accountTypeName':
					return [sortDirection(paymentAccountTypes.name)];
				case 'accountNumber':
					return [sortDirection(paymentAccounts.accountNumber)];
				case 'openingBalance':
					return [sortDirection(paymentAccounts.openingBalance)];
				case 'isActive':
					return [sortDirection(paymentAccounts.isActive)];
				case 'createdBy':
					return [sortDirection(users.firstName), sortDirection(users.lastName)];
				default:
					return [sortDirection(paymentAccounts.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive) {
			baseWhere.push(eq(paymentAccounts.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			baseWhere.push(
				or(
					ilike(paymentAccounts.name, `%${pageInfo.search}%`),
					ilike(paymentAccounts.accountNumber, `%${pageInfo.search}%`),
				),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(paymentAccounts)
			.leftJoin(
				paymentAccountTypes,
				eq(paymentAccounts.accountTypeId, paymentAccountTypes.id),
			)
			.leftJoin(users, eq(sql`${paymentAccounts.createdBy}::int`, users.id))
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: paymentAccounts.id,
				name: paymentAccounts.name,
				accountTypeId: paymentAccounts.accountTypeId,
				accountTypeName: paymentAccountTypes.name,
				accountNumber: paymentAccounts.accountNumber,
				openingBalance: paymentAccounts.openingBalance,
				details: paymentAccounts.details,
				note: paymentAccounts.note,
				isActive: paymentAccounts.isActive,
				addedByFirstName: users.firstName,
				addedByLastName: users.lastName,
				createdBy: paymentAccounts.createdBy,
				createdAt: paymentAccounts.createdAt,
				updatedBy: paymentAccounts.updatedBy,
				updatedAt: paymentAccounts.updatedAt,
			})
			.from(paymentAccounts)
			.leftJoin(
				paymentAccountTypes,
				eq(paymentAccounts.accountTypeId, paymentAccountTypes.id),
			)
			.leftJoin(users, eq(sql`${paymentAccounts.createdBy}::int`, users.id))
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			paymentAccounts: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'paymentAccountPostgresRepository.getPaymentAccountList');
	}
}

export async function getPaymentAccountOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: paymentAccounts.name,
				value: paymentAccounts.id,
			})
			.from(paymentAccounts)
			.where(eq(paymentAccounts.isActive, true))
			.orderBy(asc(paymentAccounts.name));

		return result;
	} catch (e) {
		throw wrapError(
			e,
			'paymentAccountPostgresRepository.getPaymentAccountOptions',
		);
	}
}

export async function updatePaymentAccount(
	paymentAccountId: number,
	paymentAccount: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(paymentAccounts)
			.set(paymentAccount)
			.where(eq(paymentAccounts.id, paymentAccountId));
	} catch (e) {
		throw wrapError(e, 'paymentAccountPostgresRepository.updatePaymentAccount');
	}
}

export async function deletePaymentAccountById(
	paymentAccountId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(paymentAccounts)
			.where(eq(paymentAccounts.id, paymentAccountId));
	} catch (e) {
		throw wrapError(e, 'paymentAccountPostgresRepository.deletePaymentAccount');
	}
}

export async function checkDuplicatePaymentAccount(
	name: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: paymentAccounts.id })
			.from(paymentAccounts)
			.where(eq(paymentAccounts.name, name));
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'paymentAccountPostgresRepository.checkDuplicatePaymentAccount',
		);
	}
}
