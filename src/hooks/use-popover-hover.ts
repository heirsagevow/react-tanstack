export function usePopoverHover(
	setIsPopoverOpen: (open: boolean) => void,
	hoverTimeoutRef: React.MutableRefObject<NodeJS.Timeout | null>,
) {
	const createDelayedHandler = (action: () => void, delay: number) => () => {
		if (hoverTimeoutRef.current) {
			clearTimeout(hoverTimeoutRef.current);
		}
		hoverTimeoutRef.current = setTimeout(action, delay);
	};

	const createImmediateHandler = (action: () => void) => () => {
		if (hoverTimeoutRef.current) {
			clearTimeout(hoverTimeoutRef.current);
		}
		action();
	};

	return {
		handleMouseEnter: createDelayedHandler(() => setIsPopoverOpen(true), 150),
		handleMouseLeave: createDelayedHandler(() => setIsPopoverOpen(false), 150),
		handlePopoverMouseEnter: createImmediateHandler(() =>
			setIsPopoverOpen(true),
		),
		handlePopoverMouseLeave: createDelayedHandler(
			() => setIsPopoverOpen(false),
			150,
		),
	};
}
