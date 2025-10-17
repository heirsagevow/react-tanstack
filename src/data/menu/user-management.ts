import { UsersIcon } from 'lucide-react';

const userManagement = {
	title: 'User Management',
	url: '#',
	icon: UsersIcon,
	isActive: true,
	items: [
		{
			title: 'Users',
			url: '/user-management/user',
			isActive: true,
		},
		{
			title: 'Roles',
			url: '/user-management/role',
			isActive: true,
		},
		{
			title: 'Sales Commission Agents',
			url: '/user-management/sales-commission-agent',
			isActive: true,
		},
	],
};

export default userManagement;
