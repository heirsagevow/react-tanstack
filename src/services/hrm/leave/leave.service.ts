import { db } from '@/integrations/drizzle/db';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { leaveSchema } from '@/schemas';
import { PBAC, localeMiddleware } from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

const prefixKey = 'leave-reference-number-prefix';

export const createLeave = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('leave.add')])
	.validator(leaveSchema.CreateLeaveRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const prefix = (await postgresRepo.general.getGeneralByKey(prefixKey)) ?? '';

			const yearNow = new Date().getFullYear();
			let leaveId = 0;

			await db.transaction(async (tx) => {
				const lastLeave = await postgresRepo.leave.getLastLeaveReferenceNumber(tx);

				const lastNumber = lastLeave ? Number.parseInt(lastLeave.split('/')[1]) : 0;
				const newNumber = lastNumber + 1;
				const formattedNumber = String(newNumber).padStart(4, '0');
				const referenceNumber = `${prefix}${yearNow}/${formattedNumber}`;

				leaveId = await postgresRepo.leave.createLeave(
					{
						...payload,
						createdBy: session.userId.toString(),
						referenceNumber,
					},
					tx,
				);

				if (payload.userIds.length > 0) {
					await postgresRepo.leaveUser.createLeaveUsers(
						payload.userIds.map((userId) => ({
							leaveId,
							userId,
							createdBy: session.userId.toString(),
						})),
						tx,
					);
				}

				await postgresRepo.leaveActivity.createLeaveActivity({
					leaveId,
					action: 'create',
					createdBy: session.userId.toString(),
				});
			});

			const res: leaveSchema.CreateLeaveResponse = {
				leaveId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getLeaveById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('leave.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: leaveId } }) => {
		try {
			const leave = await postgresRepo.leave.getLeaveById(leaveId);
			if (!leave) {
				throw httpErrors.notFound({ message: 'Leave not found' });
			}

			const leaveUsers =
				await postgresRepo.leaveUser.getListLeaveUserByLeaveId(leaveId);

			const leaveActivities =
				await postgresRepo.leaveActivity.getLeaveActivityList(leaveId);

			const res: leaveSchema.LeaveDetail = {
				basicInfo: leave,
				users: leaveUsers,
				activities: leaveActivities,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getLeaveList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('leave.view')])
	.validator(leaveSchema.GetListLeaveRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.leave.getLeaveList(params);

			const leaves = await Promise.all(
				data.leaves.map(async (leave) => {
					const leaveUsers = await postgresRepo.leaveUser.getListLeaveUserByLeaveId(
						leave.id,
					);

					return {
						...leave,
						users: leaveUsers,
					};
				}),
			);

			return {
				...data,
				leaves,
			};
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateLeaveStatus = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('leave.edit')])
	.validator(leaveSchema.UpdateLeaveStatusRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const leave = await postgresRepo.leave.getLeaveById(payload.id);
			if (!leave) {
				throw httpErrors.notFound({ message: 'Leave not found' });
			}
			await db.transaction(async (tx) => {
				await postgresRepo.leave.updateLeave(
					{
						...leave,
						status: payload.status,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);

				await postgresRepo.leaveActivity.createLeaveActivity(
					{
						leaveId: payload.id,
						action: 'update-status',
						note: payload.note,
						createdBy: session.userId.toString(),
					},
					tx,
				);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteLeaveById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('leave.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: leaveId } }) => {
		try {
			const leave = await postgresRepo.leave.getLeaveById(leaveId);
			if (!leave) {
				throw httpErrors.notFound({ message: 'Leave not found' });
			}

			await db.transaction(async (tx) => {
				await postgresRepo.leaveActivity.deleteLeaveActivityByLeaveId(leaveId, tx);
				await postgresRepo.leaveUser.deleteLeaveUsersByLeaveId(leaveId, tx);
				await postgresRepo.leave.deleteLeaveById(leaveId, tx);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
