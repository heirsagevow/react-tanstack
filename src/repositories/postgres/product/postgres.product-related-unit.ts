import { type Executor, db } from '@/integrations/drizzle/db';
import { productRelatedUnits } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';

export async function createProductRelatedUnits(
	relatedUnits: any[],
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productRelatedUnits)
			.values(relatedUnits)
			.returning({ id: productRelatedUnits.id });
		return result.map((r) => r.id);
	} catch (e) {
		throw wrapError(
			e,
			'productRelatedUnitPostgresRepository.createProductRelatedUnits',
		);
	}
}
