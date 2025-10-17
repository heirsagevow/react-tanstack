import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { paymentAccountTypeSchema } from '@/schemas';
import { PBAC, localeMiddleware } from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createPaymentAccountType = createServerFn({
	method: 'POST',
})
	.middleware([localeMiddleware, PBAC('payment-account-type.add')])
	.validator(paymentAccountTypeSchema.CreatePaymentAccountTypeRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.paymentAccountType.checkDuplicatePaymentAccountType(
					payload.name,
					payload.parentAccountTypeId,
				);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: [t.m_payment_account_type_already_exists()],
						},
					],
				});
			}

			if (payload.parentAccountTypeId) {
				const parent =
					await postgresRepo.paymentAccountType.getPaymentAccountTypeById(
						payload.parentAccountTypeId,
					);
				if (!parent) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'parentAccountTypeId',
								messages: [t.m_payment_account_type_parent_not_found()],
							},
						],
					});
				}
			}

			const paymentAccountTypeId =
				await postgresRepo.paymentAccountType.createPaymentAccountType({
					...payload,
					createdBy: session.userId.toString(),
				});

			const res: paymentAccountTypeSchema.CreatePaymentAccountTypeResponse = {
				paymentAccountTypeId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPaymentAccountTypeById = createServerFn({
	method: 'GET',
})
	.middleware([localeMiddleware, PBAC('payment-account-type.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: paymentAccountTypeId } }) => {
		try {
			const paymentAccountType =
				await postgresRepo.paymentAccountType.getPaymentAccountTypeById(
					paymentAccountTypeId,
				);
			if (!paymentAccountType) {
				throw httpErrors.notFound({
					message: t.m_payment_account_type_not_found(),
				});
			}

			return paymentAccountType;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPaymentAccountTypeList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('payment-account-type.view')])
	.validator(paymentAccountTypeSchema.GetListPaymentAccountTypeRequest)
	.handler(async ({ data: params }) => {
		try {
			const data =
				await postgresRepo.paymentAccountType.getPaymentAccountTypeList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPaymentAccountTypeOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('payment-account-type.view')])
	.handler(async () => {
		try {
			const paymentAccountTypeOptions =
				await postgresRepo.paymentAccountType.getPaymentAccountTypeOptions();

			return paymentAccountTypeOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updatePaymentAccountType = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('payment-account-type.edit')])
	.validator(paymentAccountTypeSchema.UpdatePaymentAccountTypeRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const paymentAccountTypeId = payload.id;

			const paymentAccountType =
				await postgresRepo.paymentAccountType.getPaymentAccountTypeById(
					paymentAccountTypeId,
				);
			if (!paymentAccountType) {
				throw httpErrors.notFound({
					message: t.m_payment_account_type_not_found(),
				});
			}

			if (payload.parentAccountTypeId) {
				const parent =
					await postgresRepo.paymentAccountType.getPaymentAccountTypeById(
						payload.parentAccountTypeId,
					);
				if (!parent) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'parentAccountTypeId',
								messages: [t.m_payment_account_type_parent_not_found()],
							},
						],
					});
				}
			}

			if (
				paymentAccountType.name !== payload.name ||
				paymentAccountType.parentAccountTypeId !== payload.parentAccountTypeId
			) {
				const isDuplicate =
					await postgresRepo.paymentAccountType.checkDuplicatePaymentAccountType(
						payload.name,
						payload.parentAccountTypeId,
					);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_payment_account_type_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.paymentAccountType.updatePaymentAccountType(
				paymentAccountTypeId,
				{
					...payload,
					updatedBy: session.userId.toString(),
					updatedAt: new Date(),
				},
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deletePaymentAccountTypeById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('payment-account-type.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: paymentAccountTypeId } }) => {
		try {
			const paymentAccountType =
				await postgresRepo.paymentAccountType.getPaymentAccountTypeById(
					paymentAccountTypeId,
				);
			if (!paymentAccountType) {
				throw httpErrors.notFound({
					message: t.m_payment_account_type_not_found(),
				});
			}

			await postgresRepo.paymentAccountType.deletePaymentAccountTypeById(
				paymentAccountTypeId,
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
