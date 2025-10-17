export function useDialog(key?: string) {
	function open() {
		document.getElementById(`dialog-trigger-button${key ?? ''}`)?.click();
	}
	function close() {
		document.getElementById(`dialog-close-x${key ?? ''}`)?.click();
	}

	return { open, close };
}
