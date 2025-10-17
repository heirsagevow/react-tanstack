import { type Executor, db } from '@/integrations/drizzle/db';
import { userBusinessLocations } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function bulkCreateUserBusinessLocations(
	data: any[],
	executor: Executor = db,
) {
	try {
		await executor.insert(userBusinessLocations).values(data);
	} catch (e) {
		throw wrapError(
			e,
			'userBusinessLocationPostgresRepository.bulkCreateUserBusinessLocations',
		);
	}
}

export async function bulkDeleteUserBusinessLocationsByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(userBusinessLocations)
			.where(eq(userBusinessLocations.userId, userId));
	} catch (e) {
		throw wrapError(
			e,
			'userBusinessLocationPostgresRepository.bulkDeleteUserBusinessLocationsByUserId',
		);
	}
}
