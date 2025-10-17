import { Copy, Database } from 'lucide-react';
import { IconButton } from '../../icon-button';
import type { ApiResponse } from '../detail-panel';
import { Editor } from '../request/editor/editor';

interface ResponseDetailProps {
	response: ApiResponse;
}

export function ResponseDetail({ response }: ResponseDetailProps) {
	const formatTimestamp = (timestamp?: string) => {
		if (!timestamp) return 'None';
		try {
			return new Date(timestamp).toLocaleString('en-US', {
				month: 'short',
				day: 'numeric',
				hour: '2-digit',
				minute: '2-digit',
			});
		} catch {
			return timestamp;
		}
	};

	const calculateSize = (data: any) => {
		if (!data) return '0 B';
		const str = typeof data === 'string' ? data : JSON.stringify(data);
		const bytes = new Blob([str]).size;

		if (bytes < 1024) return `${bytes} B`;
		if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
		return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
	};

	return (
		<div className="h-full flex flex-col bg-[#212121] text-white">
			<div className="p-4">
				<div className="flex items-center justify-between">
					<h3 className="font-semibold text-sm truncate">
						{response.message || 'Response'}
					</h3>
					<div className="flex items-center gap-2">
						<span
							className={`
								inline-flex items-center px-2 py-0.5 rounded text-xs
								${getStatusBadgeClasses(response.statusCode)}
							`}
						>
							{response.statusCode}
						</span>
						<div className="flex items-center gap-1 text-xs text-[#8e8e93]">
							<span className="text-gray-600">•</span>
							<span>{response.duration}ms</span>
							<span className="text-gray-600">•</span>
							<span>{calculateSize(response.data || response.errors)}</span>
							<span className="text-gray-600">•</span>
							<span>{formatTimestamp(response.timestamp)}</span>
						</div>
					</div>
				</div>
			</div>

			<div className="flex-1 overflow-auto">
				<div className="mx-4 h-full">
					{response.errors ? (
						<Output data={response.errors} />
					) : (
						<Output data={response.data} />
					)}
				</div>
			</div>
		</div>
	);
}

interface OutputProps {
	data: any;
}

function Output({ data }: OutputProps) {
	const isEmpty =
		!data || (typeof data === 'object' && Object.keys(data).length === 0);

	const formatValue = (val: any) => {
		if (!val) return '';
		if (typeof val === 'string') return val;
		return JSON.stringify(val, null, 2);
	};

	const copyToClipboard = async () => {
		if (isEmpty) return;

		try {
			await navigator.clipboard.writeText(formatValue(data));
		} catch (err) {
			console.error('Failed to copy to clipboard:', err);
		}
	};

	return (
		<div className="h-full flex flex-col justify-center">
			{isEmpty ? (
				<div className="flex flex-col items-center justify-center py-12 text-[#8e8e93]">
					<Database className="w-12 h-12 mb-4 text-[#8e8e93]" />
					<div className="text-center">
						<p className="text-base font-medium mb-1">No data returned</p>
						<p className="text-sm">
							The request completed successfully but returned empty data
						</p>
					</div>
				</div>
			) : (
				<div className="relative h-full">
					<div className="absolute top-2 right-2 z-10">
						<IconButton
							icon={Copy}
							onClick={copyToClipboard}
							title="Copy to clipboard"
						/>
					</div>

					<div className="h-full p-2 overflow-auto">
						<Editor
							value={formatValue(data)}
							readonly={true}
							type="json"
							className="min-h-full"
						/>
					</div>
				</div>
			)}
		</div>
	);
}

function getStatusBadgeClasses(status: number) {
	if (status >= 200 && status < 300) {
		return 'bg-green-500/20 text-green-400 border border-green-500/40';
	}
	if (status >= 400 && status < 500) {
		return 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40';
	}
	if (status >= 500) {
		return 'bg-red-500/20 text-red-400 border border-red-500/40';
	}
	return 'bg-gray-500/20 text-gray-400 border border-gray-500/40';
}
