import { departmentSchema } from '@/schemas';
import {
	createDepartment,
	deleteDepartment,
	getDepartmentById,
	getDepartmentList,
	getDepartmentOptions,
	updateDepartment,
} from '@/services/hrm/department/department.service';
import { z } from 'zod';

const DepartmentCollection = {
	name: 'Department',
	parent: 'HRM',
	items: [
		{
			name: 'Create Department',
			description: 'Create a new department',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: departmentSchema.CreateDepartmentRequest,
			serverFunction: createDepartment,
		},
		{
			name: 'Get Department By Id',
			description: 'Get department details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getDepartmentById,
		},
		{
			name: 'Get Department List',
			description: 'Get paginated list of departments',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: departmentSchema.GetListDepartmentRequest,
			serverFunction: getDepartmentList,
		},
		{
			name: 'Get Department Options',
			description: 'Get list of department options',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: undefined,
			serverFunction: getDepartmentOptions,
		},
		{
			name: 'Update Department',
			description: 'Update an existing department',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: departmentSchema.UpdateDepartmentRequest,
			serverFunction: updateDepartment,
		},
		{
			name: 'Delete Department',
			description: 'Delete a department by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteDepartment,
		},
	],
};

export default DepartmentCollection;
