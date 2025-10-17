import { layoutStore } from '@/store/layout-store';

export function initLayout(key: string) {
	const stored = localStorage.getItem(key);
	const visible = stored == null ? true : stored === 'true';
	layoutStore.setState({ key, visible });
	if (stored == null) localStorage.setItem(key, JSON.stringify(true));

	const h = (e: StorageEvent) => {
		if (e.key === key && e.newValue != null) {
			layoutStore.setState((s) => ({ ...s, visible: e.newValue === 'true' }));
		}
	};
	window.addEventListener('storage', h);
	return () => window.removeEventListener('storage', h);
}

export function toggleLayout() {
	const { key, visible } = layoutStore.state;
	if (!key) return;
	const next = !visible;
	localStorage.setItem(key, JSON.stringify(next));
	layoutStore.setState({ key, visible: next });
	window.dispatchEvent(
		new StorageEvent('storage', { key, newValue: JSON.stringify(next) }),
	);
}
