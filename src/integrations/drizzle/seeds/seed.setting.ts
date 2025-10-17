import type { settingSchema } from '@/schemas';
import type { BusinessSetting } from '@/schemas/setting/schema.setting';
import type { Executor } from '../db';
import { settings } from '../schemas/setting';

export async function insertDefaultBusinessSetting(tx: Executor) {
	try {
		console.log('Insert default business setting...');

		const data: BusinessSetting = {
			businessName: 'My Business',
			startDate: new Date().toISOString(),
			defaultProfitPercentage: '0',
			currency: 'idr',
			currencySynbolPlacement: 'before',
			timezone: 'Asia/Jakarta',
			businessLogoUrl: null,
			financialYearStartMonth: 'january',
			stockAccountingMethods: 'fifo',
			transactionEditDays: 30,
			dateFormat: 'mm/dd/yyyy',
			timeFormat: '24',
			isEnableExport: true,
		};

		await tx.insert(settings).values({
			group: 'business',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default business setting');
	}
}

export async function insertDefaultTaxSetting(tx: Executor) {
	try {
		console.log('Insert default tax setting...');

		const data = {
			tax1Name: '',
			tax1No: '',
			tax2Name: '',
			tax2No: '',
			isEnableInlineTaxInPurchaseAndSell: true,
		};

		await tx.insert(settings).values({
			group: 'tax',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default tax setting');
	}
}

export async function insertDefaultProductSetting(tx: Executor) {
	try {
		console.log('Insert default product setting...');

		const data: settingSchema.ProductSetting = {
			skuPrefix: null,
			isEnableProductExpiry: false,
			productExpiryType: 'add-item-expiry',
			onProductExpiryValue: 0,
			onProductExpiryType: 'keep-selling',
			isEnableBrand: true,
			isEnableCategory: true,
			isEnableSubCategory: true,
			isEnablePriceTaxInfo: true,
			defaultUnitId: null,
			isEnableSubUnit: true,
			isEnableRacks: false,
			isEnableRow: false,
			isEnablePosition: false,
			isEnableWarranty: true,
		};

		await tx.insert(settings).values({
			group: 'product',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default product setting');
	}
}

export async function insertDefaultContactSetting(tx: Executor) {
	try {
		console.log('Insert default contact setting...');

		const data: settingSchema.ContactSetting = {
			defaultCreditLimit: null,
		};

		await tx.insert(settings).values({
			group: 'contact',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default contact setting');
	}
}

export async function insertDefaultSaleSetting(tx: Executor) {
	try {
		console.log('Insert default sale setting...');

		const data: settingSchema.SaleSettings = {
			defaultSaleDicount: '0',
			defaultSaleTaxId: null,
			salesCommissionAgent: 'disable',
			salesItemAdditionMethod: 'add-new-item-in-row',
			amountRoundingMethod: null,
			salesPriceIsMinimumSellingPrice: false,
			isEnableSalesOrder: false,
			isAllowOverSelling: false,
		};

		await tx.insert(settings).values({
			group: 'sale',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default sale setting');
	}
}

export async function insertDefaultPosSetting(tx: Executor) {
	try {
		console.log('Insert default POS setting...');

		const data: settingSchema.PosSettings = {
			shortcuts: {
				expressCheckout: 'shift+e',
				payCheckout: 'shift+p',
				draft: 'shift+d',
				cancel: 'shift+c',
				goToProductQuantity: 'f2',
				weighingScale: null,
				editDiscout: 'shift+i',
				editOrderTax: 'shift+t',
				addPaymentRow: 'shift+r',
				finalizePayment: 'shift+f',
				addNewProduct: 'f4',
			},
			disableMultiplePay: false,
			disableDraft: false,
			disableExpressCheckout: false,
			dontShowProductSuggestion: false,
			dontShowRecentTransactions: false,
			disableDiscount: false,
			disableOrderTax: false,
			isSubTotalEditable: false,
			disableSuspendSale: false,
			enableTransactionDateOnPosScreen: true,
			enableServiceStaffInProductLine: false,
			isServiceStaffRequired: false,
			disableCreditSaleButton: true,
			enableWeighingScale: false,
			showInvoiceScheme: false,
			showInvoiceLayoutDropdown: false,
			printInvoiceOnSuspend: false,
			showPricingOnProductSuggestionTooltip: true,
			cashDenominations: '1000,5000,10000,20000,50000,100000',
			weighingScaleBarcodeSetting: {
				prefix: null,
				productSkuLength: 5,
				quantityIntegerPartLength: 4,
				quantityFractionalPartLength: 3,
			},
		};

		await tx.insert(settings).values({
			group: 'pos',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default POS setting');
	}
}

export async function insertDefaultPurchaseSetting(tx: Executor) {
	try {
		console.log('Insert default purchase setting...');

		const data: settingSchema.PurchaseSettings = {
			isEnableEditingProducyPriceFromPurchaseScreem: true,
			isEnablePurchaseStatus: false,
			isEnableLotNumber: false,
			isEnablePurchaseOrder: false,
		};

		await tx.insert(settings).values({
			group: 'purchase',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default purchase setting');
	}
}

export async function insertDefaultDashboardSetting(tx: Executor) {
	try {
		console.log('Insert default dashboard setting...');

		const data: settingSchema.DashboardSettings = {
			viewStockExpiryAlertFor: 30,
		};

		await tx.insert(settings).values({
			group: 'dashboard',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default dashboard setting');
	}
}

export async function insertDefaultSystemSetting(tx: Executor) {
	try {
		console.log('Insert default system setting...');

		const data: settingSchema.SystemSettings = {
			themeColor: 'light',
			defaultDataTablePageEntries: 50,
			showHelpText: true,
		};

		await tx.insert(settings).values({
			group: 'system',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default system setting');
	}
}

export async function insertDefaultPrefixSetting(tx: Executor) {
	try {
		console.log('Insert default prefix setting...');

		const data: settingSchema.PrefixSettings = {
			purchase: 'PO',
			purchaseReturn: null,
			purchaseOrder: null,
			stockTransfer: 'ST',
			stockAdjustment: 'SA',
			sellReturn: 'CN',
			expenses: 'EP',
			contacts: 'CO',
			purchasePayment: 'PP',
			sellPayment: 'SP',
			expensePayment: null,
			businessLocation: 'BL',
			username: null,
			subscriptionNo: null,
			draft: null,
			salesOrder: null,
		};

		await tx.insert(settings).values({
			group: 'prefix',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default prefix setting');
	}
}

export async function insertDefaultEmailSetting(tx: Executor) {
	try {
		console.log('Insert default email setting...');

		const data: settingSchema.EmailSettings = {
			mailDriver: null,
			host: null,
			port: null,
			encryption: null,
			username: null,
			password: null,
			fromAddress: null,
			fromName: null,
		};

		await tx.insert(settings).values({
			group: 'email',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default email setting');
	}
}

export async function insertDefaultSmsSetting(tx: Executor) {
	try {
		console.log('Insert default SMS setting...');

		const data: settingSchema.SmsSettings = {
			twilio: null,
			nexmo: null,
		};

		await tx.insert(settings).values({
			group: 'sms',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default SMS setting');
	}
}

export async function insertDefaultRewardPointSetting(tx: Executor) {
	try {
		console.log('Insert default reward point setting...');

		const data: settingSchema.RewardPointSettings = {
			enableRewardPoint: true,
			rewardPointDisplayName: 'Teman Reward Point',
			earningPointSetting: {
				amountSpendForUnitPoint: '10000',
				minimumOrderTotalToEarnReward: '5000',
				maximumPointPerOrder: null,
			},
			redeemPointSetting: {
				redeemAmountPerUnitPoint: '5000',
				minimumOrderTotalToRedeemPoint: '1',
				minimumRedeemPoint: null,
				maximumRedeemPointPerOrder: null,
				rewardPointExpiryPeriod: null,
				rewardPointExpiryType: null,
			},
		};

		await tx.insert(settings).values({
			group: 'reward-point',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default reward point setting');
	}
}

export async function insertDefaultModuleSetting(tx: Executor) {
	try {
		console.log('Insert default module setting...');

		const data: settingSchema.ModuleSettings = {
			purchase: true,
			addSale: true,
			pos: true,
			stockTransfers: true,
			stockAdjustment: true,
			expenses: true,
			account: true,
			tables: true,
			modifiers: true,
			serviceStaff: true,
			enableBookings: true,
			production: true,
			enableSubcription: true,
			typesOfService: true,
			maintenance: true,
		};

		await tx.insert(settings).values({
			group: 'module',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default module setting');
	}
}

export async function insertDefaultHrmSetting(tx: Executor) {
	try {
		console.log('Insert default HRM setting...');

		const data: settingSchema.HrmSettings = {
			leave: {
				leaveReferenceNumberPrefix: 'LRNP',
				leaveInstructions: null,
			},
			payroll: {
				payrollReferenceNumberPrefix: null,
			},
			attendance: {
				isAllowUserToEnterTheirOwnAttendace: true,
				graceTime: {
					graceBeforeCheckIn: null,
					graceAfterCheckIn: null,
					graceBeforeCheckOut: null,
					graceAfterCheckOut: null,
				},
			},
		};

		await tx.insert(settings).values({
			group: 'hrm',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default HRM setting');
	}
}

export async function insertDefaultEssentialSetting(tx: Executor) {
	try {
		console.log('Insert default essential setting...');

		const data: settingSchema.EssentialSettings = {
			todosIdPrefix: null,
		};

		await tx.insert(settings).values({
			group: 'essential',
			settings: data,
			createdBy: 'system',
		});
	} catch (error) {
		throw new Error('Failed to insert default essential setting');
	}
}
