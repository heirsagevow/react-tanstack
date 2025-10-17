import { PackageOpenIcon } from 'lucide-react';

const assetManagement = {
	title: 'Asset Management',
	url: '/asset',
	icon: PackageOpenIcon,
	isActive: true,
	items: [
		{
			title: 'Allocated',
			url: '/asset/allocated',
			isActive: true,
		},
		{
			title: 'Revoked',
			url: '/asset/revoked',
			isActive: true,
		},
		{
			title: 'Maintenance',
			url: '/asset/maintenance',
			isActive: true,
		},
		{
			title: 'Categories',
			url: '/asset/category',
			isActive: true,
		},
	],
};

export default assetManagement;
