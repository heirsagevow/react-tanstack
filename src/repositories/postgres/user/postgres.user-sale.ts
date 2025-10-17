import { type Executor, db } from '@/integrations/drizzle/db';
import { userSales } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function createUserSale(userSale: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(userSales)
			.values(userSale)
			.returning({ id: userSales.id });
		return result[0].id ?? null;
	} catch (error) {
		throw wrapError(error, 'userSalePostgresRepository.createUserSale');
	}
}

export async function getUserSaleByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(userSales)
			.where(eq(userSales.userId, userId))
			.limit(1);
		return result[0] ?? null;
	} catch (error) {
		throw wrapError(error, 'userSalePostgresRepository.getUserSaleByUserId');
	}
}

export async function updateUserSaleByUserId(
	userId: number,
	userSale: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(userSales)
			.set(userSale)
			.where(eq(userSales.userId, userId));
	} catch (error) {
		throw wrapError(error, 'userSalePostgresRepository.updateUserSaleByUserId');
	}
}

export async function deleteUserSaleByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(userSales).where(eq(userSales.userId, userId));
	} catch (error) {
		throw wrapError(error, 'userSalePostgresRepository.deleteUserSaleByUserId');
	}
}
