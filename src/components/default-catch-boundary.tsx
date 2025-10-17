import {
	type ErrorComponentProps,
	Link,
	rootRouteId,
	useMatch,
} from '@tanstack/react-router';
import { useState } from 'react';
import { Button } from './ui/button';

export function DefaultCatchBoundary({ error }: Readonly<ErrorComponentProps>) {
	const [showError, setShowError] = useState(true);

	const isRoot = useMatch({
		strict: false,
		select: (state) => state.id === rootRouteId,
	});

	console.error(error);

	return (
		<div className="flex items-center min-h-svh px-4 py-12 sm:px-6 md:px-8 lg:px-12 xl:px-16">
			<div className="w-full flex flex-col items-center space-y-6">
				<h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
					Oops, something went wrong!
				</h1>
				<p className="text-gray-500">
					We're sorry, but an unexpected error has occurred. Please try
					refreshing the page.
				</p>
				<div className="flex flex-col gap-1 items-end w-full h-42 max-w-xl">
					<button
						type="button"
						className=" px-2 text-xs border rounded bg-secondary/80 hover:bg-secondary"
						onClick={() => setShowError((v) => !v)}
					>
						{showError ? 'Hide' : 'Show'}
					</button>
					{showError && (
						<div className="w-full h-full p-2 border border-destructive rounded-md text-sm text-destructive break-all overflow-y-scroll">
							{error.message}
						</div>
					)}
				</div>
				<div className="flex flex-wrap items-center justify-center gap-2">
					<Button
						type="button"
						onClick={() => {
							window.location.reload();
						}}
					>
						Reload Page
					</Button>
					{isRoot ? (
						<Button asChild variant="secondary">
							<Link to="/">Home</Link>
						</Button>
					) : (
						<Button asChild variant="secondary">
							<Link
								to="/"
								onClick={(e) => {
									e.preventDefault();
									window.history.back();
								}}
							>
								Go Back
							</Link>
						</Button>
					)}
				</div>
			</div>
		</div>
	);
}
