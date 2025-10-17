import { db } from '@/integrations/drizzle/db';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { businessLocationSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createBusinessLocation = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('business-location.add')])
	.validator(businessLocationSchema.CreateBusinessLocationRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.businessLocation.checkDuplicateBusinessLocationName(
					payload.basicInfo.name,
				);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'basicInfo.name',
							messages: ['Business location name is already exists'],
						},
					],
				});
			}

			const businessLocationId =
				await postgresRepo.businessLocation.createBusinessLocation({
					...payload.basicInfo,
					createdBy: session.userId.toString(),
				});

			const res: businessLocationSchema.CreateBusinessLocationResponse = {
				businessLocationId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getBusinessLocationById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('business-location.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: businessLocationId } }) => {
		try {
			const businessLocation =
				await postgresRepo.businessLocation.getBusinessLocationById(
					businessLocationId,
				);
			if (!businessLocation) {
				throw httpErrors.notFound({ message: 'Business location not found' });
			}

			return businessLocation;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getBusinessLocationList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('business-location.view')])
	.validator(businessLocationSchema.GetListBusinessLocationRequest)
	.handler(async ({ data: params }) => {
		try {
			const data =
				await postgresRepo.businessLocation.getBusinessLocationList(params);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getBusinessLocationOptions = createServerFn({
	method: 'GET',
})
	.middleware([localeMiddleware, SessionProtection])
	.validator(z.object({ userId: z.number().optional() }))
	.handler(async ({ data: { userId } }) => {
		try {
			let data: businessLocationSchema.BusinessLocationListItem[];

			if (!userId) {
				data = await postgresRepo.businessLocation.getBusinessLocationOptions();
			} else {
				const user = await postgresRepo.user.getUserById(userId);
				if (!user) {
					throw httpErrors.notFound({ message: 'User not found' });
				}

				data = user.isAllowAllBusinessLocations
					? await postgresRepo.businessLocation.getBusinessLocationOptions()
					: await postgresRepo.businessLocation.getBusinessLocationsByUserId(
							user.id,
						);
			}

			return data.map((businessLocation) => ({
				label: businessLocation.name,
				value: businessLocation.id,
			}));
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateBusinessLocation = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('business-location.edit')])
	.validator(businessLocationSchema.UpdateBusinessLocationRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const businessLocation =
				await postgresRepo.businessLocation.getBusinessLocationById(
					payload.basicInfo.id,
				);
			if (!businessLocation) {
				throw httpErrors.notFound({ message: 'Business location not found' });
			}

			if (businessLocation.name !== payload.basicInfo.name) {
				const isDuplicate =
					await postgresRepo.businessLocation.checkDuplicateBusinessLocationName(
						payload.basicInfo.name,
					);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'basicInfo.name',
								messages: ['Business location name is already exists'],
							},
						],
					});
				}
			}

			await postgresRepo.businessLocation.updateBusinessLocationById(
				payload.basicInfo.id,
				{
					...payload.basicInfo,
					updatedBy: session.userId.toString(),
					updatedAt: new Date(),
				},
			);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteBusinessLocationById = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('business-location.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: businessLocationId } }) => {
		try {
			const businessLocation =
				await postgresRepo.businessLocation.getBusinessLocationById(
					businessLocationId,
				);
			if (!businessLocation) {
				throw httpErrors.notFound({ message: 'Business location not found' });
			}

			await db.transaction(async (tx) => {
				await postgresRepo.businessLocation.deleteBusinessLocationById(
					businessLocationId,
					tx,
				);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
