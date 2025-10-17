import { t } from '@/integrations/translate';
import {
	isAmountRoundingMethod,
	isCurrency,
	isCurrencySymbolPlacement,
	isDateFormat,
	isMonth,
	isNumeric,
	isOnProductExpiryType,
	isProductExpiryType,
	isRewardPointExpiryType,
	isSalesCommissionAgent,
	isSalesItemAdditionMethod,
	isSettingGroup,
	isStockAccountingMethod,
	isTimeFormat,
	isTimezone,
	isValidHotKey,
} from '@/lib/validator';
import { z } from 'zod';

export const Setting = z.object({
	id: z
		.number({
			invalid_type_error: t.m_id_invalid_number(),
			required_error: t.m_id_required(),
		})
		.int(t.m_id_invalid_int())
		.min(1, t.m_id_required()),
	group: z
		.string({
			invalid_type_error: t.m_group_invalid_string(),
			required_error: t.m_group_required(),
		})
		.refine(isSettingGroup, { message: t.m_group_invalid() }),
	settings: z.record(z.any()),
	createdBy: z.string({
		invalid_type_error: t.m_created_by_invalid_string(),
		required_error: t.m_created_by_required(),
	}),
	createdAt: z.date({
		invalid_type_error: t.m_created_at_invalid_date(),
		required_error: t.m_created_at_required(),
	}),
	updatedBy: z
		.string({
			invalid_type_error: t.m_updated_by_invalid_string(),
		})
		.nullable(),
	updatedAt: z
		.date({
			invalid_type_error: t.m_updated_at_invalid_date(),
		})
		.nullable(),
});

export type Setting = z.infer<typeof Setting>;

export const BusinessSetting = z.object({
	businessName: z.string({
		invalid_type_error: t.m_business_name_invalid_string(),
		required_error: t.m_business_name_required(),
	}),
	startDate: z.string().nullable(),
	defaultProfitPercentage: z
		.string({
			invalid_type_error: t.m_default_profit_percentage_invalid_string(),
			required_error: t.m_default_profit_percentage_required(),
		})
		.refine(isNumeric, {
			message: t.m_default_profit_percentage_invalid_numeric(),
		}),
	currency: z
		.string({
			invalid_type_error: t.m_currency_invalid_string(),
			required_error: t.m_currency_required(),
		})
		.refine(isCurrency, { message: t.m_currency_invalid() }),
	currencySynbolPlacement: z
		.string({
			invalid_type_error: t.m_currency_symbol_placement_invalid_string(),
			required_error: t.m_currency_symbol_placement_required(),
		})
		.refine(isCurrencySymbolPlacement, {
			message: t.m_currency_symbol_placement_invalid(),
		}),
	timezone: z
		.string({
			invalid_type_error: t.m_timezone_invalid_string(),
			required_error: t.m_timezone_required(),
		})
		.refine(isTimezone, { message: t.m_timezone_invalid() }),
	businessLogoUrl: z
		.string({
			invalid_type_error: t.m_business_logo_url_invalid_string(),
		})
		.nullable(),
	financialYearStartMonth: z
		.string({
			invalid_type_error: t.m_financial_year_start_month_invalid_string(),
			required_error: t.m_financial_year_start_month_required(),
		})
		.refine(isMonth, { message: t.m_financial_year_start_month_invalid() }),
	stockAccountingMethods: z
		.string({
			invalid_type_error: t.m_stock_accounting_method_invalid_string(),
			required_error: t.m_stock_accounting_method_required(),
		})
		.refine(isStockAccountingMethod, {
			message: t.m_stock_accounting_method_invalid(),
		}),
	transactionEditDays: z
		.number({
			invalid_type_error: t.m_transaction_edit_days_invalid_number(),
			required_error: t.m_transaction_edit_days_required(),
		})
		.min(0, t.m_transaction_edit_days_minimal_value({ count: 0 }))
		.max(90, t.m_transaction_edit_days_maximal_value({ count: 90 })),
	dateFormat: z
		.string({
			invalid_type_error: t.m_date_format_invalid_string(),
			required_error: t.m_date_format_required(),
		})
		.refine(isDateFormat, {
			message: t.m_date_format_invalid(),
		}),
	timeFormat: z
		.string({
			invalid_type_error: t.m_time_format_invalid_string(),
			required_error: t.m_time_format_required(),
		})
		.refine(isTimeFormat, {
			message: t.m_time_format_invalid(),
		}),
	isEnableExport: z
		.boolean({
			invalid_type_error: t.m_is_enable_export_invalid_boolean(),
		})
		.default(true),
});

