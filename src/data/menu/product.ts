import { BoxesIcon } from 'lucide-react';

const product = {
	title: 'Products',
	url: '/product',
	icon: BoxesIcon,
	isActive: true,
	items: [
		{
			title: 'Brands',
			url: '/product/brand',
			isActive: true,
		},
		{
			title: 'Categories',
			url: '/product/category',
			isActive: true,
		},
		{
			title: 'Variants',
			url: '/product/variant',
			isActive: true,
		},
		{
			title: 'Units',
			url: '/product/unit',
			isActive: true,
		},
		{
			title: 'Warranties',
			url: '/product/warranty',
			isActive: true,
		},
		{
			title: 'Selling Price Groups',
			url: '/product/selling-price-group',
			isActive: true,
		},
		{
			title: 'Print Labels',
			url: '/product/print-label',
			isActive: true,
		},
	],
};

export default product;
