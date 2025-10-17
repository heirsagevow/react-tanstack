import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { typeOfServiceSchema } from '@/schemas';
import { PBAC, localeMiddleware } from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createTypeOfService = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('type-of-service.add')])
	.validator(typeOfServiceSchema.CreateTypeOfServiceRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.typeOfService.checkDuplicateTypeOfService(payload.name);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{ path: 'name', messages: [t.m_type_of_service_already_exists()] },
					],
				});
			}

			const typeOfServiceId = await postgresRepo.typeOfService.createTypeOfService(
				{
					...payload,
					createdBy: session.userId.toString(),
				},
			);

			const res: typeOfServiceSchema.CreateTypeOfServiceResponse = {
				typeOfServiceId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTypeOfServiceById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('type-of-service.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: typeOfServiceId } }) => {
		try {
			const typeOfService =
				await postgresRepo.typeOfService.getTypeOfServiceById(typeOfServiceId);
			if (!typeOfService) {
				throw httpErrors.notFound({
					message: t.m_type_of_service_not_found(),
				});
			}

			return typeOfService;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTypeOfServiceList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('type-of-service.view')])
	.validator(typeOfServiceSchema.GetListTypeOfServiceRequest)
	.handler(async ({ data: payload }) => {
		try {
			const typeOfServices =
				await postgresRepo.typeOfService.getTypeOfServiceList(payload);

			return typeOfServices;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTypeOfServiceOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('type-of-service.view')])
	.handler(async () => {
		try {
			const typeOfServiceOptions =
				await postgresRepo.typeOfService.getTypeOfServiceOptions();

			return typeOfServiceOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateTypeOfService = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('type-of-service.edit')])
	.validator(typeOfServiceSchema.UpdateTypeOfServiceRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const typeOfService = await postgresRepo.typeOfService.getTypeOfServiceById(
				payload.id,
			);
			if (!typeOfService) {
				throw httpErrors.notFound({
					message: t.m_type_of_service_not_found(),
				});
			}

			if (payload.name !== typeOfService.name) {
				const isDuplicate =
					await postgresRepo.typeOfService.checkDuplicateTypeOfService(payload.name);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{ path: 'name', messages: [t.m_type_of_service_already_exists()] },
						],
					});
				}
			}

			await postgresRepo.typeOfService.updateTypeOfService(payload.id, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteTypeOfService = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('type-of-service.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: typeOfServiceId } }) => {
		try {
			const typeOfService =
				await postgresRepo.typeOfService.getTypeOfServiceById(typeOfServiceId);
			if (!typeOfService) {
				throw httpErrors.notFound({
					message: t.m_type_of_service_not_found(),
				});
			}

			await postgresRepo.typeOfService.deleteTypeOfService(typeOfServiceId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
