import { designationSchema } from '@/schemas';
import {
	createDesignation,
	deleteDesignation,
	getDesignationById,
	getDesignationList,
	getDesignationOptions,
	updateDesignation,
} from '@/services/hrm/designation/designation.service';
import { z } from 'zod';

const DesignationCollection = {
	name: 'Designation',
	parent: 'HRM',
	items: [
		{
			name: 'Create Designation',
			description: 'Create a new designation',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: designationSchema.CreateDesignationRequest,
			serverFunction: createDesignation,
		},
		{
			name: 'Get Designation By Id',
			description: 'Get designation details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getDesignationById,
		},
		{
			name: 'Get Designation List',
			description: 'Get paginated list of designations',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: designationSchema.GetListDesignationRequest,
			serverFunction: getDesignationList,
		},
		{
			name: 'Get Designation Options',
			description: 'Get list of designation options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getDesignationOptions,
		},
		{
			name: 'Update Designation',
			description: 'Update an existing designation',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: designationSchema.UpdateDesignationRequest,
			serverFunction: updateDesignation,
		},
		{
			name: 'Delete Designation',
			description: 'Delete a designation by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteDesignation,
		},
	],
};

export default DesignationCollection;
