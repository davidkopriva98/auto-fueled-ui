/**
 * Detects whether the active app theme is dark, respecting explicit CSS
 * color-scheme / theme classes before falling back to prefers-color-scheme.
 */
export function isDarkTheme(): boolean {
	if (typeof document === 'undefined' || typeof window === 'undefined') {
		return false;
	}

	const root = document.documentElement;
	if (root.classList.contains('dark-theme') || document.body?.classList.contains('dark-theme')) {
		return true;
	}

	const colorScheme = window.getComputedStyle(root).colorScheme?.trim().toLowerCase();
	if (colorScheme === 'dark') {
		return true;
	}
	if (colorScheme === 'light') {
		return false;
	}

	return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}
