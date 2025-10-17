import * as data from '@/data/data';

export function isPrefix(value: string | null) {
	if (!value) return true;
	return data.prefixs.includes(value);
}

export function isPhoneNumber(value: string | null) {
	if (!value) return true;
	return /^\+?[0-9]+$/.test(value);
}

export function isGender(value: string | null) {
	if (!value) return true;
	return data.genders.includes(value);
}

export function isReligion(value: string | null) {
	if (!value) return true;
	return data.religions.includes(value);
}

export function isBloodType(value: string | null) {
	if (!value) return true;
	return data.bloodTypes.includes(value);
}

export function isMaritalStatus(value: string | null) {
	if (!value) return true;
	return data.maritalStatuses.includes(value);
}

export function isCitizenship(value: string | null) {
	if (!value) return true;
	return data.citizenships.includes(value);
}

export function isNumeric(value: string | null) {
	if (!value) return true;
	return /^-?\d+(\.\d+)?$/.test(value);
}

export function isContactRelation(value: string | null) {
	if (!value) return true;
	return data.relations.includes(value);
}

export function isContactCategory(value: string | null) {
	if (!value) return true;
	return data.categories.includes(value);
}

export function isPriceCalculationType(value: string | null) {
	if (!value) return true;
	return data.priceCalculationTypes.includes(value);
}

export function isSettingGroup(value: string | null) {
	if (!value) return true;
	return data.settingGroups.includes(value);
}

export function isCurrency(value: string | null) {
	if (!value) return true;
	return data.currencies.includes(value);
}

export function isCurrencySymbolPlacement(value: string | null) {
	if (!value) return true;
	return data.currencySymbolPlacement.includes(value);
}

export function isTimezone(value: string | null) {
	if (!value) return true;
	return data.timezones.includes(value);
}

export function isMonth(value: string | null) {
	if (!value) return true;
	return data.months.includes(value.toLowerCase());
}

export function isStockAccountingMethod(value: string | null) {
	if (!value) return true;
	return data.stockAccountingMethods.includes(value);
}

export function isDateFormat(value: string | null) {
	if (!value) return true;
	return data.dateFormats.includes(value);
}

export function isTimeFormat(value: string | null) {
	if (!value) return true;
	return data.timeFormats.includes(value);
}

export function isIso8601Duration(value: string | null) {
	if (!value) return true;
	return /^P(?!$)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+S)?)?$/.test(
		value,
	);
}

export function isLeaveCountInterval(value: string | null) {
	if (!value) return true;
	return data.leaveCountIntervals.includes(value);
}

export function isLeaveStatus(value: string | null) {
	if (!value) return true;
	return data.leaveStatuses.includes(value);
}

export function isBarcodeType(value: string | null) {
	if (!value) return true;
	return data.barcodeTypes.includes(value);
}

export function isSellingPriceType(value: string | null) {
	if (!value) return true;
	return data.sellingPriceTypes.includes(value);
}

export function isProductType(value: string | null) {
	if (!value) return true;
	return data.productTypes.includes(value);
}

export function isProductExpiryType(value: string | null) {
	if (!value) return true;
	return data.productExpiryTypes.includes(value);
}

export function isOnProductExpiryType(value: string | null) {
	if (!value) return true;
	return data.onProductExpiryTypes.includes(value);
}

export function isSalesCommissionAgent(value: string | null) {
	if (!value) return true;
	return data.salesCommissionAgents.includes(value);
}

export function isSalesItemAdditionMethod(value: string | null) {
	if (!value) return true;
	return data.salesItemAdditionMethods.includes(value);
}

export function isAmountRoundingMethod(value: string | null) {
	if (!value) return true;
	return data.amountRoundingMethods.includes(value);
}

export function isValidHotKey(value: string | null): boolean {
	if (!value) return true;

	const modifiers = ['ctrl', 'alt', 'shift', 'meta', 'cmd', 'command', 'option'];

	const validKeys = new Set<string>([
		...Array.from('abcdefghijklmnopqrstuvwxyz'),
		...Array.from('0123456789'),
		'enter',
		'escape',
		'esc',
		'tab',
		'space',
		'backspace',
		'delete',
		'home',
		'end',
		'pageup',
		'pagedown',
		...Array.from({ length: 12 }, (_, i) => `f${i + 1}`), // f1-f12
		'arrowup',
		'arrowdown',
		'arrowleft',
		'arrowright',
	]);

	const parts = value
		.toLowerCase()
		.split(/[\+\-]/)
		.map((p) => p.trim());
	if (parts.length === 0) return false;

	const mainKey = parts[parts.length - 1];
	const mods = parts.slice(0, -1);

	if (!mods.every((m) => modifiers.includes(m))) return false;

	if (new Set(mods).size !== mods.length) return false;

	if (!validKeys.has(mainKey)) return false;

	return true;
}

export function isMailDriver(value: string | null) {
	if (!value) return true;
	return data.mailDrivers.includes(value);
}

export function isRewardPointExpiryType(value: string | null) {
	if (!value) return true;
	return data.rewardPointExpiryTypes.includes(value);
}

export function isPrinterConnectionType(value: string | null) {
	if (!value) return true;
	return data.printerConnectionTypes.includes(value);
}

export function isPrinterCapabilityProfile(value: string | null) {
	if (!value) return true;
	return data.printerCapabilityProfiles.includes(value);
}

export function isInvoiceLayoutDesign(value: string | null) {
	if (!value) return true;
	return data.invoiceLayoutDesigns.includes(value);
}

export function isInvoiceSchemeFormat(value: string | null) {
	if (!value) return true;
	return data.invoiceSchemeFormats.includes(value);
}

export function isPackingChargeType(value: string | null) {
	if (!value) return true;
	return data.packingChargeTypes.includes(value);
}
