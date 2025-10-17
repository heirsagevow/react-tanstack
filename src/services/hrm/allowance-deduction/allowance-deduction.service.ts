import { db } from '@/integrations/drizzle/db';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { allowanceDeductionSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { format } from 'date-fns';
import { z } from 'zod';

export const createAllowanceDeduction = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('allowance-deduction.add')])
	.validator(allowanceDeductionSchema.CreateAllowanceDeductionRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.allowanceDeduction.checkDuplicateAllowanceDeductionDescription(
					payload.description,
				);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'description',
							messages: [
								'Allowance/Deduction description already exists for this user',
							],
						},
					],
				});
			}

			const applicableDate = payload.applicableDate
				? format(payload.applicableDate, 'dd-MM-yyyy')
				: null;

			let allowanceDeductionId = 0;

			await db.transaction(async (tx) => {
				allowanceDeductionId =
					await postgresRepo.allowanceDeduction.createAllowanceDeduction({
						...payload,
						applicableDate,
						createdBy: session.userId.toString(),
					});

				await postgresRepo.allowanceDeductionUser.createAllowanceDeductionUsers(
					payload.userIds.map((userId) => ({
						allowanceDeductionId,
						userId,
						createdBy: session.userId.toString(),
					})),
					tx,
				);
			});

			const res: allowanceDeductionSchema.CreateAllowanceDeductionResponse = {
				allowanceDeductionId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getAllowanceDeductionById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('allowance-deduction.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: allowanceDeductionId } }) => {
		try {
			const allowanceDeduction =
				await postgresRepo.allowanceDeduction.getAllowanceDeductionById(
					allowanceDeductionId,
				);
			if (!allowanceDeduction) {
				throw httpErrors.notFound({ message: 'Allowance/Deduction not found' });
			}

			const allowanceDeductionUsers =
				await postgresRepo.allowanceDeductionUser.getListAllowanceDeductionUserByAllowanceDeductionId(
					allowanceDeductionId,
				);

			const res: allowanceDeductionSchema.AllowanceDeductionDetail = {
				basicInfo: allowanceDeduction,
				users: allowanceDeductionUsers,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getAllowanceDeductionList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('allowance-deduction.view')])
	.validator(allowanceDeductionSchema.GetListAllowanceDeductionRequest)
	.handler(async ({ data: params }) => {
		try {
			const data =
				await postgresRepo.allowanceDeduction.getAllowanceDeductionList(params);

			const allowanceDeductions = await Promise.all(
				data.allowanceDeductions.map(async (allowanceDeduction) => {
					const allowanceDeductionUsers =
						await postgresRepo.allowanceDeductionUser.getListAllowanceDeductionUserByAllowanceDeductionId(
							allowanceDeduction.id,
						);

					return {
						...allowanceDeduction,
						users: allowanceDeductionUsers,
					};
				}),
			);

			return {
				...data,
				allowanceDeductions,
			};
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getAllowanceDeductionOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const allowanceDeductions =
				await postgresRepo.allowanceDeduction.getAllowanceDeductionList({
					page: 1,
					pageSize: 1000,
					sortBy: 'id',
					sortDirection: 'asc',
				});

			const formattedOptions = allowanceDeductions.allowanceDeductions.map(
				(item) => ({
					label: item.description,
					value: item.id,
				}),
			);

			return formattedOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateAllowanceDeduction = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('allowance-deduction.edit')])
	.validator(allowanceDeductionSchema.UpdateAllowanceDeductionRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const allowanceDeductionId = payload.id;

			const allowanceDeduction =
				await postgresRepo.allowanceDeduction.getAllowanceDeductionById(
					allowanceDeductionId,
				);
			if (!allowanceDeduction) {
				throw httpErrors.notFound({ message: 'Allowance/Deduction not found' });
			}

			if (allowanceDeduction.description !== payload.description) {
				const isDuplicate =
					await postgresRepo.allowanceDeduction.checkDuplicateAllowanceDeductionDescription(
						payload.description,
					);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'description',
								messages: [
									'Allowance/Deduction description already exists for this user',
								],
							},
						],
					});
				}
			}

			const applicableDate = payload.applicableDate
				? format(payload.applicableDate, 'dd-MM-yyyy')
				: null;

			await db.transaction(async (tx) => {
				await postgresRepo.allowanceDeduction.updateAllowanceDeductionById(
					allowanceDeductionId,
					{
						...payload,
						applicableDate,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				await postgresRepo.allowanceDeductionUser.deleteAllowanceDeductionUsersByAllowanceDeductionId(
					payload.id,
					tx,
				);

				await postgresRepo.allowanceDeductionUser.createAllowanceDeductionUsers(
					payload.userIds.map((userId) => ({
						allowanceDeductionId,
						userId,
						createdBy: session.userId.toString(),
					})),
					tx,
				);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteAllowanceDeduction = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('allowance-deduction.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: allowanceDeductionId } }) => {
		try {
			const allowanceDeduction =
				await postgresRepo.allowanceDeduction.getAllowanceDeductionById(
					allowanceDeductionId,
				);
			if (!allowanceDeduction) {
				throw httpErrors.notFound({ message: 'Allowance/Deduction not found' });
			}

			await db.transaction(async (tx) => {
				await postgresRepo.allowanceDeductionUser.deleteAllowanceDeductionUsersByAllowanceDeductionId(
					allowanceDeductionId,
					tx,
				);

				await postgresRepo.allowanceDeduction.deleteAllowanceDeductionById(
					allowanceDeductionId,
					tx,
				);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
