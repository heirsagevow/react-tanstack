import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { designationSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createDesignation = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('designation.add')])
	.validator(designationSchema.CreateDesignationRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.designation.checkDuplicateDesignationName(payload.name);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: [t.m_designation_already_exists()],
						},
					],
				});
			}

			const designationId = await postgresRepo.designation.createDesignation({
				...payload,
				createdBy: session.userId.toString(),
			});

			const res: designationSchema.CreateDesignationResponse = {
				designationId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getDesignationById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('designation.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: designationId } }) => {
		try {
			const designation =
				await postgresRepo.designation.getDesignationById(designationId);
			if (!designation) {
				throw httpErrors.notFound({ message: t.m_designation_not_found() });
			}

			return designation;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getDesignationList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('designation.view')])
	.validator(designationSchema.GetListDesignationRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.designation.getDesignationList(params);
			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getDesignationOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.designation.getDesignationOptions();
			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateDesignation = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('designation.edit')])
	.validator(designationSchema.UpdateDesignationRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const designationId = payload.id;

			const designation =
				await postgresRepo.designation.getDesignationById(designationId);
			if (!designation) {
				throw httpErrors.notFound({ message: t.m_designation_not_found() });
			}

			if (designation.name !== payload.name) {
				const isDuplicate =
					await postgresRepo.designation.checkDuplicateDesignationName(payload.name);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_designation_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.designation.updateDesignationById(designationId, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteDesignation = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('designation.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: designationId } }) => {
		try {
			const designation =
				await postgresRepo.designation.getDesignationById(designationId);
			if (!designation) {
				throw httpErrors.notFound({ message: t.m_designation_not_found() });
			}

			await postgresRepo.designation.deleteDesignationById(designationId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
