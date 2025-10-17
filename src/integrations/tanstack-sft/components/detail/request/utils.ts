import { t } from '@/integrations/translate';
import type { ZodError } from 'zod';
import zodToJsonSchema from 'zod-to-json-schema';
import type { ApiResponse } from '../detail-panel';
import type { AttachedFile } from './file/file-attachment-manager';

export async function processFileReferences(
	data: any,
	attachedFiles: AttachedFile[],
): Promise<any> {
	if (typeof data === 'string' && data.startsWith('@file:')) {
		const filename = data.replace('@file:', '');

		if (!filename.trim()) {
			throw new Error('File reference cannot be empty');
		}

		const attachedFile = attachedFiles.find((file) => file.name === filename);

		if (!attachedFile) {
			throw new Error(
				`File not found: ${filename}. Please attach the file first.`,
			);
		}

		return attachedFile.file;
	}

	if (Array.isArray(data)) {
		return Promise.all(
			data.map((item) => processFileReferences(item, attachedFiles)),
		);
	}

	if (typeof data === 'object' && data !== null) {
		const processed: any = {};
		for (const [key, value] of Object.entries(data)) {
			processed[key] = await processFileReferences(value, attachedFiles);
		}
		return processed;
	}

	return data;
}

export function processDate(data: any): any {
	// Handle date string conversion
	if (typeof data === 'string' && isDateString(data)) {
		const parsedDate = parseDate(data);
		if (parsedDate) {
			return parsedDate;
		}
	}

	if (Array.isArray(data)) {
		return data.map((item) => processDate(item));
	}

	// Only process plain objects, skip File objects and other special objects
	if (typeof data === 'object' && data !== null && data.constructor === Object) {
		const processed: any = {};
		for (const [key, value] of Object.entries(data)) {
			processed[key] = processDate(value);
		}
		return processed;
	}

	// Return everything else as-is (including File objects, Date objects, etc.)
	return data;
}

function isDateString(value: string): boolean {
	// Check for common date formats
	const datePatterns = [
		/^\d{2}-\d{2}-\d{4}$/, // dd-mm-yyyy like 07-10-2002
		/^\d{4}-\d{2}-\d{2}$/, // yyyy-mm-dd like 2002-10-07
		/^\d{2}\/\d{2}\/\d{4}$/, // dd/mm/yyyy like 07/10/2002
		/^\d{4}\/\d{2}\/\d{2}$/, // yyyy/mm/dd like 2002/10/07
		/^\d{2}\.\d{2}\.\d{4}$/, // dd.mm.yyyy like 07.10.2002
		/^\d{4}\.\d{2}\.\d{2}$/, // yyyy.mm.dd like 2002.10.07
	];

	return datePatterns.some((pattern) => pattern.test(value));
}

function parseDate(dateString: string): Date | null {
	try {
		// Handle dd-mm-yyyy format
		if (/^\d{2}-\d{2}-\d{4}$/.test(dateString)) {
			const [day, month, year] = dateString.split('-');
			return new Date(
				Number.parseInt(year),
				Number.parseInt(month) - 1,
				Number.parseInt(day),
			);
		}

		// Handle yyyy-mm-dd format
		if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
			return new Date(dateString);
		}

		// Handle dd/mm/yyyy format
		if (/^\d{2}\/\d{2}\/\d{4}$/.test(dateString)) {
			const [day, month, year] = dateString.split('/');
			return new Date(
				Number.parseInt(year),
				Number.parseInt(month) - 1,
				Number.parseInt(day),
			);
		}

		// Handle yyyy/mm/dd format
		if (/^\d{4}\/\d{2}\/\d{2}$/.test(dateString)) {
			const [year, month, day] = dateString.split('/');
			return new Date(
				Number.parseInt(year),
				Number.parseInt(month) - 1,
				Number.parseInt(day),
			);
		}

		// Handle dd.mm.yyyy format
		if (/^\d{2}\.\d{2}\.\d{4}$/.test(dateString)) {
			const [day, month, year] = dateString.split('.');
			return new Date(
				Number.parseInt(year),
				Number.parseInt(month) - 1,
				Number.parseInt(day),
			);
		}

		// Handle yyyy.mm.dd format
		if (/^\d{4}\.\d{2}\.\d{2}$/.test(dateString)) {
			const [year, month, day] = dateString.split('.');
			return new Date(
				Number.parseInt(year),
				Number.parseInt(month) - 1,
				Number.parseInt(day),
			);
		}

		return null;
	} catch {
		return null;
	}
}

