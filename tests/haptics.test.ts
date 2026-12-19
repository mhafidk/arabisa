import { describe, expect, test } from 'bun:test';
import {
	WEB_HAPTIC_PATTERNS,
	setHapticsEnabledProvider,
	triggerHaptic,
	type HapticKind
} from '../src/lib/haptics.ts';

describe('haptics helper', () => {
	test('does not fire when disabled', () => {
		const calls: (number | number[])[] = [];
		const nativeCalls: HapticKind[] = [];

		expect(
			triggerHaptic('success', false, {
				isNative: () => false,
				vibrate: (pattern) => calls.push(pattern)
			})
		).toBe(false);

		expect(
			triggerHaptic('error', false, {
				isNative: () => true,
				triggerNative: (kind) => nativeCalls.push(kind)
			})
		).toBe(false);

		expect(calls).toEqual([]);
		expect(nativeCalls).toEqual([]);
	});

	test('triggers expected web vibration patterns when enabled', () => {
		const calls: (number | number[])[] = [];
		const kinds: HapticKind[] = ['light', 'success', 'error', 'complete'];

		for (const kind of kinds) {
			const fired = triggerHaptic(kind, true, {
				isNative: () => false,
				vibrate: (pattern) => calls.push(pattern)
			});
			expect(fired).toBe(true);
		}

		expect(calls).toEqual([
			WEB_HAPTIC_PATTERNS.light,
			WEB_HAPTIC_PATTERNS.success,
			WEB_HAPTIC_PATTERNS.error,
			WEB_HAPTIC_PATTERNS.complete
		]);
	});

	test('delegates to native plugin on Capacitor platforms without calling web vibrate', () => {
		const webCalls: (number | number[])[] = [];
		const nativeCalls: HapticKind[] = [];

		const fired = triggerHaptic('complete', true, {
			isNative: () => true,
			triggerNative: (kind) => {
				nativeCalls.push(kind);
				return Promise.resolve();
			},
			vibrate: (pattern) => webCalls.push(pattern)
		});

		expect(fired).toBe(true);
		expect(nativeCalls).toEqual(['complete']);
		expect(webCalls).toEqual([]);
	});

	test('respects registered enabled provider', () => {
		const calls: (number | number[])[] = [];
		setHapticsEnabledProvider(() => false);
		try {
			expect(
				triggerHaptic('light', undefined, {
					isNative: () => false,
					vibrate: (p) => calls.push(p)
				})
			).toBe(false);
			expect(calls).toEqual([]);
		} finally {
			setHapticsEnabledProvider(() => true);
		}
	});

	test('handles runtime errors gracefully without throwing', () => {
		expect(
			triggerHaptic('light', true, {
				isNative: () => false,
				vibrate: () => {
					throw new Error('Blocked');
				}
			})
		).toBe(false);
	});
});
