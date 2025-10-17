import { cn } from '@/lib/utils';

export function LoadingSpinner({ className = '' }: { className?: string }) {
	return (
		<div
			className={cn(
				'h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent',
				className,
			)}
		/>
	);
}

export function RouteLoading({ children }: { children?: React.ReactNode }) {
	return (
		<div className="flex h-screen w-full items-center justify-center">
			<span className="flex items-center gap-1">
				{children}
				<LoadingSpinner />
			</span>
		</div>
	);
}
