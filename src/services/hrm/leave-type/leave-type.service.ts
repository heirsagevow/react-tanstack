import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { leaveTypeSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createLeaveType = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('leave-type.add')])
	.validator(leaveTypeSchema.CreateLeaveTypeRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate = await postgresRepo.leaveType.checkDuplicateLeaveTypeName(
				payload.name,
			);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: ['Leave type name is already exists'],
						},
					],
				});
			}

			const leaveTypeId = await postgresRepo.leaveType.createLeaveType({
				...payload,
				createdBy: session.userId.toString(),
			});

			const res: leaveTypeSchema.CreateLeaveTypeResponse = {
				leaveTypeId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getLeaveTypeById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('leave-type.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: leaveTypeId } }) => {
		try {
			const leaveType = await postgresRepo.leaveType.getLeaveTypeById(leaveTypeId);
			if (!leaveType) {
				throw httpErrors.notFound({ message: 'Leave type not found' });
			}

			return leaveType;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getLeaveTypeList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('leave-type.view')])
	.validator(leaveTypeSchema.GetListLeaveTypeRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.leaveType.getLeaveTypeList(params);
			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getLeaveTypeOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const leaveTypeOptions = await postgresRepo.leaveType.getLeaveTypeOptions();

			const formattedLeaveTypeOptions = leaveTypeOptions.map((leaveType) => ({
				label: leaveType.name,
				value: leaveType.id,
			}));

			return formattedLeaveTypeOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateLeaveType = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('leave-type.edit')])
	.validator(leaveTypeSchema.UpdateLeaveTypeRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const leaveTypeId = payload.id;

			const leaveType = await postgresRepo.leaveType.getLeaveTypeById(leaveTypeId);
			if (!leaveType) {
				throw httpErrors.notFound({ message: 'Leave type not found' });
			}

			if (leaveType.name !== payload.name) {
				const isDuplicate =
					await postgresRepo.leaveType.checkDuplicateLeaveTypeName(payload.name);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: ['Leave type name is already exists'],
							},
						],
					});
				}
			}

			await postgresRepo.leaveType.updateLeaveType(leaveTypeId, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteLeaveTypeById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('leave-type.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: leaveTypeId } }) => {
		try {
			const leaveType = await postgresRepo.leaveType.getLeaveTypeById(leaveTypeId);
			if (!leaveType) {
				throw httpErrors.notFound({ message: 'Leave type not found' });
			}

			await postgresRepo.leaveType.deleteLeaveTypeById(leaveTypeId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
