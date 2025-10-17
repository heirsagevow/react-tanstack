import { type Executor, db } from '@/integrations/drizzle/db';
import { contacts } from '@/integrations/drizzle/schemas/contact';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createContact(contact: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(contacts)
			.values(contact)
			.returning({ id: contacts.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'contactPostgresRepository.createContact');
	}
}

export async function getContactById(
	contactId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(contacts)
			.where(eq(contacts.id, contactId))
			.limit(1);
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'contactPostgresRepository.getContactById');
	}
}

export async function getContactList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset =
			pageInfo.pageSize > 0 ? (pageInfo.page - 1) * pageInfo.pageSize : 0;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(contacts.id)];
				case 'name':
					return [sortDirection(contacts.name)];
				case 'category':
					return [sortDirection(contacts.category)];
				case 'codeName':
					return [sortDirection(contacts.codeName)];
				case 'isActive':
					return [sortDirection(contacts.isActive)];
				default:
					return [sortDirection(contacts.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(contacts.isActive, pageInfo.isActive));
		}

		if (pageInfo.relation) {
			baseWhere.push(eq(contacts.relation, pageInfo.relation));
		}

		if (pageInfo.category) {
			baseWhere.push(eq(contacts.category, pageInfo.category));
		}

		if (pageInfo.search) {
			const searchTerm = `%${pageInfo.search}%`;
			baseWhere.push(
				or(ilike(contacts.name, searchTerm), ilike(contacts.codeName, searchTerm)),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(contacts)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: contacts.id,
				relation: contacts.relation,
				category: contacts.category,
				name: contacts.name,
				codeName: contacts.codeName,
				isActive: contacts.isActive,
			})
			.from(contacts)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			contacts: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'contactPostgresRepository.getContactList');
	}
}

export async function updateContactById(
	contactId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor.update(contacts).set(data).where(eq(contacts.id, contactId));
	} catch (e) {
		throw wrapError(e, 'contactPostgresRepository.updateContactById');
	}
}

export async function deleteContactById(
	contactId: number,
	executor: Executor = db,
) {
	try {
		await executor.delete(contacts).where(eq(contacts.id, contactId));
	} catch (e) {
		throw wrapError(e, 'contactPostgresRepository.deleteContactById');
	}
}

export async function bulkCreateContacts(data: any[], executor: Executor = db) {
	try {
		const result = await executor
			.insert(contacts)
			.values(data)
			.returning({ id: contacts.id });
		return result.map((r) => r.id);
	} catch (e) {
		throw wrapError(e, 'contactPostgresRepository.bulkCreateContacts');
	}
}

export async function checkDuplicateContact(
	name: string,
	relation: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ name: contacts.name })
			.from(contacts)
			.where(and(eq(contacts.name, name), eq(contacts.relation, relation)));
		return result.map((r) => r.name);
	} catch (e) {
		throw wrapError(e, 'contactPostgresRepository.checkDuplicateContact');
	}
}
