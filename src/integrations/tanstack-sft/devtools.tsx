import { Code2 } from 'lucide-react';
import { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Rnd } from 'react-rnd';
import { WindowControls } from './components/window-controls';
import { TanstackServerFnTester } from './lazy';

const MemoizedApiTesterMain = memo(TanstackServerFnTester);

const SCREEN_MARGIN = 16;
const DEFAULT_WIDTH = 1000;
const DEFAULT_HEIGHT = 700;
const MIN_WIDTH = 400;
const MIN_HEIGHT = 300;

interface Position {
	x: number;
	y: number;
}

interface Size {
	width: number;
	height: number;
}

interface Dimensions {
	defaultWidth: number;
	defaultHeight: number;
	defaultX: number;
	defaultY: number;
	maxWidth: number;
	maxHeight: number;
	maxX: number;
	maxY: number;
}

const FloatingButton = memo(({ onClick }: { onClick: () => void }) => (
	<div className="fixed bottom-16 right-4 z-50">
		<button
			type="button"
			onClick={onClick}
			className="group shadow-2xl bg-[#262626]/95 border border-[#333333] text-white hover:bg-[#2c2c2c] hover:border-[#404040] px-3 py-2 text-sm rounded-md flex items-center gap-2"
			style={{
				boxShadow:
					'0 10px 25px -5px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255, 255, 255, 0.05)',
			}}
		>
			<Code2 className="h-4 w-4 text-[#8e8e93] group-hover:text-white" />
			<span className="group-hover:text-white">ServerFn Tester</span>
		</button>
	</div>
));

FloatingButton.displayName = 'FloatingButton';

const useWindowDimensions = (): Dimensions => {
	const getDimensions = useCallback((): Dimensions => {
		if (typeof window === 'undefined') {
			return {
				defaultWidth: DEFAULT_WIDTH,
				defaultHeight: DEFAULT_HEIGHT,
				defaultX: 0,
				defaultY: 0,
				maxWidth: DEFAULT_WIDTH,
				maxHeight: DEFAULT_HEIGHT,
				maxX: 0,
				maxY: 0,
			};
		}

		const defaultWidth = Math.min(DEFAULT_WIDTH, window.innerWidth * 0.8);
		const defaultHeight = Math.min(DEFAULT_HEIGHT, window.innerHeight * 0.8);
		const defaultX = (window.innerWidth - defaultWidth) / 2;
		const defaultY = (window.innerHeight - defaultHeight) / 2;

		const maxWidth = window.innerWidth - SCREEN_MARGIN * 2;
		const maxHeight = window.innerHeight - SCREEN_MARGIN * 2;
		const maxX = SCREEN_MARGIN;
		const maxY = SCREEN_MARGIN;

		return {
			defaultWidth,
			defaultHeight,
			defaultX,
			defaultY,
			maxWidth,
			maxHeight,
			maxX,
			maxY,
		};
	}, []);

	return getDimensions();
};

