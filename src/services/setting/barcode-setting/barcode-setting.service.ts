import { db } from '@/integrations/drizzle/db';
import { t } from '@/integrations/translate';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo } from '@/repositories';
import { barcodeSettingSchema } from '@/schemas';
import {
	PBAC,
	SessionProtection,
	localeMiddleware,
} from '@/services/middlewares';
import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createBarcodeSetting = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('barcode-setting.add')])
	.validator(barcodeSettingSchema.CreateBarcodeSettingRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const isDuplicate =
				await postgresRepo.barcodeSetting.checkDuplicateBarcodeSetting(
					payload.name,
				);
			if (isDuplicate) {
				throw httpErrors.validationError({
					errors: [
						{ path: 'name', messages: [t.m_barcode_setting_already_exists()] },
					],
				});
			}

			let barcodeSettingId = 0;

			await db.transaction(async (tx) => {
				if (payload.isDefault) {
					await postgresRepo.barcodeSetting.unsetDefaultBarcodeSetting(tx);
				}

				barcodeSettingId = await postgresRepo.barcodeSetting.createBarcodeSetting(
					{
						...payload,
						createdBy: session.userId.toString(),
					},
					tx,
				);
			});

			const res: barcodeSettingSchema.CreateBarcodeSettingResponse = {
				barcodeSettingId,
			};

			return res;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getBarcodeSettingById = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('barcode-setting.view')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: barcodeSettingId } }) => {
		try {
			const barcodeSetting =
				await postgresRepo.barcodeSetting.getBarcodeSettingById(barcodeSettingId);
			if (!barcodeSetting) {
				throw httpErrors.notFound({ message: t.m_barcode_setting_not_found() });
			}

			return barcodeSetting as any;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getBarcodeSettingList = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, PBAC('barcode-setting.view')])
	.validator(barcodeSettingSchema.GetListBarcodeSettingRequest)
	.handler(async ({ data: payload }) => {
		try {
			const data =
				await postgresRepo.barcodeSetting.getBarcodeSettingList(payload);

			return data;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getBarcodeSettingOptions = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const barcodeSettingOptions =
				await postgresRepo.barcodeSetting.getBarcodeSettingOptions();

			return barcodeSettingOptions;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateBarcodeSetting = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('barcode-setting.edit')])
	.validator(barcodeSettingSchema.UpdateBarcodeSettingRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const barcodeSettingId = payload.id;

			const barcodeSetting =
				await postgresRepo.barcodeSetting.getBarcodeSettingById(barcodeSettingId);
			if (!barcodeSetting) {
				throw httpErrors.notFound({ message: t.m_barcode_setting_not_found() });
			}

			if (barcodeSetting.name !== payload.name) {
				const isDuplicate =
					await postgresRepo.barcodeSetting.checkDuplicateBarcodeSetting(
						payload.name,
					);
				if (isDuplicate) {
					throw httpErrors.validationError({
						errors: [
							{
								path: 'name',
								messages: [t.m_barcode_setting_already_exists()],
							},
						],
					});
				}
			}

			db.transaction(async (tx) => {
				if (payload.isDefault) {
					await postgresRepo.barcodeSetting.unsetDefaultBarcodeSetting(tx);
				}

				await postgresRepo.barcodeSetting.updateBarcodeSettingById(
					barcodeSettingId,
					{
						...payload,
						updatedBy: session.userId.toString(),
						updatedAt: new Date(),
					},
					tx,
				);
			});

			return;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const deleteBarcodeSetting = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('barcode-setting.delete')])
	.validator(z.object({ id: z.number() }))
	.handler(async ({ data: { id: barcodeSettingId } }) => {
		try {
			const barcodeSetting =
				await postgresRepo.barcodeSetting.getBarcodeSettingById(barcodeSettingId);
			if (!barcodeSetting) {
				throw httpErrors.notFound({ message: t.m_barcode_setting_not_found() });
			}

			db.transaction(async (tx) => {
				if (barcodeSetting.isDefault) {
					await postgresRepo.barcodeSetting.unsetDefaultBarcodeSetting(tx);
				}

				await postgresRepo.barcodeSetting.deleteBarcodeSettingById(
					barcodeSettingId,
					tx,
				);
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getDefaultBarcodeSetting = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const barcodeSetting =
				await postgresRepo.barcodeSetting.getDefaultBarcodeSetting();
			if (!barcodeSetting) {
				throw httpErrors.notFound({ message: t.m_barcode_setting_not_found() });
			}

			return barcodeSetting as any;
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
