import { cn } from '@/lib/utils';

type LogoProps = {
	src: string;
	className?: string;
};

export function Logo({ src, className }: LogoProps) {
	return (
		<img
			className={cn('h-10 w-10 object-center object-cover', className)}
			src={src || '/logo.png'}
			alt="logo"
		/>
	);
}

type LogoMark = {
	src: string;
	title: string;
	className?: string;
};

export function LogoMark({ src, title, className }: LogoMark) {
	return (
		<div className={cn('flex items-center gap-0', className)}>
			<img
				className="h-10 object-center object-cover"
				src={src || '/logo.png'}
				alt="logo"
			/>
			<h5 className="text-sm font-medium text-muted-foreground">
				{title || 'Your Business'}
			</h5>
		</div>
	);
}