export type BusinessSetting = z.infer<typeof BusinessSetting>;

export const UpdateBusinessSettingRequest = BusinessSetting.omit({
	businessLogoUrl: true,
}).extend({
	businessLogo: z.instanceof(File).optional(),
});

export type UpdateBusinessSettingRequest = z.infer<
	typeof UpdateBusinessSettingRequest
>;

export const TaxSetting = z.object({
	tax1Name: z
		.string({
			invalid_type_error: t.m_tax_1_name_invalid_string(),
		})
		.nullable(),
	tax1No: z
		.string({
			invalid_type_error: t.m_tax_1_no_invalid_string(),
		})
		.nullable(),
	tax2Name: z
		.string({
			invalid_type_error: t.m_tax_2_name_invalid_string(),
		})
		.nullable(),
	tax2No: z
		.string({
			invalid_type_error: t.m_tax_2_no_invalid_string(),
		})
		.nullable(),
	isEnableInlineTaxInPurchaseAndSell: z.boolean().default(true),
});

export type TaxSetting = z.infer<typeof TaxSetting>;

export const UpdateTaxSettingRequest = TaxSetting;

export type UpdateTaxSettingRequest = z.infer<typeof UpdateTaxSettingRequest>;

export const ProductSetting = z.object({
	skuPrefix: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	isEnableProductExpiry: z
		.boolean({
			invalid_type_error: t.m_is_enable_product_expiry_invalid_boolean(),
		})
		.default(false),
	productExpiryType: z
		.string({
			invalid_type_error: t.m_product_exipiry_type_invalid_string(),
		})
		.nullable()
		.refine(isProductExpiryType, { message: t.m_product_expiry_type_invalid() }),
	onProductExpiryValue: z
		.number({
			invalid_type_error: t.m_on_product_expiry_value_invalid_number(),
		})
		.default(0),
	onProductExpiryType: z
		.string({
			invalid_type_error: t.m_on_product_expiry_type_invalid_string(),
		})
		.nullable()
		.refine(isOnProductExpiryType, {
			message: t.m_on_product_expiry_type_invalid(),
		}),
	isEnableBrand: z
		.boolean({
			invalid_type_error: t.m_is_enable_brand_invalid_boolean(),
		})
		.default(true),
	isEnableCategory: z
		.boolean({
			invalid_type_error: t.m_is_enable_category_invalid_boolean(),
		})
		.default(true),
	isEnableSubCategory: z
		.boolean({
			invalid_type_error: t.m_is_enable_sub_category_invalid_boolean(),
		})
		.default(true),
	isEnablePriceTaxInfo: z
		.boolean({
			invalid_type_error: t.m_is_enable_price_tax_info_invalid_boolean(),
		})
		.default(true),
	defaultUnitId: z
		.number({
			invalid_type_error: t.m_default_unit_id_invalid_number(),
		})
		.nullable(),
	isEnableSubUnit: z
		.boolean({
			invalid_type_error: t.m_is_enable_sub_unit_invalid_boolean(),
		})
		.default(true),
	isEnableRacks: z
		.boolean({
			invalid_type_error: t.m_is_enable_racks_invalid_boolean(),
		})
		.default(false),
	isEnableRow: z
		.boolean({
			invalid_type_error: t.m_is_enable_row_invalid_boolean(),
		})
		.default(false),
	isEnablePosition: z
		.boolean({
			invalid_type_error: t.m_is_enable_position_invalid_boolean(),
		})
		.default(false),
	isEnableWarranty: z
		.boolean({
			invalid_type_error: t.m_is_enable_warranty_invalid_boolean(),
		})
		.default(true),
});

