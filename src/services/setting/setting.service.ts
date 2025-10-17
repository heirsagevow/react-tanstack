import { t } from '@/integrations/translate';
import { encrypt } from '@/lib/crypto';
import { formDataToObject } from '@/lib/form-data';
import * as httpErrors from '@/lib/http-error';
import { postgresRepo, s3Repo } from '@/repositories';
import { settingSchema } from '@/schemas';
import { createServerFn } from '@tanstack/react-start';
import { PBAC, SessionProtection, localeMiddleware } from '../middlewares';

export const getBusinessSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('business');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_business_setting_not_found() });
			}

			if (data.settings.businessLogoUrl) {
				data.settings.businessLogoUrl = await s3Repo.businessLogo.getUrl(
					data.settings.businessLogoUrl as string,
				);
			}

			return settingSchema.BusinessSetting.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateBusinessSettings = createServerFn({
	method: 'POST',
})
	.middleware([localeMiddleware, PBAC('business-setting.edit')])
	.validator((data: FormData) => {
		return formDataToObject(data, settingSchema.UpdateBusinessSettingRequest);
	})
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const businessSettings =
				await postgresRepo.setting.getSettingByGroup('business');
			if (!businessSettings) {
				throw httpErrors.notFound({ message: t.m_business_setting_not_found() });
			}

			const logoUrl = payload.businessLogo
				? await s3Repo.businessLogo.uploadFile(payload.businessLogo)
				: null;

			await postgresRepo.setting.updateSettingByGroup({
				group: 'business',
				settings: {
					...businessSettings.settings,
					businessLogoUrl: logoUrl,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getTaxSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('tax');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_tax_setting_not_found() });
			}

			return settingSchema.TaxSetting.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateTaxSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('tax-setting.edit')])
	.validator(settingSchema.UpdateTaxSettingRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const taxSettings = await postgresRepo.setting.getSettingByGroup('tax');
			if (!taxSettings) {
				throw httpErrors.notFound({ message: t.m_tax_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'tax',
				settings: {
					...taxSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getProductSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('product');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_product_setting_not_found() });
			}

			return settingSchema.ProductSetting.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateProductSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('product-setting.edit')])
	.validator(settingSchema.UpdateProductSettingRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const productSettings =
				await postgresRepo.setting.getSettingByGroup('product');
			if (!productSettings) {
				throw httpErrors.notFound({ message: t.m_product_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'product',
				settings: {
					...productSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getContactSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('contact');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_contact_setting_not_found() });
			}

			return settingSchema.ContactSetting.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateContactSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('contact-setting.edit')])
	.validator(settingSchema.UpdateContactSettingRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const contactSettings =
				await postgresRepo.setting.getSettingByGroup('contact');
			if (!contactSettings) {
				throw httpErrors.notFound({ message: t.m_contact_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'contact',
				settings: {
					...contactSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getSaleSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('sale');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_sale_setting_not_found() });
			}

			return settingSchema.SaleSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateSaleSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('sale-setting.edit')])
	.validator(settingSchema.UpdateSaleSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const saleSettings = await postgresRepo.setting.getSettingByGroup('sale');
			if (!saleSettings) {
				throw httpErrors.notFound({ message: t.m_sale_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'sale',
				settings: {
					...saleSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPosSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('pos');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_pos_setting_not_found() });
			}

			return settingSchema.PosSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updatePosSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('pos-setting.edit')])
	.validator(settingSchema.UpdatePosSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const posSettings = await postgresRepo.setting.getSettingByGroup('pos');
			if (!posSettings) {
				throw httpErrors.notFound({ message: t.m_pos_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'pos',
				settings: {
					...posSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPurchaseSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('purchase');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_purchase_setting_not_found() });
			}

			return settingSchema.PurchaseSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updatePurchaseSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('purchase-setting.edit')])
	.validator(settingSchema.UpdatePurchaseSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const purchaseSettings =
				await postgresRepo.setting.getSettingByGroup('purchase');
			if (!purchaseSettings) {
				throw httpErrors.notFound({ message: t.m_purchase_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'purchase',
				settings: {
					...purchaseSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getDashboardSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('dashboard');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_dashboard_setting_not_found() });
			}

			return settingSchema.DashboardSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateDashboardSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('dashboard-setting.edit')])
	.validator(settingSchema.UpdateDashboardSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const dashboardSettings =
				await postgresRepo.setting.getSettingByGroup('dashboard');
			if (!dashboardSettings) {
				throw httpErrors.notFound({ message: t.m_dashboard_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'dashboard',
				settings: {
					...dashboardSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getSystemSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('system');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_system_setting_not_found() });
			}

			return settingSchema.SystemSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateSystemSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('system-setting.edit')])
	.validator(settingSchema.UpdateSystemSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const systemSettings =
				await postgresRepo.setting.getSettingByGroup('system');
			if (!systemSettings) {
				throw httpErrors.notFound({ message: t.m_system_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'system',
				settings: {
					...systemSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getPrefixSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('prefix');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_prefix_setting_not_found() });
			}

			return settingSchema.PrefixSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updatePrefixSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('prefix-setting.edit')])
	.validator(settingSchema.UpdatePrefixSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const prefixSettings =
				await postgresRepo.setting.getSettingByGroup('prefix');
			if (!prefixSettings) {
				throw httpErrors.notFound({ message: t.m_prefix_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'prefix',
				settings: {
					...prefixSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getEmailSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('email');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_email_setting_not_found() });
			}

			data.settings.username = '********';
			data.settings.password = '********';

			return settingSchema.EmailSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateEmailSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('email-setting.edit')])
	.validator(settingSchema.UpdateEmailSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const emailSettings = await postgresRepo.setting.getSettingByGroup('email');
			if (!emailSettings) {
				throw httpErrors.notFound({ message: t.m_email_setting_not_found() });
			}

			if (payload.username) {
				payload.username = encrypt(payload.username);
			}
			if (payload.password) {
				payload.password = encrypt(payload.password);
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'email',
				settings: {
					...emailSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getSmsSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('sms');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_sms_setting_not_found() });
			}

			if (data.settings.twilio) {
				data.settings.twilio = {
					...data.settings.twilio,
					accountSid: '********',
					accessToken: '********',
				};
			}

			if (data.settings.nexmo) {
				data.settings.nexmo = {
					...data.settings.nexmo,
					key: '********',
					secret: '********',
				};
			}

			return settingSchema.SmsSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateSmsSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('sms-setting.edit')])
	.validator(settingSchema.UpdateSmsSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const smsSettings = await postgresRepo.setting.getSettingByGroup('sms');
			if (!smsSettings) {
				throw httpErrors.notFound({ message: t.m_sms_setting_not_found() });
			}

			if (payload.twilio?.accountSid) {
				payload.twilio.accountSid = encrypt(payload.twilio.accountSid);
			}
			if (payload.twilio?.accessToken) {
				payload.twilio.accessToken = encrypt(payload.twilio.accessToken);
			}
			if (payload.nexmo?.key) {
				payload.nexmo.key = encrypt(payload.nexmo.key);
			}
			if (payload.nexmo?.secret) {
				payload.nexmo.secret = encrypt(payload.nexmo.secret);
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'sms',
				settings: {
					...smsSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getRewardPointSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('reward-point');
			if (!data) {
				throw httpErrors.notFound({
					message: t.m_reward_point_setting_not_found(),
				});
			}

			return settingSchema.RewardPointSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateRewardPointSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('reward-point-setting.edit')])
	.validator(settingSchema.UpdateRewardPointSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const rewardPointSettings =
				await postgresRepo.setting.getSettingByGroup('reward-point');
			if (!rewardPointSettings) {
				throw httpErrors.notFound({
					message: t.m_reward_point_setting_not_found(),
				});
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'reward-point',
				settings: {
					...rewardPointSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getModuleSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('module');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_module_setting_not_found() });
			}

			return settingSchema.ModuleSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateModuleSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('module-setting.edit')])
	.validator(settingSchema.UpdateModuleSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const moduleSettings =
				await postgresRepo.setting.getSettingByGroup('module');
			if (!moduleSettings) {
				throw httpErrors.notFound({ message: t.m_module_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'module',
				settings: {
					...moduleSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getHrmSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('hrm');
			if (!data) {
				throw httpErrors.notFound({ message: t.m_hrm_setting_not_found() });
			}

			return settingSchema.HrmSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateHrmSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('hrm-setting.edit')])
	.validator(settingSchema.UpdateHrmSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const hrmSettings = await postgresRepo.setting.getSettingByGroup('hrm');
			if (!hrmSettings) {
				throw httpErrors.notFound({ message: t.m_hrm_setting_not_found() });
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'hrm',
				settings: {
					...hrmSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const getEssentialSettings = createServerFn({ method: 'GET' })
	.middleware([localeMiddleware, SessionProtection])
	.handler(async () => {
		try {
			const data = await postgresRepo.setting.getSettingByGroup('essential');
			if (!data) {
				throw httpErrors.notFound({
					message: t.m_essential_setting_not_found(),
				});
			}

			return settingSchema.EssentialSettings.parse({
				...data.settings,
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});

export const updateEssentialSettings = createServerFn({ method: 'POST' })
	.middleware([localeMiddleware, PBAC('essential-setting.edit')])
	.validator(settingSchema.UpdateEssentialSettingsRequest)
	.handler(async ({ data: payload, context: { session } }) => {
		try {
			const essentialSettings =
				await postgresRepo.setting.getSettingByGroup('essential');
			if (!essentialSettings) {
				throw httpErrors.notFound({
					message: t.m_essential_setting_not_found(),
				});
			}

			await postgresRepo.setting.updateSettingByGroup({
				group: 'essential',
				settings: {
					...essentialSettings.settings,
					...payload,
				},
				updatedBy: session.userId.toString(),
				updatedAt: new Date(),
			});
		} catch (e) {
			throw httpErrors.internalServerError({ errors: e });
		}
	});
