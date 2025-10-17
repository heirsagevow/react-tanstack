import { cn } from '@/lib/utils';
import { useCallback, useEffect, useRef, useState } from 'react';

interface HorizontalResizablePanelsProps {
	leftPanel: React.ReactNode;
	rightPanel: React.ReactNode;
	defaultLeftWidth?: number;
	minLeftWidth?: number;
	maxLeftWidth?: number;
	className?: string;
}

interface VerticalResizablePanelsProps {
	topPanel: React.ReactNode;
	bottomPanel: React.ReactNode;
	defaultTopHeight?: number;
	minTopHeight?: number;
	maxTopHeight?: number;
	className?: string;
}

export function HorizontalResizablePanels({
	leftPanel,
	rightPanel,
	defaultLeftWidth = 320,
	minLeftWidth = 240,
	maxLeftWidth = 600,
	className,
}: HorizontalResizablePanelsProps) {
	const [leftWidth, setLeftWidth] = useState(defaultLeftWidth);
	const [isDragging, setIsDragging] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const resizerRef = useRef<HTMLDivElement>(null);

	const handleMouseDown = useCallback((e: React.MouseEvent) => {
		e.preventDefault();
		setIsDragging(true);
	}, []);

	const handleMouseMove = useCallback(
		(e: MouseEvent) => {
			if (!isDragging || !containerRef.current) return;

			const containerRect = containerRef.current.getBoundingClientRect();
			const newLeftWidth = e.clientX - containerRect.left;

			const constrainedWidth = Math.max(
				minLeftWidth,
				Math.min(maxLeftWidth, newLeftWidth),
			);

			setLeftWidth(constrainedWidth);
		},
		[isDragging, minLeftWidth, maxLeftWidth],
	);

	const handleMouseUp = useCallback(() => {
		setIsDragging(false);
	}, []);

	useEffect(() => {
		if (isDragging) {
			document.addEventListener('mousemove', handleMouseMove);
			document.addEventListener('mouseup', handleMouseUp);
			document.body.style.cursor = 'col-resize';
			document.body.style.userSelect = 'none';

			return () => {
				document.removeEventListener('mousemove', handleMouseMove);
				document.removeEventListener('mouseup', handleMouseUp);
				document.body.style.cursor = '';
				document.body.style.userSelect = '';
			};
		}
	}, [isDragging, handleMouseMove, handleMouseUp]);

	return (
		<div
			ref={containerRef}
			className={cn('flex h-full w-full overflow-hidden', className)}
		>
			<div className="flex-shrink-0 overflow-hidden" style={{ width: leftWidth }}>
				{leftPanel}
			</div>

			<div
				ref={resizerRef}
				className={cn(
					'flex-shrink-0 w-0.5 bg-[#333333] cursor-col-resize transition-colors hover:bg-[#4a4a4a] active:bg-[#5a5a5a]',
					isDragging && 'bg-[#5a5a5a]',
				)}
				onMouseDown={handleMouseDown}
				role="separator"
				aria-label="Resize panels"
				tabIndex={0}
				onKeyDown={(e) => {
					if (e.key === 'ArrowLeft') {
						e.preventDefault();
						setLeftWidth(Math.max(minLeftWidth, leftWidth - 10));
					} else if (e.key === 'ArrowRight') {
						e.preventDefault();
						setLeftWidth(Math.min(maxLeftWidth, leftWidth + 10));
					}
				}}
			/>

			<div className="flex-1 overflow-hidden min-w-0">{rightPanel}</div>
		</div>
	);
}

export function VerticalResizablePanels({
	topPanel,
	bottomPanel,
	defaultTopHeight = 300,
	minTopHeight = 200,
	maxTopHeight = 600,
	className,
}: VerticalResizablePanelsProps) {
	const [topHeight, setTopHeight] = useState(defaultTopHeight);
	const [isDragging, setIsDragging] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const resizerRef = useRef<HTMLDivElement>(null);

	const handleMouseDown = useCallback((e: React.MouseEvent) => {
		e.preventDefault();
		setIsDragging(true);
	}, []);

	const handleMouseMove = useCallback(
		(e: MouseEvent) => {
			if (!isDragging || !containerRef.current) return;

			const containerRect = containerRef.current.getBoundingClientRect();
			const newTopHeight = e.clientY - containerRect.top;

			const constrainedHeight = Math.max(
				minTopHeight,
				Math.min(maxTopHeight, newTopHeight),
			);

			setTopHeight(constrainedHeight);
		},
		[isDragging, minTopHeight, maxTopHeight],
	);

	const handleMouseUp = useCallback(() => {
		setIsDragging(false);
	}, []);

	useEffect(() => {
		if (isDragging) {
			document.addEventListener('mousemove', handleMouseMove);
			document.addEventListener('mouseup', handleMouseUp);
			document.body.style.cursor = 'row-resize';
			document.body.style.userSelect = 'none';

			return () => {
				document.removeEventListener('mousemove', handleMouseMove);
				document.removeEventListener('mouseup', handleMouseUp);
				document.body.style.cursor = '';
				document.body.style.userSelect = '';
			};
		}
	}, [isDragging, handleMouseMove, handleMouseUp]);

	return (
		<div
			ref={containerRef}
			className={cn('flex flex-col h-full w-full overflow-hidden', className)}
		>
			<div className="flex-shrink-0 overflow-auto" style={{ height: topHeight }}>
				{topPanel}
			</div>

			<div
				ref={resizerRef}
				className={cn(
					'flex-shrink-0 h-0.5 bg-[#333333] cursor-row-resize transition-colors hover:bg-[#4a4a4a] active:bg-[#5a5a5a]',
					isDragging && 'bg-[#5a5a5a]',
				)}
				onMouseDown={handleMouseDown}
				role="separator"
				aria-label="Resize panels"
				tabIndex={0}
				onKeyDown={(e) => {
					if (e.key === 'ArrowUp') {
						e.preventDefault();
						setTopHeight(Math.max(minTopHeight, topHeight - 10));
					} else if (e.key === 'ArrowDown') {
						e.preventDefault();
						setTopHeight(Math.min(maxTopHeight, topHeight + 10));
					}
				}}
			/>

			<div className="flex-1 overflow-hidden min-h-0">{bottomPanel}</div>
		</div>
	);
}
