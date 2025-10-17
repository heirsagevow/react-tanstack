import { Button } from '@/components/ui/button';
import { Link, createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/forbidden')({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="flex items-center min-h-svh px-4 py-12 sm:px-6 md:px-8 lg:px-12 xl:px-16">
			<div className="w-full space-y-6 text-center">
				<div className="space-y-3">
					<h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
						Access Denied
					</h1>
					<p className="text-gray-500">
						You don't have permission to access this page.
					</p>
				</div>
				<Button asChild>
					<Link
						to='/'
						onClick={(e) => {
							e.preventDefault()
							window.history.back();
						}}
					>
						Go Back
					</Link>
				</Button>
			</div>
		</div>
	)
}