export function generateJsonFromZodSchema(dataSchema: any): string {
	if (!dataSchema) {
		return '{}';
	}

	const jsonSchema = zodToJsonSchema(dataSchema);

	const generateDefaultValue = (schema: any): any => {
		if (schema.type === null) return null;

		if (schema.anyOf) {
			const nonNullType = schema.anyOf.find(
				(type: any) => type.type !== null && type.type !== 'undefined',
			);
			if (nonNullType) {
				return generateDefaultValue(nonNullType);
			}
			const hasNull = schema.anyOf.some((type: any) => type.type === null);
			if (hasNull) return null;
			return undefined;
		}

		if (schema.oneOf) {
			const firstType = schema.oneOf[0];
			if (firstType) {
				return generateDefaultValue(firstType);
			}
		}

		if (schema.allOf) {
			let result = {};
			for (const subSchema of schema.allOf) {
				const subResult = generateDefaultValue(subSchema);
				if (typeof subResult === 'object' && subResult !== null) {
					result = { ...result, ...subResult };
				}
			}
			return result;
		}

		switch (schema.type) {
			case 'string':
				if (schema.enum && schema.enum.length > 0) {
					return schema.enum[0];
				}
				return schema.default ?? '';
			case 'number':
			case 'integer':
				return schema.default ?? 0;
			case 'boolean':
				return schema.default ?? false;
			case 'array':
				return [];
			case 'object':
				if (schema.properties) {
					const obj: Record<string, any> = {};
					for (const [key, propSchema] of Object.entries(schema.properties)) {
						obj[key] = generateDefaultValue(propSchema);
					}
					return obj;
				}
				return {};
			default:
				if (schema.default !== undefined) {
					return schema.default;
				}
				if (schema.nullable) return null;
				return null;
		}
	};

	const defaultData = generateDefaultValue(jsonSchema);
	return JSON.stringify(defaultData, null, 2);
}

function createApiResponse(
	statusCode: number,
	duration: number,
	data?: any,
	message?: string,
	errors?: any,
): ApiResponse {
	return {
		statusCode,
		duration,
		timestamp: new Date().toISOString(),
		...(data !== undefined && { data }),
		...(message && { message }),
		...(errors !== undefined && { errors }),
	};
}

export function createSuccessResponse(
	data: any,
	duration: number,
): ApiResponse {
	return createApiResponse(200, duration, data, t.m_success());
}

export function createValidationErrorResponse(
	zodError: ZodError,
	duration: number,
): ApiResponse {
	const errors = zodError.errors.map((err) => ({
		message: err.message,
		path: getErrorPath(err.path) || '',
	}));
	return createApiResponse(400, duration, undefined, 'Validation Error', errors);
}

export function createServerErrorResponse(
	error: any,
	duration: number,
): ApiResponse {
	if (error.statusCode) {
		return createApiResponse(
			error.statusCode,
			duration,
			undefined,
			error.message,
			error.errors,
		);
	}
	return createApiResponse(
		500,
		duration,
		undefined,
		'An unexpected error occurred',
		String(error),
	);
}

function getErrorPath(path: any) {
	return path
		.join('.')
		.replace(/\.(\d+)\./g, '[$1].')
		.replace(/\.(\d+)$/, '[$1]');
}
