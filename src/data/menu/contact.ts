import { BookUserIcon } from 'lucide-react';

const contact = {
	title: 'Contacts',
	url: '#',
	icon: BookUserIcon,
	isActive: true,
	items: [
		{
			title: 'Suppliers',
			url: '/contact/supplier',
			isActive: true,
		},
		{
			title: 'Customers',
			url: '/contact/customer',
			isActive: true,
		},
		{
			title: 'Customer Groups',
			url: '/contact/customer-group',
			isActive: true,
		},
	],
};

export default contact;
