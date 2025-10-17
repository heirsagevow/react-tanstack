import { type Executor, db } from '@/integrations/drizzle/db';
import { userHrms } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function createUserHrm(userHrm: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(userHrms)
			.values(userHrm)
			.returning({ id: userHrms.id });
		return result[0].id ?? null;
	} catch (error) {
		throw wrapError(error, 'userHrmPostgresRepository.createUserHrm');
	}
}

export async function getUserHrmByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(userHrms)
			.where(eq(userHrms.userId, userId))
			.limit(1);
		return result[0] ?? null;
	} catch (error) {
		throw wrapError(error, 'userHrmPostgresRepository.getUserHrmByUserId');
	}
}

export async function updateUserHrmByUserId(
	userId: number,
	userHrm: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(userHrms)
			.set(userHrm)
			.where(eq(userHrms.userId, userId));
	} catch (error) {
		throw wrapError(error, 'userHrmPostgresRepository.updateUserHrmByUserId');
	}
}

export async function deleteUserHrmByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(userHrms).where(eq(userHrms.userId, userId));
	} catch (error) {
		throw wrapError(error, 'userHrmPostgresRepository.deleteUserHrmByUserId');
	}
}
