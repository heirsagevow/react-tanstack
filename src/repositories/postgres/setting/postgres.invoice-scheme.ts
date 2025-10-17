import { type Executor, db } from '@/integrations/drizzle/db';
import { invoiceSchemes } from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createInvoiceScheme(
	invoiceScheme: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(invoiceSchemes)
			.values(invoiceScheme)
			.returning({ id: invoiceSchemes.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'invoiceSchemePostgresRepository.createInvoiceScheme');
	}
}

export async function getInvoiceSchemeById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(invoiceSchemes)
			.where(eq(invoiceSchemes.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'invoiceSchemePostgresRepository.getInvoiceSchemeById');
	}
}

export async function getInvoiceSchemeList(
	pageInfo: any,
	executor: Executor = db,
) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(invoiceSchemes.id)];
				case 'name':
					return [sortDirection(invoiceSchemes.name)];
				case 'prefix':
					return [sortDirection(invoiceSchemes.prefix)];
				case 'startFrom':
					return [sortDirection(invoiceSchemes.startFrom)];
				case 'numberOfDigits':
					return [sortDirection(invoiceSchemes.numberOfDigits)];
				case 'isDefault':
					return [sortDirection(invoiceSchemes.isDefault)];
				default:
					return [sortDirection(invoiceSchemes.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(or(ilike(invoiceSchemes.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(invoiceSchemes)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: invoiceSchemes.id,
				name: invoiceSchemes.name,
				prefix: invoiceSchemes.prefix,
				startFrom: invoiceSchemes.startFrom,
				numberOfDigits: invoiceSchemes.numberOfDigits,
				isDefault: invoiceSchemes.isDefault,
			})
			.from(invoiceSchemes)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			invoiceSchemes: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'invoiceSchemePostgresRepository.getInvoiceSchemeList');
	}
}

export async function getInvoiceSchemeOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: invoiceSchemes.name,
				value: invoiceSchemes.id,
			})
			.from(invoiceSchemes);
		return result;
	} catch (e) {
		throw wrapError(e, 'invoiceSchemePostgresRepository.getInvoiceSchemeOptions');
	}
}

export async function updateInvoiceSchemeById(
	invoiceSchemeId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(invoiceSchemes)
			.set(data)
			.where(eq(invoiceSchemes.id, invoiceSchemeId));
	} catch (e) {
		throw wrapError(e, 'invoiceSchemePostgresRepository.updateInvoiceSchemeById');
	}
}

export async function deleteInvoiceSchemeById(
	invoiceSchemeId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(invoiceSchemes)
			.where(eq(invoiceSchemes.id, invoiceSchemeId));
	} catch (e) {
		throw wrapError(e, 'invoiceSchemePostgresRepository.deleteInvoiceSchemeById');
	}
}

export async function checkDuplicateInvoiceScheme(
	name: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(invoiceSchemes)
			.where(eq(invoiceSchemes.name, name));
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'invoiceSchemePostgresRepository.checkDuplicateInvoiceScheme',
		);
	}
}

export async function unsetDefaultInvoiceScheme(executor: Executor = db) {
	try {
		await executor
			.update(invoiceSchemes)
			.set({ isDefault: false })
			.where(eq(invoiceSchemes.isDefault, true));
	} catch (e) {
		throw wrapError(
			e,
			'invoiceSchemePostgresRepository.unsetDefaultInvoiceScheme',
		);
	}
}

export async function getDefaultInvoiceScheme(executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(invoiceSchemes)
			.where(eq(invoiceSchemes.isDefault, true));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'invoiceSchemePostgresRepository.getDefaultInvoiceScheme');
	}
}
