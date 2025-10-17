import { type Executor, db } from '@/integrations/drizzle/db';
import { leaveUsers } from '@/integrations/drizzle/schemas/hrm';
import { users } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function createLeaveUsers(data: any[], executor: Executor = db) {
	try {
		await executor.insert(leaveUsers).values(data);
	} catch (e) {
		throw wrapError(e, 'leaveUserPostgresRepository.createLeaveUsers');
	}
}

export async function getListLeaveUserByLeaveId(
	leaveId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				id: leaveUsers.id,
				leaveId: leaveUsers.leaveId,
				userId: leaveUsers.userId,
				userFirstName: users.firstName,
				userLastName: users.lastName,
				createdBy: leaveUsers.createdBy,
				createdAt: leaveUsers.createdAt,
			})
			.from(leaveUsers)
			.leftJoin(users, eq(leaveUsers.userId, users.id))
			.where(eq(leaveUsers.leaveId, leaveId));

		return result;
	} catch (e) {
		throw wrapError(e, 'leaveUserPostgresRepository.getListLeaveUserByLeaveId');
	}
}

export async function deleteLeaveUsersByLeaveId(
	leaveId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(leaveUsers).where(eq(leaveUsers.leaveId, leaveId));
	} catch (e) {
		throw wrapError(e, 'leaveUserPostgresRepository.deleteLeaveUsersByLeaveId');
	}
}
