import { tableSchema } from '@/schemas';
import {
	createTable,
	deleteTable,
	getTableById,
	getTableList,
	getTableOptions,
	updateTable,
} from '@/services/setting/table/table.service';
import { z } from 'zod';

const TableCollection = {
	name: 'Table',
	parent: 'Settings',
	items: [
		{
			name: 'Create Table',
			description: 'Create a new table',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: tableSchema.CreateTableRequest,
			serverFunction: createTable,
		},
		{
			name: 'Get Table By Id',
			description: 'Get table details by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: getTableById,
		},
		{
			name: 'Get Table List',
			description: 'Get paginated list of tables',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: tableSchema.GetListTableRequest,
			serverFunction: getTableList,
		},
		{
			name: 'Get Table Options',
			description: 'Get list of table options with business location information',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ businessLocationId: z.number().optional() }),
			serverFunction: getTableOptions,
		},
		{
			name: 'Update Table',
			description: 'Update an existing table',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: tableSchema.UpdateTableRequest,
			serverFunction: updateTable,
		},
		{
			name: 'Delete Table',
			description: 'Delete a table by ID',
			requiresAuth: true,
			responseFormat: 'JSON',
			requestType: 'json' as const,
			dataSchema: z.object({ id: z.number() }),
			serverFunction: deleteTable,
		},
	],
};

export default TableCollection;
