import { type Executor, db } from '@/integrations/drizzle/db';
import { productTypeVariables } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';

export async function createProductTypeVariables(
	productTypeVariable: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productTypeVariables)
			.values(productTypeVariable)
			.returning({ id: productTypeVariables.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'productTypeVariablePostgresRepository.createProductTypeVariable',
		);
	}
}
