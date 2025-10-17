import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { printerSettingSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createPrinterSetting = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('printer-setting.add')])
	.validator(printerSettingSchema.CreatePrinterSettingRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.printerSetting.checkDuplicatePrinterSetting(
					payload.name,
				);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{ path: 'name', messages: [t.m_printer_setting_already_exists()] },
					],
				});
			}

			const printerSettingId =
				await postgresRepo.printerSetting.createPrinterSetting({
					...payload,
					createdBy: session.userId.toString(),
				});

			const res: printerSettingSchema.CreatePrinterSettingResponse = {
				printerSettingId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPrinterSettingById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('printer-setting.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: printerSettingId } }) => {
		try {
			const printerSetting =
				await postgresRepo.printerSetting.getPrinterSettingById(printerSettingId);
			if (!printerSetting) {
				throw httpErrors.notFound({ message: t.m_printer_setting_not_found() });
			}

			return printerSetting as any;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPrinterSettingList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('printer-setting.view')])
	.validator(printerSettingSchema.GetListPrinterSettingRequest)
	.handler(async ({ data: payload }) => {
		try {
			const data =
				await postgresRepo.printerSetting.getPrinterSettingList(payload);

			return data as any;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPrinterSettingOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const printerSettingOptions =
				await postgresRepo.printerSetting.getPrinterSettingOptions();

			return printerSettingOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updatePrinterSetting = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('printer-setting.edit')])
	.validator(printerSettingSchema.UpdatePrinterSettingRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const printerSettingId = payload.id;

			const printerSetting =
				await postgresRepo.printerSetting.getPrinterSettingById(printerSettingId);
			if (!printerSetting) {
				throw httpErrors.notFound({ message: t.m_printer_setting_not_found() });
			}

			if (printerSetting.name !== payload.name) {
				const isDuplicate =
					await postgresRepo.printerSetting.checkDuplicatePrinterSetting(
						payload.name,
					);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_printer_setting_already_exists()],
							},
						],
					});
				}
			}

			await postgresRepo.printerSetting.updatePrinterSettingById(
				printerSettingId,
				{
					...payload,
					updatedBy: session.userId.toString(),
					updatedAt: new Date(),
				},
			);

			return;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deletePrinterSetting = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('printer-setting.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: printerSettingId } }) => {
		try {
			const printerSetting =
				await postgresRepo.printerSetting.getPrinterSettingById(printerSettingId);
			if (!printerSetting) {
				throw httpErrors.notFound({ message: t.m_printer_setting_not_found() });
			}

			await postgresRepo.printerSetting.deletePrinterSettingById(printerSettingId);
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
