import { IconButton } from '@/integrations/tanstack-sft/components/icon-button';
import { Copy, FileText, X } from 'lucide-react';
import type { AttachedFile } from './file-attachment-manager';

interface FileAttachmentListProps {
	attachedFiles: AttachedFile[];
	onCopyFileReference: (fileName: string) => void;
	onRemoveFile: (fileId: string) => void;
}

const formatFileSize = (bytes: number): string => {
	if (bytes === 0) return '0 Bytes';
	const k = 1024;
	const sizes = ['Bytes', 'KB', 'MB', 'GB'];
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	return `${Number.parseFloat((bytes / k ** i).toFixed(2))} ${sizes[i]}`;
};

export function FileAttachmentList({
	attachedFiles,
	onCopyFileReference,
	onRemoveFile,
}: FileAttachmentListProps) {
	if (attachedFiles.length === 0) {
		return null;
	}

	return (
		<div className="flex flex-row gap-4 overflow-x-auto">
			{attachedFiles.map((file) => (
				<div
					key={file.id}
					className={`flex items-center gap-3 p-3 rounded-md min-w-0 flex-shrink-0 transition-colors duration-300 ${
						file.isReplaced
							? 'bg-[#0f4f3c] border border-[#10b981]/30 animate-pulse duration-300'
							: 'bg-[#262626]'
					}`}
				>
					<FileText className="h-4 w-4 text-[#8e8e93] flex-shrink-0" />
					<div className="flex-1 min-w-0 group relative">
						<p className="text-sm truncate max-w-32">{file.name}</p>
						<div className="invisible group-hover:visible absolute z-[100] top-0 left-0 text-sm whitespace-nowrap">
							{file.name}
						</div>
						<p className="text-xs text-[#8e8e93]">{formatFileSize(file.size)}</p>
					</div>
					<div className="flex items-center gap-1 flex-shrink-0">
						<IconButton
							icon={Copy}
							onClick={() => onCopyFileReference(file.name)}
							title="Copy file reference"
						/>
						<IconButton
							icon={X}
							onClick={() => onRemoveFile(file.id)}
							title="Remove file"
						/>
					</div>
				</div>
			))}
		</div>
	);
}
