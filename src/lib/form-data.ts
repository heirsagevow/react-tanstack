import { z } from 'zod';

type StructuredPath = string;

export function objectToFormData<T extends z.ZodTypeAny>(
	obj: z.infer<T>,
	schema: T,
): FormData {
	const formData = new FormData();

	function process(value: any, path: StructuredPath, fieldSchema: z.ZodTypeAny) {
		if (value === undefined) return formData.append(path, '');
		if (value === null) return formData.append(path, 'null');
		if (value instanceof File) return formData.append(path, value);

		if (Array.isArray(value) && value.length === 0) {
			formData.append(path, JSON.stringify([]));
			return;
		}

		const unwrapped = unwrapSchema(fieldSchema);

		if (unwrapped instanceof z.ZodArray) {
			const elementSchema = unwrapped.element;

			const isComplex =
				elementSchema instanceof z.ZodObject ||
				elementSchema instanceof z.ZodArray ||
				value.some((v: any) => typeof v === 'object' && !(v instanceof File));

			if (isComplex) {
				value.forEach((item: any, idx: number) => {
					process(item, `${path}[${idx}]`, elementSchema);
				});
			} else {
				formData.append(path, JSON.stringify(value));
			}
			return;
		}

		if (typeof value === 'object') {
			const shape = getShapeFromSchema(unwrapped);
			for (const [key, val] of Object.entries(value)) {
				const subSchema = shape?.[key] ?? fieldSchema;
				process(val, path ? `${path}.${key}` : key, subSchema);
			}
			return;
		}

		formData.append(path, String(value));
	}

	function unwrapSchema(schema: z.ZodTypeAny): z.ZodTypeAny {
		let current = schema;
		while (
			current instanceof z.ZodOptional ||
			current instanceof z.ZodNullable ||
			current instanceof z.ZodDefault
		) {
			current = current._def.innerType;
		}
		return current;
	}

	function getShapeFromSchema(
		schema: z.ZodTypeAny,
	): Record<string, z.ZodTypeAny> | null {
		const unwrapped = unwrapSchema(schema);
		return unwrapped instanceof z.ZodObject ? unwrapped._def.shape() : null;
	}

	process(obj, '', schema);
	return formData;
}

