import {
	HeadContent,
	Outlet,
	Scripts,
	createRootRouteWithContext,
} from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import TanStackQueryLayout from '../integrations/tanstack-query/layout';

import appCss from '../styles.css?url';

import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import { TanstackServerFnTesterDevTools } from '@/integrations/tanstack-sft/lazy';
import type { QueryClient } from '@tanstack/react-query';

interface MyRouterContext {
	queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
	head: () => ({
		meta: [
			{
				charSet: 'utf-8',
			},
			{
				name: 'viewport',
				content: 'width=device-width, initial-scale=1',
			},
			{
				title: 'ERP',
			},
		],
		links: [
			{
				rel: 'stylesheet',
				href: appCss,
			},
			{
				rel: 'icon',
				href: '/favicon.ico',
			},
			{
				rel: 'apple-touch-icon',
				href: '/logo192.png',
			},
			{
				rel: 'manifest',
				href: '/manifest.json',
			},
		],
	}),
	component: () => (
		<RootDocument>
			<Outlet />
			<Toaster />
		</RootDocument>
	),
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<HeadContent />
			</head>
			<body suppressHydrationWarning>
				<ThemeProvider attribute="class" defaultTheme="system" enableSystem>
					<main>{children}</main>
				</ThemeProvider>
				<TanStackRouterDevtools position="bottom-left" />
				<TanStackQueryLayout />
				<TanstackServerFnTesterDevTools />
				<Scripts />
			</body>
		</html>
	);
}
