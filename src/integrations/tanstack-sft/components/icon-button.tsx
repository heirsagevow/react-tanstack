import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface IconButtonProps {
	icon: LucideIcon;
	onClick: () => void;
	children?: ReactNode;
	isActive?: boolean;
	className?: string;
	size?: 'sm' | 'md';
	variant?: 'default' | 'ghost';
	title?: string;
}

export const IconButton = ({
	icon: Icon,
	onClick,
	children,
	isActive = false,
	className = '',
	size = 'md',
	variant = 'default',
	title,
}: IconButtonProps) => {
	const sizeClasses = {
		sm: 'h-6 w-6 p-0',
		md: 'h-8 px-2',
	};

	const getVariantClasses = () => {
		if (variant === 'ghost') {
			return 'text-[#0ea5e9] hover:text-[#0ea5e9] hover:bg-[#0ea5e9]/10 hover:shadow-sm';
		}

		return isActive
			? 'text-[#0ea5e9] hover:text-white hover:bg-[#303030] hover:shadow-md'
			: 'text-[#8e8e93] hover:text-white hover:bg-[#303030] hover:shadow-md';
	};

	const iconSizeClasses = {
		sm: 'h-3 w-3',
		md: 'h-3.5 w-3.5',
	};

	return (
		<button
			type="button"
			onClick={onClick}
			className={`
				inline-flex items-center justify-center text-sm transition-all duration-150 rounded-md
				transform hover:scale-105 active:scale-95 active:bg-opacity-80
				${sizeClasses[size]}
				${getVariantClasses()}
				${className}
			`.trim()}
			title={title}
		>
			<Icon
				className={`${iconSizeClasses[size]} transition-transform duration-150`}
			/>
			{children}
		</button>
	);
};
