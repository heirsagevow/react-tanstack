import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { holidaySchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createHoliday = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('holiday.add')])
	.validator(holidaySchema.CreateHolidayRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate = await postgresRepo.holiday.checkDuplicateHolidayName(
				payload.name,
			);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: ['Holiday name is already exists'],
						},
					],
				});
			}

			const holidayId = await postgresRepo.holiday.createHoliday({
				...payload,
				createdBy: session.userId.toString(),
			});

			const res: holidaySchema.CreateHolidayResponse = {
				holidayId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getHolidayById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('holiday.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: holidayId } }) => {
		try {
			const holiday = await postgresRepo.holiday.getHolidayById(holidayId);
			if (!holiday) {
				throw httpErrors.notFound({ message: 'Holiday not found' });
			}

			return holiday;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getHolidayList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('holiday.view')])
	.validator(holidaySchema.GetListHolidayRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.holiday.getHolidayList(params);
			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getHolidayOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.holiday.getHolidayOptions();
			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateHoliday = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('holiday.edit')])
	.validator(holidaySchema.UpdateHolidayRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const holidayId = payload.id;

			const holiday = await postgresRepo.holiday.getHolidayById(holidayId);
			if (!holiday) {
				throw httpErrors.notFound({ message: 'Holiday not found' });
			}

			if (holiday.name !== payload.name) {
				const isDuplicate = await postgresRepo.holiday.checkDuplicateHolidayName(
					payload.name,
				);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: ['Holiday name is already exists'],
							},
						],
					});
				}
			}

			await postgresRepo.holiday.updateHolidayById(holidayId, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteHoliday = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('holiday.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: holidayId } }) => {
		try {
			const holiday = await postgresRepo.holiday.getHolidayById(holidayId);
			if (!holiday) {
				throw httpErrors.notFound({ message: 'Holiday not found' });
			}

			await postgresRepo.holiday.deleteHolidayById(holidayId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
