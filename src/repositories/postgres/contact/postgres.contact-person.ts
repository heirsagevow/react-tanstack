import { type Executor, db } from '@/integrations/drizzle/db';
import { contactPersons } from '@/integrations/drizzle/schemas/contact';
import { wrapError } from '@/lib/error';
import { eq, inArray } from 'drizzle-orm';

export async function createContactPersons(
	data: any[],
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(contactPersons)
			.values(data)
			.returning({ id: contactPersons.id });
		return result.map((r) => r.id);
	} catch (e) {
		throw wrapError(e, 'contactPersonPostgresRepository.createContactPersons');
	}
}

export async function getContactPersonsByContactId(
	contactId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(contactPersons)
			.where(eq(contactPersons.contactId, contactId));
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'contactPersonPostgresRepository.getContactPersonsByContactId',
		);
	}
}

export async function updateContactPersons(
	data: any[],
	executor: Executor = db,
) {
	try {
		for (const contactPerson of data) {
			const { id, ...updateData } = contactPerson;

			await executor
				.update(contactPersons)
				.set(updateData)
				.where(eq(contactPersons.id, id));
		}
	} catch (e) {
		throw wrapError(e, 'contactPersonPostgresRepository.updateContactPersons');
	}
}

export async function deleteContactPersonByIds(
	contactPersonIds: number[],
	executor: Executor = db,
) {
	try {
		await executor
			.delete(contactPersons)
			.where(inArray(contactPersons.id, contactPersonIds));
	} catch (e) {
		throw wrapError(
			e,
			'contactPersonPostgresRepository.deleteContactPersonByIds',
		);
	}
}

export async function deleteContactPersonByContactId(
	contactId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(contactPersons)
			.where(eq(contactPersons.contactId, contactId));
	} catch (e) {
		throw wrapError(
			e,
			'contactPersonPostgresRepository.deleteContactPersonByContactId',
		);
	}
}
