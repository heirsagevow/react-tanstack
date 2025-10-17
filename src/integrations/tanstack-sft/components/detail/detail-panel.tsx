import { Globe, Zap } from 'lucide-react';
import { useState } from 'react';
import type { CollectionItem } from '../../collections';
import { VerticalResizablePanels } from '../resizable-panels';
import { RequestPanel } from './request/request-panel';
import { ResponsePanel } from './response/response-panel';

export interface ApiResponse {
	statusCode: number;
	data?: any;
	message?: string;
	errors?: any;
	duration: number;
	timestamp: string;
}

interface DetailPanelProps {
	selectedItem: CollectionItem | null;
}

export function DetailPanel({ selectedItem }: DetailPanelProps) {
	const [isLoading, setIsLoading] = useState(false);
	const [response, setResponse] = useState<ApiResponse | null>(null);

	if (!selectedItem)
		return (
			<div className="h-full w-full flex flex-col items-center justify-center bg-[#212121] text-white">
				<div className="flex flex-col items-center text-center max-w-sm mx-auto">
					<div className="relative mb-6">
						<div className="w-24 h-24 rounded-full bg-[#2c2c2c] flex items-center justify-center">
							<Globe className="h-12 w-12 text-[#8e8e93]" />
						</div>
						<div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#404040] flex items-center justify-center">
							<Zap className="h-3 w-3 text-[#8e8e93]" />
						</div>
					</div>

					<h1 className="text-xl font-bold text-white mb-3">
						Server Function Tester
					</h1>

					<p className="text-[#8e8e93] text-center leading-relaxed">
						Select a server function from the collection panel to start testing
					</p>
				</div>
			</div>
		);

	return (
		<div className="h-full w-full flex flex-col bg-[#212121] text-white">
			<VerticalResizablePanels
				defaultTopHeight={400}
				minTopHeight={200}
				maxTopHeight={900}
				topPanel={
					<RequestPanel
						item={selectedItem}
						isLoading={isLoading}
						onResponse={setResponse}
						onLoadingChange={setIsLoading}
					/>
				}
				bottomPanel={<ResponsePanel isLoading={isLoading} response={response} />}
			/>
		</div>
	);
}
