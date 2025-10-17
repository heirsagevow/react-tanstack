import { type Executor, db } from '@/integrations/drizzle/db';
import { productTypeCombos } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';

export async function createProductTypeCombos(
	data: any,
	executor: Executor = db,
) {
	try {
		await executor.insert(productTypeCombos).values(data);
	} catch (e) {
		throw wrapError(
			e,
			'productTypeComboPostgresRepository.createProductTypeCombos',
		);
	}
}
