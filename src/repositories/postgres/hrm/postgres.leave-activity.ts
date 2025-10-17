import { type Executor, db } from '@/integrations/drizzle/db';
import { leaveActivities } from '@/integrations/drizzle/schemas/hrm';
import { users } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq, sql } from 'drizzle-orm';

export async function createLeaveActivity(
	leaveActivity: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(leaveActivities)
			.values(leaveActivity)
			.returning({ id: leaveActivities.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'leaveActivityPostgresRepository.createLeaveActivity');
	}
}

export async function getLeaveActivityList(
	leaveId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				id: leaveActivities.id,
				leaveId: leaveActivities.leaveId,
				action: leaveActivities.action,
				note: leaveActivities.note,
				userFirstName: users.firstName,
				userLastName: users.lastName,
				createdBy: leaveActivities.createdBy,
				createdAt: leaveActivities.createdAt,
			})
			.from(leaveActivities)
			.leftJoin(users, sql`${leaveActivities.createdBy} = ${users.id}::text`)
			.where(eq(leaveActivities.leaveId, leaveId));

		return result;
	} catch (e) {
		throw wrapError(e, 'leaveActivityPostgresRepository.getLeaveActivityList');
	}
}

export async function deleteLeaveActivityByLeaveId(
	leaveId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(leaveActivities)
			.where(eq(leaveActivities.leaveId, leaveId));
	} catch (e) {
		throw wrapError(
			e,
			'leaveActivityPostgresRepository.deleteLeaveActivityByLeaveId',
		);
	}
}
