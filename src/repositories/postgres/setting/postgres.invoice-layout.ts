import { type Executor, db } from '@/integrations/drizzle/db';
import { invoiceLayouts } from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createInvoiceLayout(
	invoiceLayout: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(invoiceLayouts)
			.values(invoiceLayout)
			.returning({ id: invoiceLayouts.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'invoiceLayoutPostgresRepository.createInvoiceLayout');
	}
}

export async function getInvoiceLayoutById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(invoiceLayouts)
			.where(eq(invoiceLayouts.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'invoiceLayoutPostgresRepository.getInvoiceLayoutById');
	}
}

export async function getInvoiceLayoutList(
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
					return [sortDirection(invoiceLayouts.id)];
				case 'name':
					return [sortDirection(invoiceLayouts.name)];
				case 'isDefault':
					return [sortDirection(invoiceLayouts.isDefault)];
				default:
					return [sortDirection(invoiceLayouts.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(or(ilike(invoiceLayouts.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(invoiceLayouts)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: invoiceLayouts.id,
				name: invoiceLayouts.name,
				isDefault: invoiceLayouts.isDefault,
			})
			.from(invoiceLayouts)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			invoiceLayouts: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'invoiceLayoutPostgresRepository.getInvoiceLayoutList');
	}
}

export async function getInvoiceLayoutOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: invoiceLayouts.name,
				value: invoiceLayouts.id,
			})
			.from(invoiceLayouts);
		return result;
	} catch (e) {
		throw wrapError(e, 'invoiceLayoutPostgresRepository.getInvoiceLayoutOptions');
	}
}

export async function updateInvoiceLayoutById(
	invoiceLayoutId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(invoiceLayouts)
			.set(data)
			.where(eq(invoiceLayouts.id, invoiceLayoutId));
	} catch (e) {
		throw wrapError(e, 'invoiceLayoutPostgresRepository.updateInvoiceLayoutById');
	}
}

export async function deleteInvoiceLayoutById(
	invoiceLayoutId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(invoiceLayouts)
			.where(eq(invoiceLayouts.id, invoiceLayoutId));
	} catch (e) {
		throw wrapError(e, 'invoiceLayoutPostgresRepository.deleteInvoiceLayoutById');
	}
}

export async function checkDuplicateInvoiceLayout(name: string) {
	try {
		const result = await db
			.select()
			.from(invoiceLayouts)
			.where(eq(invoiceLayouts.name, name));
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'invoiceLayoutPostgresRepository.checkDuplicateInvoiceLayout',
		);
	}
}

export async function unsetDefaultInvoiceLayout(executor: Executor = db) {
	try {
		await executor
			.update(invoiceLayouts)
			.set({ isDefault: false })
			.where(eq(invoiceLayouts.isDefault, true));
	} catch (e) {
		throw wrapError(
			e,
			'invoiceLayoutPostgresRepository.unsetDefaultInvoiceLayout',
		);
	}
}

export async function getDefaultInvoiceLayout(executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(invoiceLayouts)
			.where(eq(invoiceLayouts.isDefault, true));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'invoiceLayoutPostgresRepository.getDefaultInvoiceLayout');
	}
}
