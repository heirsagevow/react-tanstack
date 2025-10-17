import { SettingsIcon } from 'lucide-react';

const setting = {
	title: 'Settings',
	url: '#',
	icon: SettingsIcon,
	items: [
		{
			title: 'Business Settings',
			url: '/setting/business-setting',
			isActive: true,
		},
		{
			title: 'Types of Service',
			url: '/setting/types-of-service',
			isActive: true,
		},
		{
			title: 'Business Locations',
			url: '/setting/business-location',
			isActive: true,
		},
		{
			title: 'Invoice Settings',
			url: '/setting/invoice-settings',
			isActive: true,
		},
		{
			title: 'Barcode Settings',
			url: '/setting/barcode-settings',
			isActive: true,
		},
		{
			title: 'Receipt Printers',
			url: '/setting/receipt-printers',
			isActive: true,
		},
		{ title: 'Tax Rates', url: '/setting/tax-rates', isActive: true },
		{ title: 'Tables', url: '/setting/tables', isActive: true },
		{ title: 'Modifiers', url: '/setting/modifiers', isActive: true },
	],
};

export default setting;
