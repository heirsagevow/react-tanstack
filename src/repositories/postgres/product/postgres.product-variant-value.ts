import { type Executor, db } from '@/integrations/drizzle/db';
import { productVariantValues } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { eq, inArray } from 'drizzle-orm';

export async function createProductVariantValues(
	values: any[],
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productVariantValues)
			.values(values)
			.returning({ id: productVariantValues.id });
		return result.map((r) => r.id);
	} catch (e) {
		throw wrapError(
			e,
			'productVariantValuePostgresRepository.bulkCreateProductVariantValues',
		);
	}
}

export async function updateProductVariantValues(
	values: { id: number; data: any }[],
	executor: Executor = db,
) {
	try {
		for (const { id, data } of values) {
			await executor
				.update(productVariantValues)
				.set(data)
				.where(eq(productVariantValues.id, id));
		}
	} catch (e) {
		throw wrapError(
			e,
			'productVariantValuePostgresRepository.bulkUpdateProductVariantValues',
		);
	}
}

export async function deleteProductVariantValues(
	ids: number[],
	executor: Executor = db,
) {
	try {
		await executor
			.delete(productVariantValues)
			.where(inArray(productVariantValues.id, ids));
	} catch (e) {
		throw wrapError(
			e,
			'productVariantValuePostgresRepository.bulkDeleteProductVariantValues',
		);
	}
}

export async function getProductVariantValuesByVariantId(
	productVariantId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(productVariantValues)
			.where(eq(productVariantValues.productVariantId, productVariantId));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'productVariantValuePostgresRepository.getProductVariantValuesByVariantId',
		);
	}
}
