import { locales } from '@/integrations/translate';
import moment from 'moment-timezone';

export const prefixs = ['mr', 'mrs', 'miss'];

export const genders = ['male', 'female'];

export const religions = ['islam', 'christian', 'catholic', 'hindu', 'budha'];

export const bloodTypes = ['a', 'b', 'ab', 'o'];

export const maritalStatuses = ['single', 'married', 'divorced'];

export const citizenships = ['indonesia'];

export const barcodeTypes = [
	'c128',
	'c39',
	'ean-13',
	'ean-8',
	'upc-a',
	'upc-e',
];

export const relations = ['supplier', 'customer'];

export const categories = ['individual', 'business'];

export const priceCalculationTypes = ['selling_price_group', 'percentage'];

export const leaveCountIntervals = ['current-month', 'current-financial-year'];

export const leaveStatuses = ['pending', 'approved', 'cancelled'];

export const sellingPriceTypes = ['inclusive', 'exclusive'];

export const productTypes = ['single', 'variable', 'combo'];

export const settingGroups = [
	'business',
	'invoice',
	'barcode',
	'receipt-printer',
];

export const languages = locales;

export const currencies = ['usd', 'idr'];

export const currencySymbolPlacement = ['before', 'after'];

export const timezones = moment.tz.names();

export const months = [
	'january',
	'february',
	'march',
	'april',
	'may',
	'june',
	'july',
	'august',
	'september',
	'october',
	'november',
	'december',
];

export const stockAccountingMethods = ['fifo', 'lifo'];

export const dateFormats = [
	'dd-mm-yyyy',
	'mm-dd-yyyy',
	'dd/mm/yyyy',
	'mm/dd/yyyy',
];

export const timeFormats = ['12', '24'];

export const productExpiryTypes = [
	'add-item-expiry',
	'add-manufacturing-date-expiry-period',
];

export const onProductExpiryTypes = [
	'keep-selling',
	'stop-selling-n-days-before',
];

export const salesCommissionAgents = [
	'disable',
	'logged-in-user',
	'select-from-user-list',
	'select-from-sales-commission-agent-list',
];

export const salesItemAdditionMethods = [
	'add-new-item-in-row',
	'increase-quantity-if-it-already-exists',
];

export const amountRoundingMethods = [
	'round-to-nearest-whole-number',
	'round-to-nearest-decimal-multiple-of-005',
	'round-to-nearest-decimal-multiple-of-01',
	'round-to-nearest-decimal-multiple-of-05',
];

export const mailDrivers = ['smtp'];

export const rewardPointExpiryTypes = ['month', 'year'];

export const printerConnectionTypes = ['network', 'windows', 'linux'];

export const printerCapabilityProfiles = [
	'default',
	'simple',
	'star-branded',
	'espon-tep',
	'p822d',
];

export const invoiceLayoutDesigns = [
	'classic',
	'elegant',
	'detailed',
	'columnized-taxes',
	'slim',
	'slim-2',
];

export const invoiceSchemeFormats = [
	'xxxx',
	`${new Date().getFullYear()}-xxxx`,
];

export const packingChargeTypes = ['fixed', 'percentage'];

export function getRandom(data: string[]) {
	return data[Math.floor(Math.random() * data.length)];
}
