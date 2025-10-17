import { type Executor, db } from '@/integrations/drizzle/db';
import { settings } from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function getSettingByGroup(
	group: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(settings)
			.where(eq(settings.group, group))
			.limit(1);
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'settingPostgresRepository.getSettingByGroup');
	}
}

export async function updateSettingByGroup(data: any, executor: Executor = db) {
	try {
		await executor
			.update(settings)
			.set(data)
			.where(eq(settings.group, data.group));
	} catch (e) {
		throw wrapError(e, 'settingPostgresRepository.updateSetting');
	}
}
