import { useState } from 'react';
import type { CollectionItem } from './collections';
import { CollectionPanel } from './components/collections/collection-panel';
import { DetailPanel } from './components/detail/detail-panel';
import { HorizontalResizablePanels } from './components/resizable-panels';

export function TanstackServerFnTester() {
	const [selectedItem, setSelectedItem] = useState<CollectionItem | null>(null);

	const handleItemSelect = (item: CollectionItem) => {
		setSelectedItem(item);
	};

	return (
		<div className="w-full h-full overflow-hidden">
			<HorizontalResizablePanels
				leftPanel={
					<CollectionPanel
						selectedItem={selectedItem}
						onItemSelect={handleItemSelect}
					/>
				}
				rightPanel={<DetailPanel selectedItem={selectedItem} />}
				defaultLeftWidth={300}
				minLeftWidth={50}
				maxLeftWidth={600}
			/>
		</div>
	);
}

export default TanstackServerFnTester;
