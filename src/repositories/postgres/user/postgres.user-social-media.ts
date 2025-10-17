import { type Executor, db } from '@/integrations/drizzle/db';
import { userSocialMedias } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function bulkCreateUserSocialMedias(
	data: any[],
	executor: Executor = db,
) {
	try {
		await executor.insert(userSocialMedias).values(data);
	} catch (e) {
		throw wrapError(
			e,
			'userSocialMediaPostgresRepository.bulkCreateUserSocialMedias',
		);
	}
}

export async function getUserSocialMediasByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(userSocialMedias)
			.where(eq(userSocialMedias.userId, userId));
		return result ?? [];
	} catch (e) {
		throw wrapError(
			e,
			'userSocialMediaPostgresRepository.getUserSocialMediaByUserId',
		);
	}
}

export async function bulkDeleteUserSocialMediasByUserId(
	userId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(userSocialMedias)
			.where(eq(userSocialMedias.userId, userId));
	} catch (e) {
		throw wrapError(
			e,
			'userSocialMediaPostgresRepository.bulkDeleteUserSocialMediasByUserId',
		);
	}
}
