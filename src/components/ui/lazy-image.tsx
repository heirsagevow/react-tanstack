import { useEffect, useState } from 'react';
import { ImagePlaceholder } from './image-placeholder';

interface LazyImageProps {
	src: string | null;
	alt: string;
	className?: string;
	containerClassName?: string;
}

export function LazyImage({
	src,
	alt,
	className = '',
	containerClassName = '',
}: LazyImageProps) {
	const [isLoading, setIsLoading] = useState(true);
	const [hasError, setHasError] = useState(false);
	const [imageLoaded, setImageLoaded] = useState(false);

	useEffect(() => {
		setIsLoading(true);
		setHasError(false);
		setImageLoaded(false);

		if (!src) {
			setIsLoading(false);
			return;
		}

		const img = new Image();
		img.src = src;

		img.onload = () => {
			setImageLoaded(true);
			setIsLoading(false);
		};

		img.onerror = () => {
			setHasError(true);
			setIsLoading(false);
		};

		return () => {
			img.onload = null;
			img.onerror = null;
		};
	}, [src]);

	if (!src || hasError) {
		return (
			<div className={containerClassName}>
				<ImagePlaceholder />
			</div>
		);
	}

	return (
		<div className={`relative ${containerClassName}`}>
			{isLoading && (
				<div className="absolute inset-0">
					<ImagePlaceholder />
				</div>
			)}
			<img
				src={src}
				alt={alt}
				className={`transition-opacity duration-300 ${
					!imageLoaded ? 'opacity-0' : 'opacity-100'
				} ${className}`}
				loading="lazy"
			/>
		</div>
	);
}
