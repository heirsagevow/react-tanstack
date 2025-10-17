import { CreditCardIcon } from 'lucide-react';

const paymentAccount = {
	title: 'Payment Account',
	url: '/payment-account',
	icon: CreditCardIcon,
	isActive: true,
	items: [
		{
			title: 'Balance Sheet',
			url: '/payment-account/balance-sheet',
			isActive: true,
		},
		{
			title: 'Trial Balance',
			url: '/payment-account/trial-balance',
			isActive: true,
		},
		{
			title: 'Cash Flow',
			url: '/payment-account/cash-flow',
			isActive: true,
		},
		{
			title: 'Report',
			url: '/payment-account/report',
			isActive: true,
		},
	],
};

export default paymentAccount;
