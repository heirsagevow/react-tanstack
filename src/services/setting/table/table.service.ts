import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { tableSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createTable = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('table.add')])
	.validator(tableSchema.CreateTableRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate = await postgresRepo.table.checkDuplicateTable(
				payload.name,
				payload.businessLocationId,
			);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [{ path: 'name', messages: [t.m_table_already_exists()] }],
				});
			}

			const id = await postgresRepo.table.createTable({
				...payload,
				createdBy: session.userId.toString(),
			});

			const res: tableSchema.CreateTableResponse = {
				tableId: id,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTableById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('table.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id } }) => {
		try {
			const table = await postgresRepo.table.getTableById(id);
			if (!table) {
				throw httpErrors.notFound({ message: t.m_table_not_found() });
			}

			return table;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTableList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('table.view')])
	.validator(tableSchema.GetListTableRequest)
	.handler(async ({ data: payload }) => {
		try {
			const data = await postgresRepo.table.getTableList(payload);
			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTableOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.validator(z.object({ businessLocationId: z.number().optional() }))
	.handler(async ({ data: { businessLocationId } }) => {
		try {
			const tableOptions =
				await postgresRepo.table.getTableOptions(businessLocationId);

			return tableOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateTable = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('table.edit')])
	.validator(tableSchema.UpdateTableRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const id = payload.id;

			const table = await postgresRepo.table.getTableById(id);
			if (!table) {
				throw httpErrors.notFound({ message: t.m_table_not_found() });
			}

			if (
				table.name !== payload.name ||
				table.businessLocationId !== payload.businessLocationId
			) {
				const isDuplicate = await postgresRepo.table.checkDuplicateTable(
					payload.name,
					payload.businessLocationId,
				);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_table_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.table.updateTableById(id, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});

			return;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteTable = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('table.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id } }) => {
		try {
			const table = await postgresRepo.table.getTableById(id);
			if (!table) {
				throw httpErrors.notFound({ message: t.m_table_not_found() });
			}

			await postgresRepo.table.deleteTableById(id);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
