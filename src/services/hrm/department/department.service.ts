import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { departmentSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createDepartment = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('department.add')])
	.validator(departmentSchema.CreateDepartmentRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.department.checkDuplicateDepartmentName(payload.name);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{
							path: 'name',
							messages: [t.m_department_already_exists()],
						},
					],
				});
			}

			const departmentId = await postgresRepo.department.createDepartment({
				...payload,
				createdBy: session.userId.toString(),
			});

			const res: departmentSchema.CreateDepartmentResponse = {
				departmentId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getDepartmentById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('department.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: departmentId } }) => {
		try {
			const department =
				await postgresRepo.department.getDepartmentById(departmentId);
			if (!department) {
				throw httpErrors.notFound({ message: t.m_department_not_found() });
			}

			return department;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getDepartmentList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('department.view')])
	.validator(departmentSchema.GetListDepartmentRequest)
	.handler(async ({ data: params }) => {
		try {
			const data = await postgresRepo.department.getDepartmentList(params);
			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getDepartmentOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.department.getDepartmentOptions();
			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateDepartment = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('department.edit')])
	.validator(departmentSchema.UpdateDepartmentRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const departmentId = payload.id;

			const department =
				await postgresRepo.department.getDepartmentById(departmentId);
			if (!department) {
				throw httpErrors.notFound({ message: t.m_department_not_found() });
			}

			if (department.name !== payload.name) {
				const isDuplicate =
					await postgresRepo.department.checkDuplicateDepartmentName(payload.name);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_department_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.department.updateDepartmentById(departmentId, {
				...payload,
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteDepartment = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('department.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: departmentId } }) => {
		try {
			const department =
				await postgresRepo.department.getDepartmentById(departmentId);
			if (!department) {
				throw httpErrors.notFound({ message: t.m_department_not_found() });
			}

			await postgresRepo.department.deleteDepartmentById(departmentId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
