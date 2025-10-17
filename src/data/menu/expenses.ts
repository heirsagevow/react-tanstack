import { CircleMinusIcon } from 'lucide-react';

const expenses = {
	title: 'Expenses',
	url: '/expense',
	icon: CircleMinusIcon,
	isActive: true,
	items: [
		{
			title: 'Categories',
			url: '/expense/category',
			isActive: true,
		},
	],
};

export default expenses;