export type ProductSetting = z.infer<typeof ProductSetting>;

export const UpdateProductSettingRequest = ProductSetting;

export type UpdateProductSettingRequest = z.infer<
	typeof UpdateProductSettingRequest
>;

export const ContactSetting = z.object({
	defaultCreditLimit: z
		.string({
			invalid_type_error: t.m_default_credit_limit_invalid_string(),
		})
		.nullable()
		.refine(isNumeric, {
			message: t.m_default_credit_limit_invalid_numeric(),
		}),
});

export type ContactSetting = z.infer<typeof ContactSetting>;

export const UpdateContactSettingRequest = ContactSetting;

export type UpdateContactSettingRequest = z.infer<
	typeof UpdateContactSettingRequest
>;

export const SaleSettings = z.object({
	defaultSaleDicount: z
		.string({
			invalid_type_error: t.m_default_sale_discount_invalid_string(),
		})
		.default('0')
		.refine(isNumeric, {
			message: t.m_default_sale_discount_invalid_numeric(),
		}),
	defaultSaleTaxId: z
		.number({
			invalid_type_error: t.m_default_sale_tax_id_invalid_number(),
		})
		.nullable(),
	salesCommissionAgent: z
		.string({
			invalid_type_error: t.m_sales_commission_agent_invalid_string(),
		})
		.default('disable')
		.refine(isSalesCommissionAgent, {
			message: t.m_sales_commission_agent_invalid(),
		}),
	salesItemAdditionMethod: z
		.string({
			invalid_type_error: t.m_sales_item_addition_method_invalid_string(),
		})
		.default('add-new-item-in-row')
		.refine(isSalesItemAdditionMethod, {
			message: t.m_sales_item_addition_method_invalid(),
		}),
	amountRoundingMethod: z
		.string({
			invalid_type_error: t.m_amount_rounding_method_invalid_string(),
		})
		.nullable()
		.refine(isAmountRoundingMethod, {
			message: t.m_amount_rounding_method_invalid(),
		}),
	salesPriceIsMinimumSellingPrice: z
		.boolean({
			invalid_type_error:
				t.m_sales_price_is_minimum_selling_price_invalid_boolean(),
		})
		.default(false),
	isEnableSalesOrder: z
		.boolean({
			invalid_type_error: t.m_is_enable_sales_order_invalid_boolean(),
		})
		.default(false),
	isAllowOverSelling: z
		.boolean({
			invalid_type_error: t.m_is_allow_over_selling_invalid_boolean(),
		})
		.default(false),
});

export type SaleSettings = z.infer<typeof SaleSettings>;

export const UpdateSaleSettingsRequest = SaleSettings;

export type UpdateSaleSettingsRequest = z.infer<
	typeof UpdateSaleSettingsRequest
>;

