import { cn } from '@/lib/utils';
import { UploadCloud, X } from 'lucide-react';
import * as React from 'react';

import { Button } from './button';

export interface FileInputProps {
	onChange?: (file: File | null) => void;
	value?: File | null;
	preview?: string | null;
	onPreviewChange?: (preview: string | null) => void;
	accept?: string;
	maxSize?: number;
	className?: string;
	disabled?: boolean;
	readOnly?: boolean;
	name?: string;
	id?: string;
	onBlur?: () => void;
	required?: boolean;
}

export function FileInput({
	onChange,
	value,
	preview,
	onPreviewChange,
	accept = 'image/*',
	maxSize = 5 * 1024 * 1024, // 5MB
	className,
	disabled,
	readOnly,
	name,
	id,
	onBlur,
	required,
	...props
}: FileInputProps) {
	const [previewUrl, setPreviewUrl] = React.useState<string | null>(
		preview || null,
	);
	const [error, setError] = React.useState<string | null>(null);
	const inputRef = React.useRef<HTMLInputElement>(null);

	// Update preview when value changes
	React.useEffect(() => {
		if (value instanceof File) {
			const url = URL.createObjectURL(value);
			setPreviewUrl(url);
			onPreviewChange?.(url);
		} else {
			setPreviewUrl(null);
			onPreviewChange?.(null);
		}
	}, [value, onPreviewChange]);

	const handleFileChange = React.useCallback(
		(e: React.ChangeEvent<HTMLInputElement>) => {
			const file = e.target.files?.[0];
			if (!file) return;

			if (file.size > maxSize) {
				setError(`File size exceeds ${maxSize / 1024 / 1024}MB`);
				return;
			}

			setError(null);
			onChange?.(file);
		},
		[maxSize, onChange],
	);

	const handleRemove = React.useCallback(
		(e: React.MouseEvent) => {
			e.stopPropagation();
			onChange?.(null);
			if (previewUrl) {
				URL.revokeObjectURL(previewUrl);
			}
			setPreviewUrl(null);
			onPreviewChange?.(null);
			setError(null);
		},
		[onChange, onPreviewChange, previewUrl],
	);

	// Cleanup preview URL on unmount
	React.useEffect(() => {
		return () => {
			if (previewUrl) {
				URL.revokeObjectURL(previewUrl);
			}
		};
	}, [previewUrl]);

	return (
		<div className={cn('w-full', className)}>
			<div
				className={cn(
					'relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer transition-colors',
					'border-muted-foreground/25 active:border-primary active:bg-primary/5',
					error && 'border-destructive',
					previewUrl && 'h-48',
					(disabled || readOnly) && 'opacity-50 cursor-not-allowed',
				)}
			>
				<input
					ref={inputRef}
					type="file"
					accept={accept}
					onChange={handleFileChange}
					name={name}
					id={id}
					onBlur={onBlur}
					className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
					required={required}
					{...props}
				/>

				{previewUrl ? (
					<div className="relative w-full h-full">
						<img
							src={previewUrl}
							alt="Preview"
							className="w-full h-full object-contain rounded-lg"
						/>
						{!readOnly && (
							<Button
								type="button"
								variant="destructive"
								size="icon"
								className="absolute top-2 right-2"
								onClick={handleRemove}
								disabled={disabled}
							>
								<X className="h-4 w-4" />
							</Button>
						)}
					</div>
				) : (
					<div className="flex flex-col items-center justify-center pt-5 pb-6">
						<UploadCloud className="w-8 h-8 mb-3 text-muted-foreground" />
						<p className="mb-2 text-sm text-muted-foreground">
							<span className="font-semibold">Click to upload</span>
						</p>
						<p className="text-xs text-muted-foreground">
							{accept === 'image/*' ? 'PNG, JPG or GIF' : accept} (max.{' '}
							{maxSize / 1024 / 1024}MB)
						</p>
					</div>
				)}
			</div>
			{error && <p className="mt-2 text-sm text-destructive">{error}</p>}
		</div>
	);
}
