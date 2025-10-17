import { printerSettingSchema } from '@/schemas';
import {
	createPrinterSetting,
	deletePrinterSetting,
	getPrinterSettingById,
	getPrinterSettingList,
	getPrinterSettingOptions,
	updatePrinterSetting,
} from '@/services/setting/printer-setting/printer-setting.service';
import { z } from 'zod';

const PrinterSettingCollection = {
	name: 'Printer Setting',
	parent: 'Settings',
	items: [
		{
			name: 'Create Printer Setting',
			description: 'Create a new printer setting',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: printerSettingSchema.CreatePrinterSettingRequest,
			serverFunction: createPrinterSetting,
		},
		{
			name: 'Get Printer Setting By Id',
			description: 'Get printer setting details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getPrinterSettingById,
		},
		{
			name: 'Get Printer Setting List',
			description: 'Get paginated list of printer settings',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: printerSettingSchema.GetListPrinterSettingRequest,
			serverFunction: getPrinterSettingList,
		},
		{
			name: 'Get Printer Setting Options',
			description: 'Get list of printer setting options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getPrinterSettingOptions,
		},
		{
			name: 'Update Printer Setting',
			description: 'Update an existing printer setting',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: printerSettingSchema.UpdatePrinterSettingRequest,
			serverFunction: updatePrinterSetting,
		},
		{
			name: 'Delete Printer Setting',
			description: 'Delete a printer setting by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deletePrinterSetting,
		},
	],
};

export default PrinterSettingCollection;
