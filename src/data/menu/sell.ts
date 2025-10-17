import { CircleArrowUpIcon } from 'lucide-react';

const sell = {
	title: 'Sell',
	url: '/sell',
	icon: CircleArrowUpIcon,
	isActive: true,
	items: [
		{
			title: 'List POS',
			url: '/sell/list-pos',
			isActive: true,
		},
		{
			title: 'Draft',
			url: '/sell/draft',
			isActive: true,
		},
		{
			title: 'Quotation',
			url: '/sell/quotation',
			isActive: true,
		},
		{
			title: 'Return',
			url: '/sell/return',
			isActive: true,
		},
		{
			title: 'Shipments',
			url: '/sell/shipment',
			isActive: true,
		},
		{
			title: 'Discount',
			url: '/sell/discount',
			isActive: true,
		},
		{
			title: 'Order Request',
			url: '/sell/order-request',
			isActive: true,
		},
	],
};

export default sell;
