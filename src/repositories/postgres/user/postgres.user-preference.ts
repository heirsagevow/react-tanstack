import { type Executor, db } from '@/integrations/drizzle/db';
import { userPreferences } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function createUserPreference(
	preference: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(userPreferences)
			.values(preference)
			.returning({ id: userPreferences.id });
		return result[0].id ?? null;
	} catch (error) {
		throw wrapError(
			error,
			'userPreferencePostgresRepository.createUserPreference',
		);
	}
}

export async function getUserPreferenceByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(userPreferences)
			.where(eq(userPreferences.userId, userId))
			.limit(1);
		return result[0] ?? null;
	} catch (error) {
		throw wrapError(
			error,
			'userPreferencePostgresRepository.getUserPreferenceByUserId',
		);
	}
}

export async function updateUserPreferenceByUserId(
	userId: number,
	preference: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(userPreferences)
			.set(preference)
			.where(eq(userPreferences.userId, userId));
	} catch (error) {
		throw wrapError(
			error,
			'userPreferencePostgresRepository.updateUserPreferenceByUserId',
		);
	}
}

export async function deleteUserPreferenceByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(userPreferences)
			.where(eq(userPreferences.userId, userId));
	} catch (error) {
		throw wrapError(
			error,
			'userPreferencePostgresRepository.deleteUserPreferenceByUserId',
		);
	}
}
