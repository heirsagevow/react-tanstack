import { forwardRef } from 'react';
import type { AttachedFile } from './file-attachment-manager';

interface FileUploadFieldProps {
	onFileUpload: (files: AttachedFile[]) => void;
}

export const FileUploadField = forwardRef<
	HTMLInputElement,
	FileUploadFieldProps
>(({ onFileUpload }, ref) => {
	const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
		const files = event.target.files;
		if (!files) return;

		const newFiles: AttachedFile[] = Array.from(files).map((file) => ({
			id: crypto.randomUUID(),
			name: file.name,
			size: file.size,
			type: file.type,
			file,
		}));

		onFileUpload(newFiles);

		// Reset input value to allow selecting the same file again
		if (ref && 'current' in ref && ref.current) {
			ref.current.value = '';
		}
	};

	return (
		<input
			ref={ref}
			type="file"
			multiple
			className="hidden"
			onChange={handleFileSelect}
		/>
	);
});
