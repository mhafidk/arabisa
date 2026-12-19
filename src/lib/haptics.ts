import { Capacitor, registerPlugin } from '@capacitor/core';

export type HapticKind = 'light' | 'success' | 'error' | 'complete';

export const WEB_HAPTIC_PATTERNS: Record<HapticKind, number | number[]> = {
	light: 10,
	success: 16,
	error: [18, 35, 18],
	complete: [15, 45, 25]
};

interface HapticsFeedbackNativePlugin {
	trigger(options: { kind: HapticKind }): Promise<void>;
}

const HapticsFeedbackNative = registerPlugin<HapticsFeedbackNativePlugin>('HapticsFeedback');

let isEnabledProvider: () => boolean = () => true;

/**
 * Registers the live preference getter (wired once from progress.svelte.ts)
 * so this module stays pure TypeScript without importing Svelte runes.
 */
export function setHapticsEnabledProvider(provider: () => boolean): void {
	isEnabledProvider = provider;
}

export interface HapticRuntime {
	isNative?: () => boolean;
	triggerNative?: (kind: HapticKind) => Promise<void> | void;
	vibrate?: (pattern: number | number[]) => boolean | void;
}

export function triggerHaptic(
	kind: HapticKind,
	enabled = isEnabledProvider(),
	runtime?: HapticRuntime
): boolean {
	if (!enabled) return false;

	const isNative = runtime?.isNative ? runtime.isNative() : Capacitor.isNativePlatform();
	if (isNative) {
		try {
			const result = runtime?.triggerNative
				? runtime.triggerNative(kind)
				: HapticsFeedbackNative.trigger({ kind });
			if (result && typeof (result as Promise<void>).catch === 'function') {
				(result as Promise<void>).catch(() => {});
			}
			return true;
		} catch {
			return false;
		}
	}

	const vibrateFn =
		runtime?.vibrate ??
		(typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'
			? (pattern: number | number[]) => navigator.vibrate(pattern)
			: null);

	if (!vibrateFn) return false;

	try {
		vibrateFn(WEB_HAPTIC_PATTERNS[kind]);
		return true;
	} catch {
		return false;
	}
}

export function haptic(kind: HapticKind): void {
	triggerHaptic(kind);
}
