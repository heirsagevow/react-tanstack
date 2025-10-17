import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { salesCommissionAgentSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createSalesCommissionAgent = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('sales-commission-agent.add')])
	.validator(salesCommissionAgentSchema.CreateSalesCommissionAgentRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const salesCommissionAgentId =
				await postgresRepo.salesCommissionAgent.createSalesCommissionAgent({
					...payload,
					createdBy: session.userId.toString(),
				});

			const res: { salesCommissionAgentId: number } = {
				salesCommissionAgentId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getSalesCommissionAgentById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('sales-commission-agent.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: salesCommissionAgentId } }) => {
		try {
			const salesCommissionAgent =
				await postgresRepo.salesCommissionAgent.getSalesCommissionAgentById(
					salesCommissionAgentId,
				);
			if (!salesCommissionAgent) {
				throw httpErrors.notFound({
					message: t.m_sales_commission_agent_not_found(),
				});
			}

			return salesCommissionAgent;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getSalesCommissionAgentList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('sales-commission-agent.view')])
	.validator(salesCommissionAgentSchema.GetListSalesCommissionAgentRequest)
	.handler(async ({ data: params }) => {
		try {
			const data =
				await postgresRepo.salesCommissionAgent.getSalesCommissionAgentList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getSalesCommissionAgentOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const salesCommissionAgentOptions =
				await postgresRepo.salesCommissionAgent.getSalesCommissionAgentOptions();

			const formattedSalesCommissionAgentOptions = salesCommissionAgentOptions.map(
				(agent) => {
					const displayName = agent.lastName
						? `${agent.firstName} ${agent.lastName}`
						: agent.firstName;

					return {
						label: displayName,
						value: agent.id.toString(),
					};
				},
			);

			return formattedSalesCommissionAgentOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateSalesCommissionAgent = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('sales-commission-agent.edit')])
	.validator(salesCommissionAgentSchema.UpdateSalesCommissionAgentRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const salesCommissionAgent =
				await postgresRepo.salesCommissionAgent.getSalesCommissionAgentById(
					payload.id,
				);
			if (!salesCommissionAgent) {
				throw httpErrors.notFound({
					message: t.m_sales_commission_agent_not_found(),
				});
			}

			await postgresRepo.salesCommissionAgent.updateSalesCommissionAgentById(
				payload.id,
				{
					prefix: payload.prefix,
					firstName: payload.firstName,
					lastName: payload.lastName,
					email: payload.email,
					phoneNumber: payload.phoneNumber,
					address: payload.address,
					salesCommissionPercentage: payload.salesCommissionPercentage,
					updatedBy: session.userId.toString(),
					updatedAt: new Date(),
				},
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteSalesCommissionAgentById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('sales-commission-agent.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: salesCommissionAgentId } }) => {
		try {
			const salesCommissionAgent =
				await postgresRepo.salesCommissionAgent.getSalesCommissionAgentById(
					salesCommissionAgentId,
				);
			if (!salesCommissionAgent) {
				throw httpErrors.notFound({
					message: t.m_sales_commission_agent_not_found(),
				});
			}

			await postgresRepo.salesCommissionAgent.deleteSalesCommissionAgentById(
				salesCommissionAgentId,
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
