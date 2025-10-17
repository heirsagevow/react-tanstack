import { useEffect, useState } from 'react';

interface LoadingProgressBarProps {
	isLoading: boolean;
}

export function LoadingProgressBar({ isLoading }: LoadingProgressBarProps) {
	const [progress, setProgress] = useState(0);
	const [showBar, setShowBar] = useState(false);
	const [showGreenBar, setShowGreenBar] = useState(false);

	useEffect(() => {
		if (isLoading) {
			setShowBar(true);
			setShowGreenBar(false);
			setProgress(0);

			// Simulate progress during loading
			const interval = setInterval(() => {
				setProgress((prev) => {
					if (prev >= 90) return prev; // Don't go to 100% until we're actually done
					return prev + Math.random() * 10;
				});
			}, 100);

			return () => clearInterval(interval);
		}

		if (!isLoading && showBar && !showGreenBar) {
			// Complete the blue bar to 100%
			setProgress(100);

			// After a brief moment, show green bar
			const greenTimeout = setTimeout(() => {
				setShowBar(false);
				setShowGreenBar(true);

				// Hide green bar after showing it briefly
				const hideTimeout = setTimeout(() => {
					setShowGreenBar(false);
					setProgress(0);
				}, 400); // Show green for 400ms

				return () => clearTimeout(hideTimeout);
			}, 150); // Wait 150ms after blue completion

			return () => clearTimeout(greenTimeout);
		}
	}, [isLoading, showBar, showGreenBar]);

	if (!showBar && !showGreenBar) return null;

	return (
		<div className="absolute top-0 left-0 right-0 z-50">
			<div className="h-0.5 bg-gray-800 overflow-hidden">
				{showBar && (
					<div
						className="h-full transition-all duration-300 ease-out bg-blue-500/75"
						style={{
							width: `${progress}%`,
							boxShadow: '0 0 8px rgba(59, 130, 246, 0.4)',
						}}
					/>
				)}
				{showGreenBar && (
					<div
						className="h-full w-full bg-green-500/75 animate-pulse"
						style={{
							boxShadow: '0 0 8px rgba(34, 197, 94, 0.4)',
						}}
					/>
				)}
			</div>
		</div>
	);
}
