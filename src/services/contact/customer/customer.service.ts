import { db } from '@/integrations/drizzle/db';
import type { contactPersons } from '@/integrations/drizzle/schemas/contact';
import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { contactSchema } from '@/schemas';
import { PBAC, localeMiddleware } from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createCustomer = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('customer.add')])
	.validator(contactSchema.CreateContactRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate = await postgresRepo.contact.checkDuplicateContact(
				payload.basicInfo.name,
				'customer',
			);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'basicInfo.name',
							messages: [t.m_customer_already_exists()],
						},
					],
				});
			}

			let contactId = 0;
			await db.transaction(async (tx) => {
				contactId = await postgresRepo.contact.createContact(
					{
						...payload.basicInfo,
						relation: 'customer',
						createdBy: session.userId.toString(),
					},
					tx,
				);

				if (payload.contactPersons.length > 0) {
					await postgresRepo.contactPerson.createContactPersons(
						payload.contactPersons.map((contact) => {
							return {
								contactId,
								...contact,
								createdBy: session.userId.toString(),
							};
						}),
						tx,
					);
				}
			});

			const res: contactSchema.CreateContactResponse = {
				contactId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getCustomerById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('customer.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: contactId } }) => {
		try {
			const contact = await postgresRepo.contact.getContactById(contactId);
			if (!contact) {
				throw httpErrors.notFound({ message: t.m_customer_not_found() });
			}

			const contactPersons =
				await postgresRepo.contactPerson.getContactPersonsByContactId(contactId);

			const contactDetail: contactSchema.ContactDetail = {
				basicInfo: contact,
				contactPersons: contactPersons,
			};

			return contactDetail;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getCustomerList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('customer.view')])
	.validator(contactSchema.GetListContactRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.contact.getContactList({
				...params,
				relation: 'customer',
			});

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateCustomer = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('customer.edit')])
	.validator(contactSchema.UpdateContactRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const contactId = payload.basicInfo.id;

			const contact = await postgresRepo.contact.getContactById(contactId);
			if (!contact) {
				throw httpErrors.notFound({ message: t.m_customer_not_found() });
			}

			if (contact.name !== payload.basicInfo.name) {
				const isDuplicate = await postgresRepo.contact.checkDuplicateContact(
					payload.basicInfo.name,
					'customer',
				);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'basicInfo.name',
								messages: [t.m_customer_already_exists()],
							},
						],
					});
				}
			}

			const existingContactPersons =
				await postgresRepo.contactPerson.getContactPersonsByContactId(contactId);

			const contactPersonsToCreate: (typeof contactPersons.$inferInsert)[] = [];
			const contactPersonsToUpdate: (typeof contactPersons.$inferInsert)[] = [];
			const contactPersonIdsToDelete: number[] = [];

			// Process contact persons
			for (const contactPerson of payload.contactPersons) {
				if (contactPerson.id === 0) {
					contactPersonsToCreate.push({
						contactId,
						prefix: contactPerson.prefix,
						name: contactPerson.name,
						email: contactPerson.email,
						phoneNumber: contactPerson.phoneNumber ?? '',
						department: contactPerson.department,
						designation: contactPerson.designation,
						salesCommissionPercentage: contactPerson.salesCommissionPercentage,
						createdBy: session.userId.toString(),
					});
				} else {
					const existingContactPerson = existingContactPersons.find(
						(ecp) => ecp.id === contactPerson.id,
					);
					if (existingContactPerson) {
						contactPersonsToUpdate.push({
							...contactPerson,
							contactId,
							updatedBy: session.userId.toString(),
							updatedAt: new Date(),
							phoneNumber: contactPerson.phoneNumber ?? '',
						});
					}
				}
			}

			// Find contact persons to delete
			for (const existingContactPerson of existingContactPersons) {
				const shouldKeep = payload.contactPersons.some(
					(cp) => cp.id === existingContactPerson.id,
				);
				if (!shouldKeep) {
					contactPersonIdsToDelete.push(existingContactPerson.id);
				}
			}

			await db.transaction(async (tx) => {
				await postgresRepo.contact.updateContactById(
					contactId,
					{
						...payload.basicInfo,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				if (contactPersonsToCreate.length > 0) {
					await postgresRepo.contactPerson.createContactPersons(
						contactPersonsToCreate,
						tx,
					);
				}

				if (contactPersonsToUpdate.length > 0) {
					await postgresRepo.contactPerson.updateContactPersons(
						contactPersonsToUpdate,
						tx,
					);
				}

				if (contactPersonIdsToDelete.length > 0) {
					await postgresRepo.contactPerson.deleteContactPersonByIds(
						contactPersonIdsToDelete,
						tx,
					);
				}
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteCustomerById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('customer.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: contactId } }) => {
		try {
			const contact = await postgresRepo.contact.getContactById(contactId);
			if (!contact) {
				throw httpErrors.notFound({ message: t.m_customer_not_found() });
			}

			await db.transaction(async (tx) => {
				await postgresRepo.contactPerson.deleteContactPersonByContactId(
					contactId,
					tx,
				);
				await postgresRepo.contact.deleteContactById(contactId, tx);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