export const PosSettings = z.object({
	shortcuts: z.object({
		expressCheckout: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
		payCheckout: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
		draft: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
		cancel: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
		goToProductQuantity: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
		weighingScale: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
		editDiscout: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
		editOrderTax: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
		addPaymentRow: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
		finalizePayment: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
		addNewProduct: z
			.string({
				invalid_type_error: t.m_keyboard_shortcut_invalid_string(),
			})
			.nullable()
			.refine(isValidHotKey, {
				message: t.m_keyboard_shortcut_invalid(),
			}),
	}),
	disableMultiplePay: z
		.boolean({
			invalid_type_error: t.m_disable_multiple_pay_invalid_boolean(),
		})
		.default(false),
	disableDraft: z
		.boolean({
			invalid_type_error: t.m_disable_draft_invalid_boolean(),
		})
		.default(false),
	disableExpressCheckout: z
		.boolean({
			invalid_type_error: t.m_disable_express_checkout_invalid_boolean(),
		})
		.default(false),
	dontShowProductSuggestion: z
		.boolean({
			invalid_type_error: t.m_dont_show_product_suggestion_invalid_boolean(),
		})
		.default(false),
	dontShowRecentTransactions: z
		.boolean({
			invalid_type_error: t.m_dont_show_recent_transactions_invalid_boolean(),
		})
		.default(false),
	disableDiscount: z
		.boolean({
			invalid_type_error: t.m_disable_discount_invalid_boolean(),
		})
		.default(false),
	disableOrderTax: z
		.boolean({
			invalid_type_error: t.m_disable_order_tax_invalid_boolean(),
		})
		.default(false),
	isSubTotalEditable: z
		.boolean({
			invalid_type_error: t.m_is_sub_total_editable_invalid_boolean(),
		})
		.default(false),
	disableSuspendSale: z
		.boolean({
			invalid_type_error: t.m_disable_suspend_sale_invalid_boolean(),
		})
		.default(false),
	enableTransactionDateOnPosScreen: z
		.boolean({
			invalid_type_error:
				t.m_enable_transaction_date_on_pos_screen_invalid_boolean(),
		})
		.default(true),
	enableServiceStaffInProductLine: z
		.boolean({
			invalid_type_error:
				t.m_enable_service_staff_in_product_line_invalid_boolean(),
		})
		.default(false),
	isServiceStaffRequired: z
		.boolean({
			invalid_type_error: t.m_is_service_staff_required_invalid_boolean(),
		})
		.default(false),
	disableCreditSaleButton: z
		.boolean({
			invalid_type_error: t.m_disable_credit_sale_button_invalid_boolean(),
		})
		.default(true),
	enableWeighingScale: z
		.boolean({
			invalid_type_error: t.m_enable_weighing_scale_invalid_boolean(),
		})
		.default(false),
	showInvoiceScheme: z
		.boolean({
			invalid_type_error: t.m_show_invoice_scheme_invalid_boolean(),
		})
		.default(false),
	showInvoiceLayoutDropdown: z
		.boolean({
			invalid_type_error: t.m_show_invoice_layout_dropdown_invalid_boolean(),
		})
		.default(false),
	printInvoiceOnSuspend: z
		.boolean({
			invalid_type_error: t.m_print_invoice_on_suspend_invalid_boolean(),
		})
		.default(false),
	showPricingOnProductSuggestionTooltip: z
		.boolean({
			invalid_type_error:
				t.m_show_pricing_on_product_suggestion_tooltip_invalid_boolean(),
		})
		.default(true),
	cashDenominations: z
		.string({
			invalid_type_error: t.m_cash_denominations_invalid_string(),
		})
		.nullable(),
	weighingScaleBarcodeSetting: z.object({
		prefix: z
			.string({
				invalid_type_error: t.m_prefix_invalid_string(),
			})
			.nullable(),
		productSkuLength: z
			.number({
				invalid_type_error: t.m_product_sku_length_invalid_number(),
			})
			.default(5),
		quantityIntegerPartLength: z
			.number({
				invalid_type_error: t.m_quantity_integer_part_length_invalid_number(),
			})
			.default(4),
		quantityFractionalPartLength: z
			.number({
				invalid_type_error: t.m_quantity_fractional_part_length_invalid_number(),
			})
			.default(3),
	}),
});

export type PosSettings = z.infer<typeof PosSettings>;

export const UpdatePosSettingsRequest = PosSettings;

export type UpdatePosSettingsRequest = z.infer<typeof UpdatePosSettingsRequest>;

