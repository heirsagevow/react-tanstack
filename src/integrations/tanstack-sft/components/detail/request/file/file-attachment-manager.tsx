import { useRef, useState } from 'react';

export interface AttachedFile {
	id: string;
	name: string;
	size: number;
	type: string;
	file: File;
	isReplaced?: boolean;
}

export const useFileAttachmentManager = () => {
	const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
	const fileInputRef = useRef<HTMLInputElement>(null);

	const handleFileUpload = (newFiles: AttachedFile[]) => {
		setAttachedFiles((prev) => {
			const updatedFiles = [...prev];

			for (const newFile of newFiles) {
				// Check if file with same name already exists
				const existingIndex = updatedFiles.findIndex(
					(existing) => existing.name === newFile.name,
				);

				if (existingIndex !== -1) {
					// Replace existing file with same name and mark as replaced
					updatedFiles[existingIndex] = { ...newFile, isReplaced: true };
				} else {
					// Add new file if name doesn't exist
					updatedFiles.push(newFile);
				}
			}

			return updatedFiles;
		});

		// Clear replaced flags after 2 seconds
		setTimeout(() => {
			setAttachedFiles((prev) =>
				prev.map((file) => ({ ...file, isReplaced: false })),
			);
		}, 2000);
	};

	const copyFileReference = (fileName: string) => {
		const reference = `@file:${fileName}`;
		navigator.clipboard.writeText(reference);
	};

	const removeFile = (fileId: string) => {
		setAttachedFiles((prev) => prev.filter((file) => file.id !== fileId));
	};

	const triggerFileUpload = () => {
		fileInputRef.current?.click();
	};

	return {
		attachedFiles,
		handleFileUpload,
		copyFileReference,
		removeFile,
		triggerFileUpload,
		fileInputRef,
	};
};
