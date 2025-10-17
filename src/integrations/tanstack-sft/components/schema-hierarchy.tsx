import {
	Calendar,
	CheckCircle,
	ChevronDown,
	ChevronRight,
	FileText,
	Folder,
	Globe,
	Hash,
	HelpCircle,
	Image,
	Info,
	Key,
	Mail,
	Minus,
	Package,
} from 'lucide-react';
import { useState } from 'react';
import zodToJsonSchema from 'zod-to-json-schema';

interface SchemaHierarchyProps {
	dataSchema: any;
}

interface SchemaNodeProps {
	name: string;
	schema: any;
	level: number;
	isRoot?: boolean;
}

interface SchemaDetails {
	type: string;
	description?: string;
	examples?: any;
}

const getTypeIcon = (type: string) => {
	const typeStr = type.toLowerCase();

	if (typeStr.includes(' | ')) {
		const mainType = typeStr.split(' | ')[0];
		return getTypeIcon(mainType);
	}

	if (typeStr.endsWith('[]')) {
		return <Package className="h-2.5 w-2.5" />;
	}

	switch (typeStr) {
		case 'string':
			return <FileText className="h-2.5 w-2.5" />;
		case 'number':
		case 'integer':
			return <Hash className="h-2.5 w-2.5" />;
		case 'boolean':
			return <CheckCircle className="h-2.5 w-2.5" />;
		case 'file':
			return <Image className="h-2.5 w-2.5" />;
		case 'array':
			return <Package className="h-2.5 w-2.5" />;
		case 'object':
		case 'object (merged)':
			return <Folder className="h-2.5 w-2.5" />;
		case 'email':
			return <Mail className="h-2.5 w-2.5" />;
		case 'url':
			return <Globe className="h-2.5 w-2.5" />;
		case 'date':
		case 'datetime':
			return <Calendar className="h-2.5 w-2.5" />;
		case 'password':
			return <Key className="h-2.5 w-2.5" />;
		case 'null':
			return <Minus className="h-2.5 w-2.5" />;
		case 'any':
			return <HelpCircle className="h-2.5 w-2.5" />;
		default:
			if (typeStr.startsWith('enum')) {
				return <CheckCircle className="h-2.5 w-2.5" />;
			}
			return <Info className="h-2.5 w-2.5" />;
	}
};

const getTypeColor = (type: string): string => {
	const typeStr = type.toLowerCase();

	if (typeStr.includes(' | ')) {
		const mainType = typeStr.split(' | ')[0];
		return getTypeColor(mainType);
	}

	if (typeStr.endsWith('[]')) {
		return 'text-cyan-400 bg-cyan-900/20 border-cyan-700/30';
	}

	switch (typeStr) {
		case 'string':
			return 'text-blue-400 bg-blue-900/20 border-blue-700/30';
		case 'number':
		case 'integer':
			return 'text-green-400 bg-green-900/20 border-green-700/30';
		case 'boolean':
			return 'text-purple-400 bg-purple-900/20 border-purple-700/30';
		case 'file':
			return 'text-orange-400 bg-orange-900/20 border-orange-700/30';
		case 'array':
			return 'text-cyan-400 bg-cyan-900/20 border-cyan-700/30';
		case 'object':
		case 'object (merged)':
			return 'text-yellow-400 bg-yellow-900/20 border-yellow-700/30';
		case 'null':
			return 'text-gray-500 bg-gray-800/20 border-gray-600/30';
		case 'any':
			return 'text-pink-400 bg-pink-900/20 border-pink-700/30';
		default:
			if (typeStr.startsWith('enum')) {
				return 'text-indigo-400 bg-indigo-900/20 border-indigo-700/30';
			}
			return 'text-gray-400 bg-gray-900/20 border-gray-700/30';
	}
};

const processUnionTypes = (anyOfSchema: any[]): string => {
	const types = anyOfSchema
		.map((s: any) => {
			if (s.type === null || s.type === 'null') return 'null';
			if (s.instanceof === 'File' || s.type === 'File') return 'file';
			if (s.type === 'array' && s.items) {
				const itemType = getSchemaDetails(s.items).type;
				return `${itemType}[]`;
			}
			return s.type || 'any';
		})
		.filter((t: any) => t !== 'undefined' && t !== undefined)
		.filter(Boolean);

	return types.length > 0 ? types.join(' | ') : 'any';
};

const processArrayTypes = (typeArray: string[]): string => {
	const types = typeArray
		.filter((t: any) => t !== undefined && t !== 'undefined')
		.map((t: any) => String(t));
	return types.join(' | ');
};

