import { type Executor, db } from '@/integrations/drizzle/db';
import { paymentAccountTypes } from '@/integrations/drizzle/schemas/payment-account';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';

const parentPaymentAccountTypes = alias(
	paymentAccountTypes,
	'parent_payment_account_types',
);

export async function createPaymentAccountType(
	paymentAccountType: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(paymentAccountTypes)
			.values(paymentAccountType)
			.returning({ id: paymentAccountTypes.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'paymentAccountTypePostgresRepository.createPaymentAccountType',
		);
	}
}

export async function getPaymentAccountTypeById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				id: paymentAccountTypes.id,
				parentAccountTypeId: paymentAccountTypes.parentAccountTypeId,
				parentAccountTypeName: parentPaymentAccountTypes.name,
				name: paymentAccountTypes.name,
				isActive: paymentAccountTypes.isActive,
				createdBy: paymentAccountTypes.createdBy,
				createdAt: paymentAccountTypes.createdAt,
				updatedBy: paymentAccountTypes.updatedBy,
				updatedAt: paymentAccountTypes.updatedAt,
			})
			.from(paymentAccountTypes)
			.where(eq(paymentAccountTypes.id, id))
			.leftJoin(
				parentPaymentAccountTypes,
				eq(paymentAccountTypes.parentAccountTypeId, parentPaymentAccountTypes.id),
			);
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'paymentAccountTypePostgresRepository.getPaymentAccountTypeById',
		);
	}
}

export async function getPaymentAccountTypeList(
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
					return [sortDirection(paymentAccountTypes.id)];
				case 'parentAccountTypeId':
					return [sortDirection(paymentAccountTypes.parentAccountTypeId)];
				case 'parentAccountTypeName':
					return [sortDirection(parentPaymentAccountTypes.name)];
				case 'name':
					return [sortDirection(paymentAccountTypes.name)];
				case 'isActive':
					return [sortDirection(paymentAccountTypes.isActive)];
				default:
					return [sortDirection(paymentAccountTypes.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.parentAccountTypeId) {
			baseWhere.push(
				eq(paymentAccountTypes.parentAccountTypeId, pageInfo.parentAccountTypeId),
			);
		}

		if (pageInfo.isActive) {
			baseWhere.push(eq(paymentAccountTypes.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			baseWhere.push(or(ilike(paymentAccountTypes.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(paymentAccountTypes)
			.leftJoin(
				parentPaymentAccountTypes,
				eq(paymentAccountTypes.parentAccountTypeId, parentPaymentAccountTypes.id),
			)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: paymentAccountTypes.id,
				parentAccountTypeId: paymentAccountTypes.parentAccountTypeId,
				parentAccountTypeName: parentPaymentAccountTypes.name,
				name: paymentAccountTypes.name,
				isActive: paymentAccountTypes.isActive,
				createdBy: paymentAccountTypes.createdBy,
				createdAt: paymentAccountTypes.createdAt,
				updatedBy: paymentAccountTypes.updatedBy,
				updatedAt: paymentAccountTypes.updatedAt,
			})
			.from(paymentAccountTypes)
			.leftJoin(
				parentPaymentAccountTypes,
				eq(paymentAccountTypes.parentAccountTypeId, parentPaymentAccountTypes.id),
			)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			paymentAccountTypes: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(
			e,
			'paymentAccountTypePostgresRepository.getPaymentAccountTypeList',
		);
	}
}

export async function getPaymentAccountTypeOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({ label: paymentAccountTypes.name, value: paymentAccountTypes.id })
			.from(paymentAccountTypes)
			.where(eq(paymentAccountTypes.isActive, true))
			.orderBy(asc(paymentAccountTypes.name));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'paymentAccountTypePostgresRepository.getPaymentAccountTypeOptions',
		);
	}
}

export async function updatePaymentAccountType(
	paymentAccountTypeId: number,
	paymentAccountType: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(paymentAccountTypes)
			.set(paymentAccountType)
			.where(eq(paymentAccountTypes.id, paymentAccountTypeId));
	} catch (e) {
		throw wrapError(
			e,
			'paymentAccountTypePostgresRepository.updatePaymentAccountType',
		);
	}
}

export async function deletePaymentAccountTypeById(
	id: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(paymentAccountTypes)
			.where(eq(paymentAccountTypes.id, id));
	} catch (e) {
		throw wrapError(
			e,
			'paymentAccountTypePostgresRepository.deletePaymentAccountTypeById',
		);
	}
}
export async function checkDuplicatePaymentAccountType(
	paymentAccountTypeName: string,
	parentAccountTypeId: number | null,
	executor: Executor = db,
) {
	try {
		const baseWhere = [eq(paymentAccountTypes.name, paymentAccountTypeName)];

		if (parentAccountTypeId !== null) {
			baseWhere.push(
				eq(paymentAccountTypes.parentAccountTypeId, parentAccountTypeId),
			);
		}

		const result = await executor
			.select({ id: paymentAccountTypes.id })
			.from(paymentAccountTypes)
			.where(and(...baseWhere));
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'paymentAccountTypePostgresRepository.checkDuplicatePaymentAccountType',
		);
	}
}
