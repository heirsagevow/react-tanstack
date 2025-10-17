import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { paymentAccountSchema } from '@/schemas';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { PBAC, localeMiddleware } from '../middlewares';

export const createPaymentAccount = createServerFn({
	method: 'POST',
})
	.middleware([localeMiddleware, PBAC('payment-account.add')])
	.validator(paymentAccountSchema.CreatePaymentAccountRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.paymentAccount.checkDuplicatePaymentAccount(
					payload.name,
				);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: [t.m_payment_account_already_exists()],
						},
					],
				});
			}

			const paymentAccountId =
				await postgresRepo.paymentAccount.createPaymentAccount({
					...payload,
					createdBy: session.userId.toString(),
				});

			const res: paymentAccountSchema.CreatePaymentAccountResponse = {
				paymentAccountId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPaymentAccountById = createServerFn({
	method: 'GET',
})
	.middleware([localeMiddleware, PBAC('payment-account.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: paymentAccountId } }) => {
		try {
			const paymentAccount =
				await postgresRepo.paymentAccount.getPaymentAccountById(paymentAccountId);
			if (!paymentAccount) {
				throw httpErrors.notFound({
					message: t.m_payment_account_not_found(),
				});
			}

			return paymentAccount;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPaymentAccountList = createServerFn({
	method: 'GET',
})
	.middleware([localeMiddleware, PBAC('payment-account.view')])
	.validator(paymentAccountSchema.GetListPaymentAccountRequest)
	.handler(async ({ data: payload }) => {
		try {
			const data =
				await postgresRepo.paymentAccount.getPaymentAccountList(payload);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPaymentAccountOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('payment-account.view')])
	.handler(async () => {
		try {
			const paymentAccountOptions =
				await postgresRepo.paymentAccount.getPaymentAccountOptions();

			return paymentAccountOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updatePaymentAccount = createServerFn({
	method: 'POST',
})
	.middleware([localeMiddleware, PBAC('payment-account.edit')])
	.validator(paymentAccountSchema.UpdatePaymentAccountRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const paymentAccountId = payload.id;

			const paymentAccount =
				await postgresRepo.paymentAccount.getPaymentAccountById(paymentAccountId);
			if (!paymentAccount) {
				throw httpErrors.notFound({
					message: t.m_payment_account_not_found(),
				});
			}

			if (payload.name !== paymentAccount.name) {
				const isDuplicate =
					await postgresRepo.paymentAccount.checkDuplicatePaymentAccount(
						payload.name,
					);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_payment_account_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.paymentAccount.updatePaymentAccount(paymentAccountId, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deletePaymentAccountById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('payment-account.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: paymentAccountId } }) => {
		try {
			const paymentAccount =
				await postgresRepo.paymentAccount.getPaymentAccountById(paymentAccountId);
			if (!paymentAccount) {
				throw httpErrors.notFound({
					message: t.m_payment_account_not_found(),
				});
			}

			await postgresRepo.paymentAccount.deletePaymentAccountById(paymentAccountId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
