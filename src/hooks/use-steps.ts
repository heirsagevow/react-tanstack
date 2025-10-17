import * as React from 'react';

import type { StepProps } from '@/components/ui/stepper';
import { useRouter } from '@tanstack/react-router';

type UseSteps = {
	initialStep: number;
	steps: Pick<
		StepProps,
		'label' | 'description' | 'optional' | 'optionalLabel' | 'icon'
	>[];
};

export type UseStepsReturn = {
	nextStep: () => void;
	prevStep: () => void;
	resetSteps: () => void;
	setStep: (step: number) => void;
	activeStep: number;
	isDisabledStep: boolean;
	isLastStep: boolean;
	isOptionalStep: boolean | undefined;
};

export function useSteps({ initialStep, steps }: UseSteps): UseStepsReturn {
	const [activeStep, setActiveStep] = React.useState(initialStep);

	const nextStep = () => {
		setActiveStep((prev) => prev + 1);
	};

	const prevStep = () => {
		setActiveStep((prev) => prev - 1);
	};

	const resetSteps = () => {
		setActiveStep(initialStep);
	};

	const setStep = (step: number) => {
		setActiveStep(step);
	};

	const isDisabledStep = activeStep === 0;
	const isLastStep = activeStep === steps.length - 1;
	const isOptionalStep = steps[activeStep]?.optional;

	return {
		nextStep,
		prevStep,
		resetSteps,
		setStep,
		activeStep,
		isDisabledStep,
		isLastStep,
		isOptionalStep,
	};
}

interface UseMediaQueryOptions {
	getInitialValueInEffect: boolean;
}

type MediaQueryCallback = (event: { matches: boolean; media: string }) => void;

/**
 * Older versions of Safari (shipped withCatalina and before) do not support addEventListener on matchMedia
 * https://stackoverflow.com/questions/56466261/matchmedia-addlistener-marked-as-deprecated-addeventlistener-equivalent
 * */
function attachMediaListener(
	query: MediaQueryList,
	callback: MediaQueryCallback,
) {
	try {
		query.addEventListener('change', callback);
		return () => query.removeEventListener('change', callback);
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
	} catch (e) {
		query.addListener(callback);
		return () => query.removeListener(callback);
	}
}

function getInitialValue(query: string, initialValue?: boolean) {
	if (typeof initialValue === 'boolean') {
		return initialValue;
	}

	if (typeof window !== 'undefined' && 'matchMedia' in window) {
		return window.matchMedia(query).matches;
	}

	return false;
}

export function useMediaQuery(
	query: string,
	initialValue?: boolean,
	{ getInitialValueInEffect }: UseMediaQueryOptions = {
		getInitialValueInEffect: true,
	},
) {
	const [matches, setMatches] = React.useState(
		getInitialValueInEffect ? false : getInitialValue(query, initialValue),
	);
	const queryRef = React.useRef<MediaQueryList>(null);

	React.useEffect(() => {
		if ('matchMedia' in window) {
			queryRef.current = window.matchMedia(query);
			setMatches(queryRef.current.matches);
			return attachMediaListener(queryRef.current, (event) =>
				setMatches(event.matches),
			);
		}

		return undefined;
	}, [query]);

	return matches;
}

type UseUrlSteps = {
	steps: any[];
	states: Record<string, any>;
	key: string;
	initial?: Record<string, any>;
};

export type UseUrlStepsReturn = {
	steps: any[];
	activeStep: number;
	prevStep: (moreState?: Record<string, any>) => () => void;
	nextStep: (moreState?: Record<string, any>) => () => void;
	openStep: (moreState?: Record<string, any>) => () => void;
	resetStep: () => void;
	isDisabledStep: boolean;
	isLastStep: boolean;
};

// TODO: review soon
export function useUrlSteps(
	{ key, steps, states }: UseUrlSteps,
	opts: { replace: boolean } | undefined = { replace: true },
): UseUrlStepsReturn {
	const router = useRouter();

	const firstStep = steps[0].value;
	const currentStep = states[key] ?? firstStep;
	// biome-ignore lint/suspicious/noDoubleEquals: <explanation>
	const index = steps.findIndex((s) => s.value == currentStep);
	const activeStep = index < 0 ? 0 : index;

	const isDisabledStep = currentStep === firstStep;
	const isLastStep = activeStep === steps.length - 1;

	function openStep(moreState?: Record<string, string>) {
		return () => {
			router.navigate({
				search: (prev: any) => ({ ...prev, ...moreState, [key]: firstStep }),
				...opts,
			} as any);
		};
	}

	function nextStep(moreState?: Record<string, string>) {
		return () => {
			const step = steps[activeStep + 1];

			if (isLastStep || !step) return;

			if (moreState) {
				router.navigate({
					search: (prev: any) => ({ ...prev, ...moreState, [key]: step.value }),
					...opts,
				} as any);
				return;
			}

			router.navigate({
				search: (prev: any) => ({ ...prev, [key]: step.value }),
				...opts,
			} as any);
		};
	}

	function prevStep(moreState?: Record<string, string>) {
		return () => {
			const step = steps[activeStep - 1];

			if (isDisabledStep || !step) return;

			if (moreState) {
				router.navigate({
					search: (prev: any) => ({ ...prev, ...moreState, [key]: step.value }),
					...opts,
				} as any);
				return;
			}

			router.navigate({
				search: (prev: any) => ({ ...prev, [key]: step.value }),
				...opts,
			} as any);
		};
	}

	function resetStep() {
		router.navigate({
			search: (prev: any) => ({ ...prev, [key]: firstStep }),
			...opts,
		} as any);
	}

	return {
		steps,
		openStep,
		nextStep,
		prevStep,
		resetStep,
		activeStep,
		isLastStep,
		isDisabledStep,
	};
}
