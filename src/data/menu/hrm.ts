import { UsersIcon } from 'lucide-react';

const hrm = {
	title: 'HRM',
	url: '/hrm',
	icon: UsersIcon,
	isActive: true,
};

export const hrmItems = [
	{
		title: 'Leave Type',
		url: '/hrm/leave-type',
	},
	{
		title: 'Leave',
		url: '/hrm/leave',
	},
	{
		title: 'Attendance',
		url: '/hrm/attendance',
	},
	{
		title: 'Allowance and Deduction',
		url: '/hrm/allowance-deduction',
	},
	{
		title: 'Payroll',
		url: '/hrm/payroll',
	},
	{
		title: 'Holiday',
		url: '/hrm/holiday',
	},
	{
		title: 'Department',
		url: '/hrm/department',
	},
	{
		title: 'Designation',
		url: '/hrm/designation',
	},
	{
		title: 'Settings',
		url: '/hrm/setting',
	},
];

export default hrm;
