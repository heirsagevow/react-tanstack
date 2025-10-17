import type { Nav } from '@/types/navigation';

import accounting from './menu/accounting';
import assetManagement from './menu/asset-management';
import booking from './menu/booking';
import contact from './menu/contact';
import crm from './menu/crm';
import essentials from './menu/essentials';
import expenses from './menu/expenses';
import helpGuides from './menu/help-guides';
import home from './menu/home';
import hrm from './menu/hrm';
import manufacturing from './menu/manufacturing';
import notificationTemplate from './menu/notification-template';
import orders from './menu/orders';
import paymentAccount from './menu/payment-account';
import pos from './menu/pos';
import product from './menu/product';
import purchase from './menu/purchase';
import qrCatalogue from './menu/qr-catalogue';
import report from './menu/report';
import sell from './menu/sell';
import settings from './menu/setting';
import stockAdjustment from './menu/stock-adjustment';
import stockTransfers from './menu/stock-transfers';
import userManagement from './menu/user-management';

export const navSections: Nav[] = [
	{
		id: 'menu',
		title: 'Menu',
		items: [
			home,
			userManagement,
			contact,
			product,
			purchase,
			sell,
			stockTransfers,
			stockAdjustment,
			expenses,
			paymentAccount,
			report,
			notificationTemplate,
			assetManagement,
		],
	},
	{
		id: 'operations',
		title: 'Operations',
		items: [
			pos,
			orders,
			crm,
			accounting,
			manufacturing,
			hrm,
			booking,
			essentials,
			qrCatalogue,
		],
	},
];

export const navFooterItems = [settings, helpGuides];
