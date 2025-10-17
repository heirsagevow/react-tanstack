import { CircleArrowDownIcon } from 'lucide-react';

const purchase = {
	title: 'Purchase',
	url: '/purchase',
	icon: CircleArrowDownIcon,
	isActive: true,
	items: [
		{
			title: 'Order',
			url: '/purchase/order',
			isActive: true,
		},
		{
			title: 'Return',
			url: '/purchase/return',
			isActive: true,
		},
	],
};

export default purchase;
