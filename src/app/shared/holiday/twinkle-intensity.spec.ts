import { describe, expect, it } from 'vitest';

import { twinkleIntensity } from './twinkle-intensity';

describe('twinkleIntensity', () => {
	it('returns finite values strictly within [0.28, 1.0] across sampled times, phases, and frequencies', () => {
		const times = [0, 0.1, 0.5, 1.25, 3.7, 10, 42.42, 1000.5];
		const phases = [0, 1.15, 2.3, 4.6, 11.5];
		const freqs = [1.6, 2.05, 2.5, 2.95];

		let minObserved = Infinity;
		let maxObserved = -Infinity;

		for (const t of times) {
			for (const p of phases) {
				for (const f of freqs) {
					const val = twinkleIntensity(t, p, f);
					expect(Number.isFinite(val)).toBe(true);
					expect(val).toBeGreaterThanOrEqual(0.28);
					expect(val).toBeLessThanOrEqual(1.0);
					minObserved = Math.min(minObserved, val);
					maxObserved = Math.max(maxObserved, val);
				}
			}
		}

		expect(maxObserved).toBeGreaterThan(minObserved);
	});
});
