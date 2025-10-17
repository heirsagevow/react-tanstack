import { MountainIcon, SunIcon } from 'lucide-react';

export function ImagePlaceholder() {
	return (
		<div className="flex h-full w-full items-center justify-center rounded-md bg-muted/75">
			<div className="relative">
				<SunIcon className="absolute -right-1 -top-1 h-4 w-4 text-yellow-400" />
				<MountainIcon className="h-6 w-6 text-muted-foreground" />
			</div>
		</div>
	);
}
