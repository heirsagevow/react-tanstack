import { type Executor, db } from '@/integrations/drizzle/db';
import { allowanceDeductionUsers } from '@/integrations/drizzle/schemas/hrm';
import { users } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function createAllowanceDeductionUsers(
	data: any[],
	executor: Executor = db,
) {
	try {
		await executor.insert(allowanceDeductionUsers).values(data);
	} catch (e) {
		throw wrapError(
			e,
			'allowanceDeductionUserPostgresRepository.createAllowanceDeductionUsers',
		);
	}
}

export async function getListAllowanceDeductionUserByAllowanceDeductionId(
	allowanceDeductionId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				id: allowanceDeductionUsers.id,
				allowanceDeductionId: allowanceDeductionUsers.allowanceDeductionId,
				userId: allowanceDeductionUsers.userId,
				userFirstName: users.firstName,
				userLastName: users.lastName,
				createdBy: allowanceDeductionUsers.createdBy,
				createdAt: allowanceDeductionUsers.createdAt,
			})
			.from(allowanceDeductionUsers)
			.leftJoin(users, eq(allowanceDeductionUsers.userId, users.id))
			.where(
				eq(allowanceDeductionUsers.allowanceDeductionId, allowanceDeductionId),
			);

		return result;
	} catch (e) {
		throw wrapError(
			e,
			'allowanceDeductionUserPostgresRepository.getListAllowanceDeductionUserByAllowanceDeductionId',
		);
	}
}

export async function deleteAllowanceDeductionUsersByAllowanceDeductionId(
	allowanceDeductionId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(allowanceDeductionUsers)
			.where(
				eq(allowanceDeductionUsers.allowanceDeductionId, allowanceDeductionId),
			);
	} catch (e) {
		throw wrapError(
			e,
			'allowanceDeductionUserPostgresRepository.deleteAllowanceDeductionUsersByAllowanceDeductionId',
		);
	}
}
