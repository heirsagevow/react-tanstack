import { cn } from '@/lib/utils';
import { Minus, Square, X } from 'lucide-react';
import React from 'react';

interface WindowControlsProps {
	className?: string;
	onClose?: () => void;
	onMinimize?: () => void;
	onMaximize?: () => void;
	showIcons?: boolean;
}

export const WindowControls = React.memo<WindowControlsProps>(
	({ className, onClose, onMinimize, onMaximize, showIcons = false }) => {
		return (
			<div className={cn('flex items-center gap-2', className)}>
				{/* Close Button */}
				<button
					className="group w-3 h-3 bg-[#ff5f57] rounded-full hover:bg-[#ff6058] transition-colors duration-150 cursor-pointer flex items-center justify-center border-0 p-0"
					onClick={onClose}
					aria-label="Close window"
					type="button"
				>
					{showIcons && (
						<X className="w-2 h-2 text-[#5a1a15] opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
					)}
				</button>

				{/* Minimize Button */}
				<button
					className="group w-3 h-3 bg-[#ffbd2e] rounded-full hover:bg-[#ffbf2f] transition-colors duration-150 cursor-pointer flex items-center justify-center border-0 p-0"
					onClick={onMinimize}
					aria-label="Minimize window"
					type="button"
				>
					{showIcons && (
						<Minus className="w-2 h-2 text-[#915509] opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
					)}
				</button>

				{/* Maximize Button */}
				<button
					className="group w-3 h-3 bg-[#28ca42] rounded-full hover:bg-[#29cb43] transition-colors duration-150 cursor-pointer flex items-center justify-center border-0 p-0"
					onClick={onMaximize}
					aria-label="Maximize window"
					type="button"
				>
					{showIcons && (
						<Square className="w-1.5 h-1.5 text-[#0f4f1f] opacity-0 group-hover:opacity-100 transition-opacity duration-150" />
					)}
				</button>
			</div>
		);
	},
);

WindowControls.displayName = 'WindowControls';
