import { type Executor, db } from '@/integrations/drizzle/db';
import { productSellingPrices, products, sellingPriceGroups } from '@/integrations/drizzle/schemas/product';
import { wrapError } from '@/lib/error';
import { eq } from 'drizzle-orm';

export async function createProductSellingPrice(
	productSellingPrice: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(productSellingPrices)
			.values(productSellingPrice)
			.returning({ id: productSellingPrices.id });

		return result[0];
	} catch (e) {
		throw wrapError(e, 'productSellingPricePostgresRepository.createProductSellingPrice');
	}
}

export async function getProductSellingPriceById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(productSellingPrices)
			.where(eq(productSellingPrices.id, id));

		return result[0];
	} catch (e) {
		throw wrapError(e, 'productSellingPricePostgresRepository.getProductSellingPriceById');
	}
}

export async function getProductSellingPriceList(
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				id: productSellingPrices.id,
				productId: productSellingPrices.productId,
				productSku: products.sku,
				productName: products.name,
				sellingPriceGroupId: productSellingPrices.sellingPriceGroupId,
				sellingPriceGroupName: sellingPriceGroups.name,
				price: productSellingPrices.price,
				createdBy: productSellingPrices.createdBy,
				createdAt: productSellingPrices.createdAt,
				updatedBy: productSellingPrices.updatedBy,
				updatedAt: productSellingPrices.updatedAt,
			})
			.from(productSellingPrices)
			.leftJoin(products, eq(productSellingPrices.productId, products.id))
			.leftJoin(sellingPriceGroups, eq(productSellingPrices.sellingPriceGroupId, sellingPriceGroups.id));

		return {
			productSellingPrices: result,
		};
	} catch (e) {
		throw wrapError(e, 'productSellingPricePostgresRepository.getProductSellingPriceList');
	}
}

export async function getProductSellingPriceByProductId(
	productId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({
				id: productSellingPrices.id,
				productId: productSellingPrices.productId,
				productSku: products.sku,
				productName: products.name,
				sellingPriceGroupId: productSellingPrices.sellingPriceGroupId,
				sellingPriceGroupName: sellingPriceGroups.name,
				price: productSellingPrices.price,
			})
			.from(productSellingPrices)
			.leftJoin(products, eq(productSellingPrices.productId, products.id))
			.leftJoin(sellingPriceGroups, eq(productSellingPrices.sellingPriceGroupId, sellingPriceGroups.id))
			.where(eq(productSellingPrices.productId, productId));

		return result;
	} catch (e) {
		throw wrapError(e, 'productSellingPricePostgresRepository.getProductSellingPriceByProductId');
	}
}

export async function updateProductSellingPriceById(
	productSellingPriceId: number,
	productSellingPrice: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(productSellingPrices)
			.set(productSellingPrice)
			.where(eq(productSellingPrices.id, productSellingPriceId));
	} catch (e) {
		throw wrapError(e, 'productSellingPricePostgresRepository.updateProductSellingPriceById');
	}
}

export async function deleteProductSellingPriceById(
	productSellingPriceId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(productSellingPrices)
			.where(eq(productSellingPrices.id, productSellingPriceId));
	} catch (e) {
		throw wrapError(e, 'productSellingPricePostgresRepository.deleteProductSellingPriceById');
	}
} 