const getSchemaDetails = (schema: any): SchemaDetails => {
	let type = 'unknown';

	if (schema.instanceof === 'File' || schema.type === 'File') {
		type = 'file';
	} else if (Array.isArray(schema.type)) {
		type = processArrayTypes(schema.type);
	} else if (schema.anyOf) {
		type = processUnionTypes(schema.anyOf);
	} else if (schema.oneOf) {
		type = processUnionTypes(schema.oneOf);
	} else if (schema.allOf) {
		type = 'object (merged)';
	} else if (schema.type === 'array') {
		if (schema.items) {
			const itemDetails = getSchemaDetails(schema.items);
			type = `${itemDetails.type}[]`;
		} else {
			type = 'array';
		}
	} else if (schema.enum) {
		type = `enum (${schema.enum.length} options)`;
	} else if (schema.format) {
		type = schema.format;
	} else {
		type = schema.type || 'unknown';
	}

	return {
		type,
		description: schema.description || schema.title,
		examples: schema.examples,
	};
};

const hasSchemaChildren = (schema: any): boolean => {
	return !!(
		schema.properties ||
		(schema.type === 'array' &&
			schema.items &&
			(schema.items.properties ||
				schema.items.type === 'object' ||
				schema.items.anyOf ||
				schema.items.oneOf ||
				schema.items.allOf)) ||
		schema.anyOf?.some(
			(s: any) =>
				s.type === 'array' &&
				s.items &&
				(s.items.properties ||
					s.items.type === 'object' ||
					s.items.anyOf ||
					s.items.oneOf ||
					s.items.allOf),
		) ||
		schema.anyOf?.some((s: any) => s.properties) ||
		schema.oneOf?.some((s: any) => s.properties) ||
		schema.allOf?.some((s: any) => s.properties)
	);
};

const renderDirectProperties = (schema: any, level: number) => {
	if (!schema.properties) return null;

	return Object.entries(schema.properties).map(
		([propName, propSchema]: [string, any]) => (
			<SchemaNode
				key={propName}
				name={propName}
				schema={propSchema}
				level={level + 1}
			/>
		),
	);
};

const renderArrayItems = (schema: any, level: number, name: string) => {
	if (!(schema.type === 'array' && schema.items)) return null;

	return (
		<div
			className={`${level > 0 ? 'ml-2' : ''} border-l border-gray-700/50 pl-2 space-y-0.5`}
		>
			{schema.items.properties && (
				<div className="space-y-0.5">
					{Object.entries(schema.items.properties).map(
						([propName, propSchema]: [string, any]) => (
							<SchemaNode
								key={`item-${propName}`}
								name={propName}
								schema={propSchema}
								level={level + 1}
							/>
						),
					)}
				</div>
			)}

			{schema.items.anyOf &&
				renderUnionTypes(
					schema.items.anyOf,
					level,
					name,
					'item-anyof',
					'Union types:',
				)}
			{schema.items.oneOf &&
				renderUnionTypes(
					schema.items.oneOf,
					level,
					name,
					'item-oneof',
					'Exclusive types:',
				)}
		</div>
	);
};

const renderNullableArrays = (schema: any, level: number, name: string) => {
	if (!schema.anyOf) return null;

	const arraySchema = schema.anyOf.find(
		(s: any) => s.type === 'array' && s.items,
	);
	if (
		!arraySchema?.items ||
		!(
			arraySchema.items.properties ||
			arraySchema.items.type === 'object' ||
			arraySchema.items.anyOf ||
			arraySchema.items.oneOf ||
			arraySchema.items.allOf
		)
	)
		return null;

	return (
		<div className={`${level > 0 ? 'ml-2' : ''} pl-2 space-y-0.5`}>
			{arraySchema.items.properties && (
				<div className="space-y-0.5">
					{Object.entries(arraySchema.items.properties).map(
						([propName, propSchema]: [string, any]) => (
							<SchemaNode
								key={`nullable-item-${propName}`}
								name={propName}
								schema={propSchema}
								level={level + 1}
							/>
						),
					)}
				</div>
			)}

			{arraySchema.items.anyOf &&
				renderUnionTypes(
					arraySchema.items.anyOf,
					level,
					name,
					'nullable-item-anyof',
					'Union types:',
				)}
			{arraySchema.items.oneOf &&
				renderUnionTypes(
					arraySchema.items.oneOf,
					level,
					name,
					'nullable-item-oneof',
					'Exclusive types:',
				)}
		</div>
	);
};

