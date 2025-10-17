import type { ApiResponse } from '../detail-panel';
import { LoadingProgressBar } from '../../loading-progress-bar';
import { ResponseDetail } from './response-detail';

interface ResponsePanelProps {
	response: ApiResponse | null;
	isLoading?: boolean;
}

export function ResponsePanel({ response, isLoading }: ResponsePanelProps) {
	if (!response) {
		return (
			<div className="relative h-full bg-[#212121]">
				<LoadingProgressBar isLoading={!!isLoading} />
				<div className="flex items-center justify-center h-full">
					<p className="text-[#8e8e93]">Execute a request to see the response</p>
				</div>
			</div>
		);
	}

	return (
		<div className="relative h-full bg-[#212121]">
			<LoadingProgressBar isLoading={!!isLoading} />

			{isLoading && (
				<div className="absolute inset-0 bg-black/20 backdrop-blur-[0.5px] z-10 transition-opacity duration-200" />
			)}

			<div
				className={`h-full transition-opacity duration-200 ${isLoading ? 'opacity-60' : 'opacity-100'}`}
			>
				<ResponseDetail response={response} />
			</div>
		</div>
	);
}