export function TanstackServerFnTesterDevTools() {
	const [isOpen, setIsOpen] = useState(false);
	const [isMaximized, setIsMaximized] = useState(false);
	const [isVisible, setIsVisible] = useState(false);
	const [isClient, setIsClient] = useState(false);
	const [currentPosition, setCurrentPosition] = useState<Position>({
		x: 0,
		y: 0,
	});
	const [currentSize, setCurrentSize] = useState<Size>({ width: 0, height: 0 });
	const rndRef = useRef<Rnd>(null);

	const dimensions = useWindowDimensions();

	useEffect(() => {
		setIsClient(true);
	}, []);

	const handleOpen = useCallback(() => {
		setIsOpen(true);
		setIsVisible(true);
	}, []);

	const handleClose = useCallback(() => {
		setIsVisible(false);
		setIsOpen(false);
		setIsMaximized(false);
	}, []);

	const handleMinimize = useCallback(() => {
		setIsVisible(false);
		setIsOpen(false);
		setIsMaximized(false);
	}, []);

	const handleMaximizeToggle = useCallback(() => {
		setIsMaximized((prev) => !prev);
	}, []);

	const handleDoubleClick = useCallback(() => {
		if (isMaximized) {
			// When un-maximizing, reset to default values using ref
			if (rndRef.current) {
				rndRef.current.updatePosition({
					x: dimensions.defaultX,
					y: dimensions.defaultY,
				});
				rndRef.current.updateSize({
					width: dimensions.defaultWidth,
					height: dimensions.defaultHeight,
				});
			}
			setCurrentPosition({ x: dimensions.defaultX, y: dimensions.defaultY });
			setCurrentSize({
				width: dimensions.defaultWidth,
				height: dimensions.defaultHeight,
			});
		} else {
			// When maximizing, use ref to update position/size
			if (rndRef.current) {
				rndRef.current.updatePosition({ x: dimensions.maxX, y: dimensions.maxY });
				rndRef.current.updateSize({
					width: dimensions.maxWidth,
					height: dimensions.maxHeight,
				});
			}
		}
		setIsMaximized((prev) => !prev);
	}, [isMaximized, dimensions]);

	const handleDragStop = useCallback(
		(_e: any, data: { x: number; y: number }) => {
			setCurrentPosition({ x: data.x, y: data.y });
		},
		[],
	);

	const handleResizeStart = useCallback(() => {
		// If in maximized mode, exit maximized mode when starting to resize
		if (isMaximized) {
			setIsMaximized(false);
			if (rndRef.current) {
				rndRef.current.updatePosition({
					x: dimensions.defaultX,
					y: dimensions.defaultY,
				});
				rndRef.current.updateSize({
					width: dimensions.defaultWidth,
					height: dimensions.defaultHeight,
				});
			}
			setCurrentPosition({ x: dimensions.defaultX, y: dimensions.defaultY });
			setCurrentSize({
				width: dimensions.defaultWidth,
				height: dimensions.defaultHeight,
			});
		}
	}, [isMaximized, dimensions]);

	const handleResizeStop = useCallback(
		(
			_e: any,
			_direction: any,
			ref: HTMLElement,
			_delta: any,
			position: Position,
		) => {
			setCurrentPosition(position);
			setCurrentSize({
				width: Number.parseInt(ref.style.width),
				height: Number.parseInt(ref.style.height),
			});
		},
		[],
	);

	if (!isClient) {
		return null;
	}

	if (!isOpen) {
		return <FloatingButton onClick={handleOpen} />;
	}

	const {
		defaultWidth,
		defaultHeight,
		defaultX,
		defaultY,
		maxWidth,
		maxHeight,
		maxX,
		maxY,
	} = dimensions;

	return (
		<Rnd
			ref={rndRef}
			default={{
				x: isMaximized ? maxX : currentPosition.x || defaultX,
				y: isMaximized ? maxY : currentPosition.y || defaultY,
				width: isMaximized ? maxWidth : currentSize.width || defaultWidth,
				height: isMaximized ? maxHeight : currentSize.height || defaultHeight,
			}}
			size={isMaximized ? { width: maxWidth, height: maxHeight } : undefined}
			position={isMaximized ? { x: maxX, y: maxY } : undefined}
			disableDragging={false}
			enableResizing={true}
			bounds="window"
			dragHandleClassName="devtools-drag-handle"
			minWidth={MIN_WIDTH}
			minHeight={MIN_HEIGHT}
			onDragStop={handleDragStop}
			onResizeStart={handleResizeStart}
			onResizeStop={handleResizeStop}
			className={`fixed z-50 bg-[#262626] border border-[#333333] rounded-lg overflow-hidden ${
				isVisible ? 'opacity-100' : 'opacity-0'
			} shadow-2xl`}
		>
			<div
				className="devtools-drag-handle flex items-center justify-between px-4 py-3 bg-[#262626] border-b border-[#333333] select-none"
				style={{ cursor: 'move' }}
				onDoubleClick={handleDoubleClick}
			>
				<WindowControls
					onClose={handleClose}
					onMinimize={handleMinimize}
					onMaximize={handleMaximizeToggle}
					showIcons={true}
				/>

				<div className="flex items-center gap-2 absolute left-1/2 transform -translate-x-1/2">
					<Code2 className="h-4 w-4 text-[#8e8e93]" />
					<h3 className="font-medium text-sm text-white tracking-tight">
						TanStack ServerFn Tester
					</h3>
				</div>

				<div className="w-[60px]" />
			</div>

			<div className="flex-1 overflow-hidden bg-[#262626] h-[calc(100%-52px)]">
				<MemoizedApiTesterMain />
			</div>
		</Rnd>
	);
}
