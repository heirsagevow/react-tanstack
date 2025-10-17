import { barcodeSettingSchema } from '@/schemas';
import {
	createBarcodeSetting,
	deleteBarcodeSetting,
	getBarcodeSettingById,
	getBarcodeSettingList,
	getBarcodeSettingOptions,
	getDefaultBarcodeSetting,
	updateBarcodeSetting,
} from '@/services/setting/barcode-setting/barcode-setting.service';
import { z } from 'zod';

const BarcodeSettingCollection = {
	name: 'Barcode Setting',
	parent: 'Settings',
	items: [
		{
			name: 'Create Barcode Setting',
			description: 'Create a new barcode setting',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: barcodeSettingSchema.CreateBarcodeSettingRequest,
			serverFunction: createBarcodeSetting,
		},
		{
			name: 'Get Barcode Setting By Id',
			description: 'Get barcode setting details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getBarcodeSettingById,
		},
		{
			name: 'Get Barcode Setting List',
			description: 'Get paginated list of barcode settings',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: barcodeSettingSchema.GetListBarcodeSettingRequest,
			serverFunction: getBarcodeSettingList,
		},
		{
			name: 'Get Barcode Setting Options',
			description: 'Get list of barcode setting options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getBarcodeSettingOptions,
		},
		{
			name: 'Update Barcode Setting',
			description: 'Update an existing barcode setting',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: barcodeSettingSchema.UpdateBarcodeSettingRequest,
			serverFunction: updateBarcodeSetting,
		},
		{
			name: 'Delete Barcode Setting',
			description: 'Delete a barcode setting by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteBarcodeSetting,
		},
		{
			name: 'Get Default Barcode Setting',
			description: 'Get the default barcode setting',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getDefaultBarcodeSetting,
		},
	],
};

export default BarcodeSettingCollection;
