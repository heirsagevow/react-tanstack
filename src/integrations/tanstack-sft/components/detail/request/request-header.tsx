import { Shield, ShieldCheck } from 'lucide-react';
import type { CollectionItem } from '../../../collections';
import { LocaleButton } from '../../locale-button';

interface RequestHeaderProps {
	item: CollectionItem | null;
	isLoading: boolean;
	onExecute?: () => void;
	onCancel?: () => void;
}

export function RequestHeader({
	item,
	isLoading,
	onExecute,
	onCancel,
}: RequestHeaderProps) {
	if (!item) return null;

	const actionButtonClasses =
		'h-8 w-16 text-sm font-medium rounded-md transition-all duration-300 ease-in-out flex items-center justify-center';
	const executeClasses = 'bg-[#0066cc] hover:bg-[#0051a3] text-white';
	const cancelClasses =
		'bg-transparent hover:bg-[#404040] text-[#8e8e93] hover:text-white';

	return (
		<div className="flex items-center gap-4 p-4">
			<div className="flex-shrink-0">
				<div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#404040]/30 to-[#404040]/10 flex items-center justify-center">
					{item.requiresAuth ? (
						<ShieldCheck className="h-4 w-4 text-[#10b981]" />
					) : (
						<Shield className="h-4 w-4 text-[#8e8e93]" />
					)}
				</div>
			</div>

			<div className="flex-1 min-w-0">
				<h2 className="font-semibold text-white truncate text-base leading-6">
					{item.name}
				</h2>
				{item.description && (
					<p className="text-sm text-[#9ca3af] mt-0.5 line-clamp-2 leading-5">
						{item.description}
					</p>
				)}
			</div>

			<div className="flex items-center flex-shrink-0">
				<LocaleButton />
				<div className="h-6 w-[2px] bg-[#8e8e93]/50 mr-3" />
				<button
					type="button"
					onClick={isLoading ? onCancel : onExecute}
					className={`${actionButtonClasses} ${isLoading ? cancelClasses : executeClasses}`}
				>
					{isLoading ? 'Cancel' : 'Test'}
				</button>
			</div>
		</div>
	);
}
