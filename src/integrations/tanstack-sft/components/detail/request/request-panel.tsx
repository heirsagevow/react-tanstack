import { objectToFormData } from '@/lib/form-data';
import { useServerFn } from '@tanstack/react-start';
import { useCallback, useRef, useState } from 'react';
import { ZodError } from 'zod';
import type { CollectionItem } from '../../../collections';
import type { ApiResponse } from '../detail-panel';
import type { AttachedFile } from './file/file-attachment-manager';
import { RequestBody } from './request-body';
import { RequestHeader } from './request-header';
import {
	createServerErrorResponse,
	createSuccessResponse,
	createValidationErrorResponse,
	processDate,
	processFileReferences,
} from './utils';

interface RequestPanelProps {
	item: CollectionItem;
	isLoading: boolean;
	onResponse: (response: ApiResponse) => void;
	onLoadingChange: (loading: boolean) => void;
}

export function RequestPanel({
	item,
	isLoading,
	onResponse,
	onLoadingChange,
}: RequestPanelProps) {
	const [jsonPayload, setJsonPayload] = useState('{}');
	const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
	const abortControllerRef = useRef<AbortController | null>(null);
	const serverFn = useServerFn(item.serverFunction);

	const executeRequest = useCallback(
		async (payload: string) => {
			const startTime = performance.now();
			const abortController = new AbortController();
			abortControllerRef.current = abortController;

			try {
				onLoadingChange(true);
				let requestData = null;

				if (item.dataSchema && payload) {
					const parsedPayload = JSON.parse(payload);

					const fileProcessedData = await processFileReferences(
						parsedPayload,
						attachedFiles,
					);
					const dateProcessedData = processDate(fileProcessedData);

					if (item.requestType === 'form-data') {
						requestData = objectToFormData(dateProcessedData, item.dataSchema);
					} else {
						requestData = item.dataSchema.parse(dateProcessedData);
					}
				}

				const response = item.dataSchema
					? await serverFn({ data: requestData })
					: await serverFn();

				if (!abortController.signal.aborted) {
					const duration = Math.round(performance.now() - startTime);
					onResponse(createSuccessResponse(response, duration));
				}
			} catch (error: any) {
				if (abortController.signal.aborted) {
					return;
				}

				const duration = Math.round(performance.now() - startTime);

				if (error instanceof ZodError) {
					onResponse(createValidationErrorResponse(error, duration));
					return;
				}

				onResponse(createServerErrorResponse(error, duration));
			} finally {
				onLoadingChange(false);
				abortControllerRef.current = null;
			}
		},
		[item, serverFn, attachedFiles, onLoadingChange, onResponse],
	);

	const handleExecute = useCallback(() => {
		executeRequest(jsonPayload);
	}, [executeRequest, jsonPayload]);

	const handleCancel = useCallback(() => {
		abortControllerRef.current?.abort();
	}, []);

	return (
		<div className="h-full flex flex-col">
			<RequestHeader
				item={item}
				isLoading={isLoading}
				onExecute={handleExecute}
				onCancel={handleCancel}
			/>

			<div className="flex-1 overflow-hidden">
				<RequestBody
					item={item}
					onPayloadChange={setJsonPayload}
					onAttachedFilesChange={setAttachedFiles}
				/>
			</div>
		</div>
	);
}