export const PurchaseSettings = z.object({
	isEnableEditingProducyPriceFromPurchaseScreem: z
		.boolean({
			invalid_type_error:
				t.m_is_enable_editing_product_price_from_purchase_screen_invalid_boolean(),
		})
		.default(true),
	isEnablePurchaseStatus: z
		.boolean({
			invalid_type_error: t.m_is_enable_purchase_status_invalid_boolean(),
		})
		.default(true),
	isEnableLotNumber: z
		.boolean({
			invalid_type_error: t.m_is_enable_lot_number_invalid_boolean(),
		})
		.default(false),
	isEnablePurchaseOrder: z
		.boolean({
			invalid_type_error: t.m_is_enable_purchase_order_invalid_boolean(),
		})
		.default(true),
});

export type PurchaseSettings = z.infer<typeof PurchaseSettings>;

export const UpdatePurchaseSettingsRequest = PurchaseSettings;

export type UpdatePurchaseSettingsRequest = z.infer<
	typeof UpdatePurchaseSettingsRequest
>;

export const DashboardSettings = z.object({
	viewStockExpiryAlertFor: z
		.number({
			invalid_type_error: t.m_view_stock_expiry_alert_for_invalid_number(),
		})
		.default(30),
});

export type DashboardSettings = z.infer<typeof DashboardSettings>;

export const UpdateDashboardSettingsRequest = DashboardSettings;

export type UpdateDashboardSettingsRequest = z.infer<
	typeof UpdateDashboardSettingsRequest
>;

export const SystemSettings = z.object({
	themeColor: z
		.string({
			invalid_type_error: t.m_theme_color_invalid_string(),
			required_error: t.m_theme_color_required(),
		})
		.default('light'),
	defaultDataTablePageEntries: z.number({
		invalid_type_error: t.m_default_data_table_page_entries_invalid_number(),
	}),
	showHelpText: z
		.boolean({
			invalid_type_error: t.m_show_help_text_invalid_boolean(),
		})
		.default(true),
});

export type SystemSettings = z.infer<typeof SystemSettings>;

export const UpdateSystemSettingsRequest = SystemSettings;

export type UpdateSystemSettingsRequest = z.infer<
	typeof UpdateSystemSettingsRequest
>;

export const PrefixSettings = z.object({
	purchase: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	purchaseReturn: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	purchaseOrder: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	stockTransfer: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	stockAdjustment: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	sellReturn: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	expenses: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	contacts: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	purchasePayment: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	sellPayment: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	expensePayment: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	businessLocation: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	username: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	subscriptionNo: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	draft: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
	salesOrder: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
});

export type PrefixSettings = z.infer<typeof PrefixSettings>;

export const UpdatePrefixSettingsRequest = PrefixSettings;

export type UpdatePrefixSettingsRequest = z.infer<
	typeof UpdatePrefixSettingsRequest
>;

export const EmailSettings = z.object({
	mailDriver: z
		.string({
			invalid_type_error: t.m_mail_driver_invalid_string(),
		})
		.nullable(),
	host: z
		.string({
			invalid_type_error: t.m_host_invalid_string(),
		})
		.nullable(),
	port: z
		.number({
			invalid_type_error: t.m_port_invalid_number(),
		})
		.nullable(),
	username: z
		.string({
			invalid_type_error: t.m_username_invalid_string(),
		})
		.nullable(),
	password: z
		.string({
			invalid_type_error: t.m_password_invalid_string(),
		})
		.nullable(),
	encryption: z
		.string({
			invalid_type_error: t.m_encryption_invalid_string(),
		})
		.nullable(),
	fromAddress: z
		.string({
			invalid_type_error: t.m_from_address_invalid_string(),
		})
		.nullable(),
	fromName: z
		.string({
			invalid_type_error: t.m_from_name_invalid_string(),
		})
		.nullable(),
});

export type EmailSettings = z.infer<typeof EmailSettings>;

export const UpdateEmailSettingsRequest = EmailSettings;

export type UpdateEmailSettingsRequest = z.infer<
	typeof UpdateEmailSettingsRequest
>;

