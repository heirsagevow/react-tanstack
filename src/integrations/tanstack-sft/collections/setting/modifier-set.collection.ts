import { modifierSetSchema } from '@/schemas';
import {
	createModifierSet,
	deleteModifierSet,
	getModifierSetById,
	getModifierSetList,
	getModifierSetOptions,
	manageModifierProducts,
	updateModifierSet,
} from '@/services/setting/modifier-set/modifier-set.service';
import { z } from 'zod';

const ModifierSetCollection = {
	name: 'Modifier Set',
	parent: 'Settings',
	items: [
		{
			name: 'Create Modifier Set',
			description: 'Create a new modifier set',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: modifierSetSchema.CreateModifierSetRequest,
			serverFunction: createModifierSet,
		},
		{
			name: 'Get Modifier Set By Id',
			description: 'Get modifier set details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getModifierSetById,
		},
		{
			name: 'Get Modifier Set List',
			description: 'Get paginated list of modifier sets',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: modifierSetSchema.GetListModifierSetRequest,
			serverFunction: getModifierSetList,
		},
		{
			name: 'Get Modifier Set Options',
			description: 'Get list of modifier set options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getModifierSetOptions,
		},
		{
			name: 'Update Modifier Set',
			description: 'Update an existing modifier set',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: modifierSetSchema.UpdateModifierSetRequest,
			serverFunction: updateModifierSet,
		},
		{
			name: 'Delete Modifier Set',
			description: 'Delete a modifier set by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteModifierSet,
		},
		{
			name: 'Manage Modifier Products',
			description: 'Add or remove products associated with a modifier set',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: modifierSetSchema.manageModifierProductsRequest,
			serverFunction: manageModifierProducts,
		},
	],
};

export default ModifierSetCollection;
