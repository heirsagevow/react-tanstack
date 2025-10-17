import { useState } from 'react';
import type { CollectionItem } from '../../collections';
import { CollectionHeader } from './collection-header';
import { CollectionSearch } from './collection-search';
import { CollectionTree } from './collection-tree';

interface CollectionPanelProps {
	selectedItem: CollectionItem | null;
	onItemSelect: (item: CollectionItem) => void;
}

export function CollectionPanel({
	selectedItem,
	onItemSelect,
}: CollectionPanelProps) {
	const [searchTerm, setSearchTerm] = useState('');

	return (
		<div className="h-full w-full flex flex-col bg-[#262626] text-white">
			<CollectionHeader selectedItem={selectedItem} />
			<CollectionSearch searchTerm={searchTerm} onSearchChange={setSearchTerm} />
			<CollectionTree
				selectedItem={selectedItem}
				onItemSelect={onItemSelect}
				searchTerm={searchTerm}
			/>
		</div>
	);
}