export const SmsSettings = z.object({
	twilio: z
		.object({
			accountSid: z
				.string({
					invalid_type_error: t.m_account_sid_invalid_string(),
				})
				.nullable(),
			accessToken: z
				.string({
					invalid_type_error: t.m_access_token_invalid_string(),
				})
				.nullable(),
			from: z
				.string({
					invalid_type_error: t.m_from_invalid_string(),
				})
				.nullable(),
		})
		.nullable(),
	nexmo: z
		.object({
			key: z
				.string({
					invalid_type_error: t.m_key_invalid_string(),
				})
				.nullable(),
			secret: z
				.string({
					invalid_type_error: t.m_secret_invalid_string(),
				})
				.nullable(),
			from: z
				.string({
					invalid_type_error: t.m_from_invalid_string(),
				})
				.nullable(),
		})
		.nullable(),
});

export type SmsSettings = z.infer<typeof SmsSettings>;

export const UpdateSmsSettingsRequest = SmsSettings;

export type UpdateSmsSettingsRequest = z.infer<typeof UpdateSmsSettingsRequest>;

export const RewardPointSettings = z.object({
	enableRewardPoint: z
		.boolean({
			invalid_type_error: t.m_enable_reward_point_invalid_boolean(),
		})
		.default(true),
	rewardPointDisplayName: z
		.string({
			invalid_type_error: t.m_reward_point_display_name_invalid_string(),
		})
		.default(''),
	earningPointSetting: z.object({
		amountSpendForUnitPoint: z
			.string({
				invalid_type_error: t.m_amount_spend_for_unit_point_invalid_string(),
			})
			.nullable()
			.refine(isNumeric, {
				message: t.m_amount_spend_for_unit_point_invalid_numeric(),
			}),
		minimumOrderTotalToEarnReward: z
			.string({
				invalid_type_error: t.m_minimum_order_total_to_earn_reward_invalid_string(),
			})
			.nullable()
			.refine(isNumeric, {
				message: t.m_minimum_order_total_to_earn_reward_invalid_numeric(),
			}),
		maximumPointPerOrder: z
			.string({
				invalid_type_error: t.m_maximum_point_per_order_invalid_string(),
			})
			.nullable()
			.refine(isNumeric, {
				message: t.m_maximum_point_per_order_invalid_numeric(),
			}),
	}),
	redeemPointSetting: z.object({
		redeemAmountPerUnitPoint: z
			.string({
				invalid_type_error: t.m_redeem_amount_per_unit_point_invalid_string(),
			})
			.nullable()
			.refine(isNumeric, {
				message: t.m_redeem_amount_per_unit_point_invalid_numeric(),
			}),
		minimumOrderTotalToRedeemPoint: z
			.string({
				invalid_type_error:
					t.m_minimum_order_total_to_redeem_point_invalid_string(),
			})
			.nullable()
			.refine(isNumeric, {
				message: t.m_minimum_order_total_to_redeem_point_invalid_numeric(),
			}),
		minimumRedeemPoint: z
			.string({
				invalid_type_error: t.m_minimum_redeem_point_invalid_string(),
			})
			.nullable()
			.refine(isNumeric, {
				message: t.m_minimum_redeem_point_invalid_numeric(),
			}),
		maximumRedeemPointPerOrder: z
			.string({
				invalid_type_error: t.m_maximum_redeem_point_per_order_invalid_string(),
			})
			.nullable()
			.refine(isNumeric, {
				message: t.m_maximum_redeem_point_per_order_invalid_numeric(),
			}),
		rewardPointExpiryPeriod: z
			.number({
				invalid_type_error: t.m_reward_point_expiry_period_invalid_number(),
			})
			.nullable(),
		rewardPointExpiryType: z
			.string({
				invalid_type_error: t.m_reward_point_expiry_type_invalid_string(),
			})
			.nullable()
			.refine(isRewardPointExpiryType, {
				message: t.m_reward_point_expiry_type_invalid(),
			}),
	}),
});

export type RewardPointSettings = z.infer<typeof RewardPointSettings>;

