import { useCallback, useEffect, useState } from 'react';
import type { CollectionItem } from '../../../collections';
import { Editor } from './editor/editor';
import { EditorRibbon } from './editor/editor-ribbon';
import { FileAttachmentList } from './file/file-attachment-list';
import {
	type AttachedFile,
	useFileAttachmentManager,
} from './file/file-attachment-manager';
import { FileUploadField } from './file/file-upload-field';
import { generateJsonFromZodSchema } from './utils';

interface RequestBodyProps {
	item: CollectionItem;
	onPayloadChange?: (payload: string) => void;
	onAttachedFilesChange?: (files: AttachedFile[]) => void;
}

export function RequestBody({
	item,
	onPayloadChange,
	onAttachedFilesChange,
}: RequestBodyProps) {
	const [jsonPayload, setJsonPayload] = useState('{}');

	useEffect(() => {
		onPayloadChange?.(jsonPayload);
	}, [jsonPayload, onPayloadChange]);

	const {
		attachedFiles,
		handleFileUpload,
		copyFileReference,
		removeFile,
		triggerFileUpload,
		fileInputRef,
	} = useFileAttachmentManager();

	useEffect(() => {
		onAttachedFilesChange?.(attachedFiles);
	}, [attachedFiles, onAttachedFilesChange]);

	const generateJsonDataFromSchema = useCallback(() => {
		return generateJsonFromZodSchema(item?.dataSchema);
	}, [item?.dataSchema]);

	useEffect(() => {
		if (item?.dataSchema) {
			const generatedJson = generateJsonDataFromSchema();
			setJsonPayload(generatedJson);
		} else {
			setJsonPayload('{}');
		}
	}, [item, generateJsonDataFromSchema]);

	const copyJsonToClipboard = () => {
		navigator.clipboard.writeText(jsonPayload);
	};

	const handleResetToSampleData = () => {
		if (!item?.dataSchema) {
			setJsonPayload('{}');
			return;
		}
		const generatedJson = generateJsonDataFromSchema();
		setJsonPayload(generatedJson);
	};

	const handleTemplateSelect = (templateData: any) => {
		setJsonPayload(JSON.stringify(templateData, null, 2));
	};

	return (
		<div className="h-full flex flex-col rounded-lg border border-[#333333] m-4">
			<EditorRibbon
				onReset={handleResetToSampleData}
				onAttachFiles={triggerFileUpload}
				onCopyJson={copyJsonToClipboard}
				dataSchema={item.dataSchema}
				item={item}
				onTemplateSelect={handleTemplateSelect}
			/>

			{attachedFiles.length > 0 && (
				<div className="px-4 py-2">
					<FileAttachmentList
						attachedFiles={attachedFiles}
						onCopyFileReference={copyFileReference}
						onRemoveFile={removeFile}
					/>
				</div>
			)}

			<div className="flex-1 overflow-auto">
				<Editor value={jsonPayload} onChange={setJsonPayload} />
			</div>

			<FileUploadField ref={fileInputRef} onFileUpload={handleFileUpload} />
		</div>
	);
}
