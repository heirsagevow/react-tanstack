import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type React from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './icon-button';

interface CustomPopupProps {
	children: React.ReactNode;
	onClose: () => void;
	width?: string;
	triggerRef: React.RefObject<HTMLDivElement | null>;
	popupRef: React.RefObject<HTMLDivElement | null>;
	title: string;
}

export const CustomPopup = ({
	children,
	onClose,
	width = '400px',
	triggerRef,
	popupRef,
	title,
}: CustomPopupProps) => {
	const [position, setPosition] = useState({ top: -9999, left: -9999 }); // Start off-screen
	const [isReady, setIsReady] = useState(false);

	useEffect(() => {
		if (triggerRef.current) {
			const rect = triggerRef.current.getBoundingClientRect();
			const popupWidth = Number.parseInt(width.replace('px', ''), 10);

			// Calculate position
			let left = rect.right - popupWidth; // Align to right edge of trigger
			let top = rect.bottom + 8; // 8px gap below trigger

			// Ensure popup stays within viewport
			if (left < 10) {
				left = 10; // Minimum 10px from left edge
			}
			if (left + popupWidth > window.innerWidth - 10) {
				left = window.innerWidth - popupWidth - 10;
			}

			// If popup would go below viewport, show it above the trigger
			if (top + 500 > window.innerHeight) {
				top = rect.top - 500 - 8;
			}

			setPosition({ top, left });
			// Small delay to prevent flash
			setTimeout(() => setIsReady(true), 10);
		}
	}, [triggerRef, width]);

	if (!isReady) {
		return null; // Don't render until position is calculated
	}

	return createPortal(
		<div
			ref={popupRef}
			className="fixed z-[9999] transition-opacity duration-150"
			style={{
				top: `${position.top}px`,
				left: `${position.left}px`,
				width,
				opacity: isReady ? 1 : 0,
			}}
		>
			<div className="bg-[#212121] border border-[#333333] rounded-md shadow-2xl p-4">
				<div className="flex items-center justify-between mb-4">
					<h3 className="text font-medium text-white">{title}</h3>
					<IconButton onClick={onClose} icon={X} />
				</div>
				<div className="overflow-auto max-h-[450px]">{children}</div>
			</div>
		</div>,
		document.body,
	);
};
