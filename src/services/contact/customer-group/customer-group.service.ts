import { db } from '@/integrations/drizzle/db';
import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { customerGroupSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createCustomerGroup = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('customer-group.add')])
	.validator(customerGroupSchema.CreateCustomerGroupRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			let customerGroupId = 0;
			await db.transaction(async (tx) => {
				customerGroupId = await postgresRepo.customerGroup.createCustomerGroup(
					{ ...payload, createdBy: session.userId.toString() },
					tx,
				);
			});
			const res: customerGroupSchema.CreateCustomerGroupResponse = {
				customerGroupId,
			};
			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getCustomerGroupById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('customer-group.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: customerGroupId } }) => {
		try {
			const customerGroup =
				await postgresRepo.customerGroup.getCustomerGroupById(customerGroupId);
			if (!customerGroup) {
				throw httpErrors.notFound({ message: t.m_customer_group_not_found() });
			}
			return customerGroup;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getCustomerGroupList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('customer-group.view')])
	.validator(customerGroupSchema.GetListCustomerGroupRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.customerGroup.getCustomerGroupList(params);
			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateCustomerGroup = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('customer-group.edit')])
	.validator(customerGroupSchema.UpdateCustomerGroupRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const customerGroupId = payload.id;
			const customerGroup =
				await postgresRepo.customerGroup.getCustomerGroupById(customerGroupId);
			if (!customerGroup) {
				throw httpErrors.notFound({ message: t.m_customer_group_not_found() });
			}

			await postgresRepo.customerGroup.updateCustomerGroupById(customerGroupId, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteCustomerGroupById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('customer-group.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: customerGroupId } }) => {
		try {
			const customerGroup =
				await postgresRepo.customerGroup.getCustomerGroupById(customerGroupId);
			if (!customerGroup) {
				throw httpErrors.notFound({ message: t.m_customer_group_not_found() });
			}
			await postgresRepo.customerGroup.deleteCustomerGroupById(customerGroupId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getCustomerGroupOptions = createServerFn({ method: 'GET' })
	.middleware([SessionProtection])
	.handler(async () => {
		try {
			const customerGroupOptions =
				await postgresRepo.customerGroup.getCustomerGroupOptions();

			return customerGroupOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