const renderUnionTypes = (
	unionSchemas: any[],
	level: number,
	name: string,
	keyPrefix: string,
	label: string,
) => {
	return (
		<div
			className={`${level > 0 ? 'ml-2' : ''} border-l border-gray-700/50 pl-2 space-y-0.5`}
		>
			<div className="text-xs text-gray-500 py-0.5">{label}</div>
			{unionSchemas.map((subSchema: any, index: number) => (
				<SchemaNode
					key={`${name}-${keyPrefix}-${index}-${subSchema.type || 'unknown'}`}
					name={`Option ${index + 1}`}
					schema={subSchema}
					level={level + 1}
				/>
			))}
		</div>
	);
};

const renderSchemaProperties = (schema: any, level: number, name: string) => {
	const directProps = renderDirectProperties(schema, level);
	if (directProps) return directProps;

	const arrayItems = renderArrayItems(schema, level, name);
	if (arrayItems) return arrayItems;

	const nullableArrays = renderNullableArrays(schema, level, name);
	if (nullableArrays) return nullableArrays;

	if (schema.anyOf)
		return renderUnionTypes(schema.anyOf, level, name, 'anyof', 'Union types:');
	if (schema.oneOf)
		return renderUnionTypes(
			schema.oneOf,
			level,
			name,
			'oneof',
			'Exclusive types:',
		);
	if (schema.allOf)
		return renderUnionTypes(
			schema.allOf,
			level,
			name,
			'allof',
			'Merged schemas:',
		);

	return null;
};

const SchemaNode = ({
	name,
	schema,
	level,
	isRoot = false,
}: SchemaNodeProps) => {
	const [isExpanded, setIsExpanded] = useState(false);
	const details = getSchemaDetails(schema);
	const hasChildren = hasSchemaChildren(schema);
	const typeColorClass = getTypeColor(details.type);

	const handleToggle = () => {
		if (hasChildren) {
			setIsExpanded(!isExpanded);
		}
	};

	return (
		<div className={`${isRoot ? '' : 'ml-2'} transition-all duration-200`}>
			<button
				type="button"
				className={`group flex items-center gap-2 py-1 px-2 rounded transition-all duration-200 w-full text-left border border-transparent
			`}
				onClick={handleToggle}
				onKeyDown={(e) => {
					if (e.key === 'Enter' || e.key === ' ') {
						e.preventDefault();
						handleToggle();
					}
				}}
				disabled={!hasChildren}
			>
				<div className="flex-shrink-0">
					{hasChildren ? (
						isExpanded ? (
							<ChevronDown className="h-2.5 w-2.5 text-gray-400 transition-transform duration-200" />
						) : (
							<ChevronRight className="h-2.5 w-2.5 text-gray-400 transition-transform duration-200" />
						)
					) : (
						<div className="w-2 h-2 rounded-full bg-gray-600/30 mt-0.75" />
					)}
				</div>

				<div className="flex-1 min-w-0">
					<div className="flex items-center gap-1.5 flex-wrap">
						<span
							className={`font-medium ${isRoot ? 'text-white text-sm' : 'text-gray-200 text-xs'}`}
						>
							{name}
						</span>
						<span
							className={`inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded border ${typeColorClass}`}
						>
							{getTypeIcon(details.type)}
							{details.type}
						</span>
					</div>

					{details.description && (
						<div className="text-xs text-gray-400 mt-0.5 leading-relaxed">
							{details.description}
						</div>
					)}
				</div>
			</button>

			{isExpanded && hasChildren && (
				<div className="mt-0.5 transition-all duration-200">
					{renderSchemaProperties(schema, level, name)}
				</div>
			)}
		</div>
	);
};

export function SchemaHierarchy({ dataSchema }: SchemaHierarchyProps) {
	if (!dataSchema) return;

	try {
		const jsonSchema = zodToJsonSchema(dataSchema) as any;

		const countProperties = (schema: any): number => {
			let count = 0;
			if (schema.properties) {
				count += Object.keys(schema.properties).length;
				for (const prop of Object.values(schema.properties)) {
					count += countProperties(prop as any);
				}
			}
			if (schema.type === 'array' && schema.items?.properties) {
				count += countProperties(schema.items);
			}
			return count;
		};

		return (
			<div className="space-y-0.5 max-h-[600px] p-1">
				{jsonSchema.properties ? (
					Object.entries(jsonSchema.properties).map(
						([propName, propSchema]: [string, any]) => (
							<SchemaNode
								key={propName}
								name={propName}
								schema={propSchema}
								level={0}
								isRoot={true}
							/>
						),
					)
				) : (
					<SchemaNode name="root" schema={jsonSchema} level={0} isRoot={true} />
				)}
			</div>
		);
	} catch (error) {
		return;
	}
}