export function formDataToObject<T extends z.ZodTypeAny>(
	formData: FormData,
	schema: T,
): z.infer<T> {
	const result: Record<string, any> = {};

	const getSchemaInfo = (schema: z.ZodTypeAny) => {
		let current = schema;
		let isOptional = false;
		let isNullable = false;
		let hasDefault = false;
		let defaultValue: any;

		while (true) {
			if (current instanceof z.ZodOptional) {
				isOptional = true;
				current = current._def.innerType;
			} else if (current instanceof z.ZodNullable) {
				isNullable = true;
				current = current._def.innerType;
			} else if (current instanceof z.ZodDefault) {
				hasDefault = true;
				defaultValue = current._def.defaultValue();
				current = current._def.innerType;
			} else break;
		}

		return {
			unwrapped: current,
			isOptional,
			isNullable,
			hasDefault,
			defaultValue,
		};
	};

	const getShapeFromSchema = (
		schema: z.ZodTypeAny,
	): Record<string, z.ZodTypeAny> | null => {
		const { unwrapped } = getSchemaInfo(schema);
		return unwrapped instanceof z.ZodObject ? unwrapped._def.shape() : null;
	};

	const getSchemaByPath = (
		schema: z.ZodTypeAny,
		path: string,
	): z.ZodTypeAny | null => {
		const keys = path.replace(/\[(\d+)\]/g, '.$1').split('.');
		let current: z.ZodTypeAny = schema;

		for (const key of keys) {
			const shape = getShapeFromSchema(current);
			if (shape?.[key]) {
				current = shape[key];
			} else {
				const { unwrapped } = getSchemaInfo(current);
				if (unwrapped instanceof z.ZodArray) {
					current = unwrapped.element;
				} else return null;
			}
		}
		return current;
	};

	const setNested = (path: string, value: any) => {
		const keys = path.replace(/\[(\d+)\]/g, '.$1').split('.');
		let current = result;
		for (let i = 0; i < keys.length - 1; i++) {
			const key = keys[i];
			if (!(key in current)) current[key] = /^\d+$/.test(keys[i + 1]) ? [] : {};
			current = current[key];
		}
		current[keys.at(-1)!] = value;
	};

	const convertValue = (
		value: any,
		schemaInfo: ReturnType<typeof getSchemaInfo>,
	) => {
		const { unwrapped, isNullable } = schemaInfo;

		if (value === 'null') return null;
		if (value instanceof File) return value;

		if (value === '') {
			if (isNullable) return null;
			if (unwrapped instanceof z.ZodString) return '';
			if (unwrapped instanceof z.ZodArray) return [];
			if (unwrapped instanceof z.ZodNumber) return 0;
			if (unwrapped instanceof z.ZodBoolean) return false;
			return '';
		}

		if (unwrapped instanceof z.ZodNumber)
			return Number.isNaN(+value) ? 0 : +value;
		if (unwrapped instanceof z.ZodBoolean)
			return value === 'true' || value === 'on' || value === '1';
		if (unwrapped instanceof z.ZodArray) {
			try {
				const parsed = JSON.parse(value);
				return Array.isArray(parsed) ? parsed : [];
			} catch {
				return [];
			}
		}

		return value;
	};

	for (const [key, raw] of formData.entries()) {
		const schemaForField = getSchemaByPath(schema, key);
		const schemaInfo = schemaForField ? getSchemaInfo(schemaForField) : null;

		const converted = schemaInfo
			? convertValue(raw, schemaInfo)
			: (() => {
					try {
						return JSON.parse(raw as string);
					} catch {
						if (raw === 'null') return null;
						if (raw === 'true') return true;
						if (raw === 'false') return false;
						if (!Number.isNaN(Number(raw)) && raw !== '') return Number(raw);
						return raw;
					}
				})();

		setNested(key, converted);
	}

	const objectKeysAreNumeric = (obj: any) =>
		obj &&
		typeof obj === 'object' &&
		!Array.isArray(obj) &&
		Object.keys(obj).length > 0 &&
		Object.keys(obj).every((k) => !Number.isNaN(+k));

	const convertNumericObjectToArray = (obj: any): any => {
		if (objectKeysAreNumeric(obj)) {
			return Object.keys(obj)
				.sort((a, b) => +a - +b)
				.map((k) => convertNumericObjectToArray(obj[k]));
		}
		if (typeof obj === 'object' && obj !== null && !(obj instanceof File)) {
			for (const k in obj) obj[k] = convertNumericObjectToArray(obj[k]);
		}
		return obj;
	};

	const getValueByPath = (obj: any, path: string): any =>
		path
			.replace(/\[(\d+)\]/g, '.$1')
			.split('.')
			.reduce((acc, key) => acc?.[key] ?? undefined, obj);

	const fillMissingFields = (currentSchema: z.ZodTypeAny, currentPath = '') => {
		const shape = getShapeFromSchema(currentSchema);
		if (!shape) return;

		for (const [key, fieldSchema] of Object.entries(shape)) {
			const fieldPath = currentPath ? `${currentPath}.${key}` : key;
			const currentValue = getValueByPath(result, fieldPath);
			if (currentValue !== undefined) {
				const { unwrapped } = getSchemaInfo(fieldSchema);
				if (unwrapped instanceof z.ZodObject)
					fillMissingFields(unwrapped, fieldPath);
				continue;
			}

			const info = getSchemaInfo(fieldSchema);
			if (info.hasDefault) setNested(fieldPath, info.defaultValue);
			else if (info.isOptional) continue;
			else if (info.isNullable) setNested(fieldPath, null);
			else if (info.unwrapped instanceof z.ZodArray) setNested(fieldPath, []);
			else if (info.unwrapped instanceof z.ZodString) setNested(fieldPath, '');
			else if (info.unwrapped instanceof z.ZodNumber) setNested(fieldPath, 0);
			else if (info.unwrapped instanceof z.ZodBoolean) setNested(fieldPath, false);
			else if (info.unwrapped instanceof z.ZodObject) {
				setNested(fieldPath, {});
				fillMissingFields(info.unwrapped, fieldPath);
			}
		}
	};

	fillMissingFields(schema);

	return convertNumericObjectToArray(result) as z.infer<T>;
}
