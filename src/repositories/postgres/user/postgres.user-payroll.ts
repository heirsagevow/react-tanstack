import { type Executor, db } from '@/integrations/drizzle/db';
import { userPayrolls } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function createUserPayroll(
	userPayroll: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(userPayrolls)
			.values(userPayroll)
			.returning({ id: userPayrolls.id });
		return result[0].id ?? null;
	} catch (error) {
		throw wrapError(error, 'userPayrollPostgresRepository.createUserPayroll');
	}
}

export async function getUserPayrollByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(userPayrolls)
			.where(eq(userPayrolls.userId, userId))
			.limit(1);
		return result[0] ?? null;
	} catch (error) {
		throw wrapError(
			error,
			'userPayrollPostgresRepository.getUserPayrollByUserId',
		);
	}
}

export async function updateUserPayrollByUserId(
	userId: number,
	userPayroll: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(userPayrolls)
			.set(userPayroll)
			.where(eq(userPayrolls.userId, userId));
	} catch (error) {
		throw wrapError(
			error,
			'userPayrollPostgresRepository.updateUserPayrollByUserId',
		);
	}
}

export async function deleteUserPayrollByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(userPayrolls).where(eq(userPayrolls.userId, userId));
	} catch (error) {
		throw wrapError(
			error,
			'userPayrollPostgresRepository.deleteUserPayrollByUserId',
		);
	}
}
