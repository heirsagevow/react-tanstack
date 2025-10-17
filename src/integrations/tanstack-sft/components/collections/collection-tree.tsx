import {
	ChevronDown,
	ChevronRight,
	FileText,
	Folder,
	FolderOpen,
} from 'lucide-react';
import { useState } from 'react';
import {
	type Collection,
	type CollectionItem,
	getCollectionHierarchy,
} from '../../collections';

interface CollectionTreeProps {
	selectedItem: CollectionItem | null;
	onItemSelect: (item: CollectionItem) => void;
	searchTerm: string;
}

interface CollectionTreeNodeProps {
	collection: Collection & { children?: Collection[] };
	selectedItem: CollectionItem | null;
	onItemSelect: (item: CollectionItem) => void;
	searchTerm?: string;
	level?: number;
}

interface FunctionItemProps {
	item: CollectionItem;
	isSelected: boolean;
	onSelect: (item: CollectionItem) => void;
	searchTerm?: string;
	level?: number;
}

const highlightText = (text: string, searchTerm: string) => {
	if (!searchTerm) return text;

	const regex = new RegExp(`(${searchTerm})`, 'gi');
	const parts = text.split(regex);

	return parts.map((part, index) => {
		const isMatch = regex.test(part);
		const keyId = `${isMatch ? 'match' : 'text'}-${index}`;

		return isMatch ? (
			<mark key={keyId} className="bg-[#ffd60a]/20 text-[#ffd60a] px-0.5 rounded">
				{part}
			</mark>
		) : (
			part
		);
	});
};

const matchesSearch = (item: CollectionItem, searchTerm: string): boolean => {
	if (!searchTerm) return true;
	const term = searchTerm.toLowerCase();
	return (
		item.name.toLowerCase().includes(term) ||
		(item.description?.toLowerCase().includes(term) ?? false)
	);
};

const hasMatchingItems = (
	collection: Collection & { children?: Collection[] },
	searchTerm: string,
): boolean => {
	if (!searchTerm) return true;

	const hasDirectMatches =
		collection.items?.some((item) => matchesSearch(item, searchTerm)) ?? false;

	const hasChildMatches =
		collection.children?.some((child) => hasMatchingItems(child, searchTerm)) ??
		false;

	return hasDirectMatches || hasChildMatches;
};

function FunctionItem({
	item,
	isSelected,
	onSelect,
	searchTerm,
	level = 0,
}: FunctionItemProps) {
	const paddingLeft = `${(level + 1) * 20}px`;

	const baseClasses =
		'w-full flex justify-start items-center p-2 text-left text-white transition-colors rounded-md';
	const selectedClasses = isSelected
		? 'bg-[#0066cc]/20 hover:bg-[#0066cc]/30'
		: 'hover:bg-[#2c2c2c] hover:text-white';

	return (
		<div style={{ paddingLeft }}>
			<button
				type="button"
				onClick={() => onSelect(item)}
				className={`${baseClasses} ${selectedClasses}`}
			>
				<div className="flex items-center gap-2 min-w-0 flex-1">
					<FileText className="h-4 w-4 text-[#8e8e93] flex-shrink-0" />

					<div className="flex items-center gap-2 min-w-0 flex-1">
						<span className="text-sm font-medium truncate">
							{highlightText(item.name, searchTerm || '')}
						</span>
					</div>
				</div>
			</button>
		</div>
	);
}

function CollectionTreeNode({
	collection,
	selectedItem,
	onItemSelect,
	searchTerm,
	level = 0,
}: CollectionTreeNodeProps) {
	const [isExpanded, setIsExpanded] = useState(false);
	const paddingLeft = `${level * 20}px`;

	const hasChildren = collection.children && collection.children.length > 0;
	const hasItems = collection.items && collection.items.length > 0;

	const filteredItems = hasItems
		? collection.items.filter((item) => matchesSearch(item, searchTerm || ''))
		: [];

	const filteredChildren = hasChildren
		? collection.children!.filter((child) =>
				hasMatchingItems(child, searchTerm || ''),
			)
		: [];

	// Don't render this collection if no matches found during search
	if (
		searchTerm &&
		filteredItems.length === 0 &&
		filteredChildren.length === 0
	) {
		return null;
	}

	// Auto-expand when there's a search term and collection has matches
	const shouldExpand = searchTerm
		? filteredItems.length > 0 || filteredChildren.length > 0
		: isExpanded;

	return (
		<div className="space-y-1">
			<div style={{ paddingLeft }}>
				<button
					type="button"
					onClick={() => setIsExpanded(!isExpanded)}
					className="w-full flex justify-start items-center h-auto text-sm font-medium hover:bg-[#2c2c2c] hover:text-white transition-colors rounded-md p-2 text-white"
				>
					<div className="flex items-center gap-2">
						{filteredChildren.length > 0 || filteredItems.length > 0 ? (
							shouldExpand ? (
								<ChevronDown className="h-3 w-3 text-[#8e8e93]" />
							) : (
								<ChevronRight className="h-3 w-3 text-[#8e8e93]" />
							)
						) : null}
						{shouldExpand ? (
							<FolderOpen className="h-4 w-4 text-[#8e8e93]" />
						) : (
							<Folder className="h-4 w-4 text-[#8e8e93]" />
						)}
						<span>{collection.name}</span>
					</div>
				</button>
			</div>

			{shouldExpand && (
				<div className="space-y-1">
					{filteredItems.map((item, index) => (
						<FunctionItem
							key={`${collection.name}-item-${index}`}
							item={item}
							isSelected={selectedItem === item}
							onSelect={onItemSelect}
							searchTerm={searchTerm}
							level={level}
						/>
					))}

					{filteredChildren.map((child, index) => (
						<CollectionTreeNode
							key={`${collection.name}-child-${index}`}
							collection={child}
							selectedItem={selectedItem}
							onItemSelect={onItemSelect}
							searchTerm={searchTerm}
							level={level + 1}
						/>
					))}
				</div>
			)}
		</div>
	);
}

export function CollectionTree({
	selectedItem,
	onItemSelect,
	searchTerm,
}: CollectionTreeProps) {
	const hierarchy = getCollectionHierarchy();

	return (
		<div className="w-full flex-1 px-4 py-2 overflow-y-auto overflow-x-hidden">
			{hierarchy.map((collection) => (
				<CollectionTreeNode
					key={collection.name}
					collection={collection}
					selectedItem={selectedItem}
					onItemSelect={onItemSelect}
					searchTerm={searchTerm}
					level={0}
				/>
			))}
		</div>
	);
}
