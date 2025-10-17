import { Search, X } from 'lucide-react';

interface CollectionSearchProps {
	searchTerm: string;
	onSearchChange: (term: string) => void;
}

export function CollectionSearch({
	searchTerm,
	onSearchChange,
}: CollectionSearchProps) {
	return (
		<div className="w-full px-4">
			<div className="relative">
				<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#8e8e93] pointer-events-none" />
				<input
					type="text"
					placeholder="Search functions..."
					value={searchTerm}
					onChange={(e) => onSearchChange(e.target.value)}
					className="w-full h-8 pl-9 pr-10 text-sm bg-[#2c2c2c] border border-[#404040] rounded-md text-white placeholder:text-[#8e8e93] focus:outline-none focus:ring-1 focus:ring-[#0066cc] focus:border-[#0066cc] transition-colors"
				/>

				{searchTerm && (
					<button
						type="button"
						onClick={() => onSearchChange('')}
						className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 flex items-center justify-center rounded hover:bg-[#404040] text-[#8e8e93] hover:text-white transition-colors"
					>
						<X className="h-3 w-3" />
					</button>
				)}
			</div>
		</div>
	);
}