export const UpdateRewardPointSettingsRequest = RewardPointSettings;

export type UpdateRewardPointSettingsRequest = z.infer<
	typeof UpdateRewardPointSettingsRequest
>;

export const ModuleSettings = z.object({
	purchase: z.boolean().default(true),
	addSale: z.boolean().default(true),
	pos: z.boolean().default(true),
	stockTransfers: z.boolean().default(true),
	stockAdjustment: z.boolean().default(true),
	expenses: z.boolean().default(true),
	account: z.boolean().default(true),
	tables: z.boolean().default(true),
	modifiers: z.boolean().default(true),
	serviceStaff: z.boolean().default(true),
	enableBookings: z.boolean().default(true),
	production: z.boolean().default(true),
	enableSubcription: z.boolean().default(true),
	typesOfService: z.boolean().default(true),
	maintenance: z.boolean().default(true),
});

export type ModuleSettings = z.infer<typeof ModuleSettings>;

export const UpdateModuleSettingsRequest = ModuleSettings;

export type UpdateModuleSettingsRequest = z.infer<
	typeof UpdateModuleSettingsRequest
>;

export const HrmSettings = z.object({
	leave: z.object({
		leaveReferenceNumberPrefix: z
			.string({
				invalid_type_error: t.m_prefix_invalid_string(),
			})
			.nullable(),
		leaveInstructions: z
			.string({
				invalid_type_error: t.m_leave_instructions_invalid_string(),
			})
			.nullable(),
	}),
	payroll: z.object({
		payrollReferenceNumberPrefix: z
			.string({
				invalid_type_error: t.m_prefix_invalid_string(),
			})
			.nullable(),
	}),
	attendance: z.object({
		isAllowUserToEnterTheirOwnAttendace: z
			.boolean({
				invalid_type_error:
					t.m_is_allow_user_to_enter_their_own_attendance_invalid_boolean(),
			})
			.nullable(),
		graceTime: z.object({
			graceBeforeCheckIn: z
				.number({
					invalid_type_error: t.m_grace_before_check_in_invalid_number(),
				})
				.min(0, t.m_grace_before_check_in_minimal_value({ count: 0 }))
				.max(720, t.m_grace_before_check_in_maximal_value({ count: 720 }))
				.nullable(),
			graceAfterCheckIn: z
				.number({
					invalid_type_error: t.m_grace_after_check_in_invalid_number(),
				})
				.min(0, t.m_grace_after_check_in_minimal_value({ count: 0 }))
				.max(720, t.m_grace_after_check_in_maximal_value({ count: 720 }))
				.nullable(),
			graceBeforeCheckOut: z
				.number({
					invalid_type_error: t.m_grace_before_check_out_invalid_number(),
				})
				.min(0, t.m_grace_before_check_out_minimal_value({ count: 0 }))
				.max(720, t.m_grace_before_check_out_maximal_value({ count: 720 }))
				.nullable(),
			graceAfterCheckOut: z
				.number({
					invalid_type_error: t.m_grace_after_check_out_invalid_number(),
				})
				.min(0, t.m_grace_after_check_out_minimal_value({ count: 0 }))
				.max(720, t.m_grace_after_check_out_maximal_value({ count: 720 }))
				.nullable(),
		}),
	}),
});

export type HrmSettings = z.infer<typeof HrmSettings>;

export const UpdateHrmSettingsRequest = HrmSettings;

export type UpdateHrmSettingsRequest = z.infer<typeof UpdateHrmSettingsRequest>;

export const EssentialSettings = z.object({
	todosIdPrefix: z
		.string({
			invalid_type_error: t.m_prefix_invalid_string(),
		})
		.nullable(),
});

export type EssentialSettings = z.infer<typeof EssentialSettings>;

export const UpdateEssentialSettingsRequest = EssentialSettings;

export type UpdateEssentialSettingsRequest = z.infer<
	typeof UpdateEssentialSettingsRequest
>;
