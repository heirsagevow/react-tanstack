import { type Executor, db } from '@/integrations/drizzle/db';
import { productTypeVariableValues } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';

export async function createProductTypeVariableValues(
	data: any[],
	executor: Executor = db,
) {
	try {
		await executor.insert(productTypeVariableValues).values(data);
	} catch (e) {
		throw wrapError(
			e,
			'productTypeVariableValuePostgresRepository.createProductTypeVariableValues',
		);
	}
}
