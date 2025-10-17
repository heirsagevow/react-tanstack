import { Monitor } from 'lucide-react';
import type { CollectionItem } from '../../collections';

interface CollectionHeaderProps {
	selectedItem: CollectionItem | null;
}

export function CollectionHeader({ selectedItem }: CollectionHeaderProps) {
	return (
		<div className="w-full flex items-center gap-2 p-4">
			<Monitor className="h-5 w-5 text-[#8e8e93]" />
			<div className="flex-1">
				<h2 className="font-semibold text-sm tracking-tight">
					{selectedItem ? selectedItem.name : 'Collections'}
				</h2>
			</div>
		</div>
	);
}
