import * as TanstackQuery from '@/integrations/tanstack-query/root-provider';
import { createRouter as createTanstackRouter } from '@tanstack/react-router';
import { routerWithQueryClient } from '@tanstack/react-router-with-query';

// Import the generated route tree
import { routeTree } from './routeTree.gen';

import './styles.css';
import { DefaultCatchBoundary } from '@/components/default-catch-boundary';
import { NotFound } from '@/components/not-found';
import { RouteLoading } from '@/components/ui/loading-spinner';

// Import global middleware to register it
import '@/services/global-middleware';

// Create a new router instance
export const createRouter = () => {
	const router = routerWithQueryClient(
		createTanstackRouter({
			routeTree,
			context: {
				...TanstackQuery.getContext(),
			},
			defaultPreload: 'intent',
			defaultPreloadStaleTime: 0,
			defaultPendingComponent: RouteLoading,
			defaultErrorComponent: DefaultCatchBoundary,
			defaultNotFoundComponent: NotFound,
			defaultStructuralSharing: true,
			scrollRestoration: true,
		}),
		TanstackQuery.getContext().queryClient,
	);

	return router;
};

// Register the router instance for type safety
declare module '@tanstack/react-router' {
	interface Register {
		router: ReturnType<typeof createRouter>;
	}
}
