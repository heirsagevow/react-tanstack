import { type Executor, db } from '@/integrations/drizzle/db';
import { taxRates } from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, inArray, or } from 'drizzle-orm';

export async function createTaxRate(taxRate: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(taxRates)
			.values(taxRate)
			.returning({ id: taxRates.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'taxRatePostgresRepository.createTaxRate');
	}
}

export async function getTaxRateById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(taxRates)
			.where(eq(taxRates.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'taxRatePostgresRepository.getTaxRateById');
	}
}

export async function getTaxRateList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(taxRates.id)];
				case 'name':
					return [sortDirection(taxRates.name)];
				case 'rate':
					return [sortDirection(taxRates.rate)];
				case 'forTaxGroupOnly':
					return [sortDirection(taxRates.forTaxGroupOnly)];
				default:
					return [sortDirection(taxRates.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(or(ilike(taxRates.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(taxRates)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: taxRates.id,
				name: taxRates.name,
				rate: taxRates.rate,
				forTaxGroupOnly: taxRates.forTaxGroupOnly,
			})
			.from(taxRates)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			taxRates: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'taxRatePostgresRepository.getTaxRateList');
	}
}

export async function getTaxRateOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(taxRates)
			.orderBy(asc(taxRates.name));

		return result;
	} catch (e) {
		throw wrapError(e, 'taxRatePostgresRepository.getTaxRateOptions');
	}
}

export async function updateTaxRate(
	taxRateId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor.update(taxRates).set(data).where(eq(taxRates.id, taxRateId));
	} catch (e) {
		throw wrapError(e, 'taxRatePostgresRepository.updateTaxRate');
	}
}

export async function deleteTaxRate(
	taxRateId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(taxRates).where(eq(taxRates.id, taxRateId));
	} catch (e) {
		throw wrapError(e, 'taxRatePostgresRepository.deleteTaxRate');
	}
}

export async function checkDuplicateTaxRate(
	name: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(taxRates)
			.where(eq(taxRates.name, name));
		return result.length > 0;
	} catch (e) {
		throw wrapError(e, 'taxRatePostgresRepository.checkDuplicateTaxRate');
	}
}

export const getTaxRatesByMultipleIds = async (
	ids: number[],
	executor: Executor = db,
) => {
	try {
		const result = await executor
			.select()
			.from(taxRates)
			.where(inArray(taxRates.id, ids));
		return result;
	} catch (e) {
		throw wrapError(e, 'taxRatePostgresRepository.getTaxRatesByMultipleIds');
	}
};
