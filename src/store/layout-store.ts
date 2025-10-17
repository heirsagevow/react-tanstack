import { Store } from '@tanstack/store';

export const layoutStore = new Store({
	key: null as string | null,
	visible: true,
});
