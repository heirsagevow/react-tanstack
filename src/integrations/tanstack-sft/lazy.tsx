import { lazy } from 'react';

// Lazy load main API Tester untuk performance
export const TanstackServerFnTester = lazy(() =>
	import('.').then((module) => ({
		default: module.TanstackServerFnTester,
	})),
);

// Lazy load DevTools
export const TanstackServerFnTesterDevTools = lazy(() =>
	import('./devtools').then((module) => ({
		default: module.TanstackServerFnTesterDevTools,
	})),
);
