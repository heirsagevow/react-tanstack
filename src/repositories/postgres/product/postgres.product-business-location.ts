import { type Executor, db } from '@/integrations/drizzle/db';
import { productBusinessLocations } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';

export async function createProductBusinessLocations(
	data: any[],
	executor: Executor = db,
) {
	try {
		await executor.insert(productBusinessLocations).values(data);
	} catch (e) {
		throw wrapError(
			e,
			'productBusinessLocationPostgresRepository.createProductBusinessLocations',
		);
	}
}
