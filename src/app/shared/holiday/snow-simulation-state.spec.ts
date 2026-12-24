import { describe, expect, it } from 'vitest';

import { SnowSimulationState } from './snow-simulation-state';

function createSeededRng(seed: number): () => number {
	let state = seed >>> 0;
	return () => {
		state = (1664525 * state + 1013904223) >>> 0;
		return state / 0x100000000;
	};
}

describe('SnowSimulationState', () => {
	it('accumulates unevenly over simulated time while staying finite, >= 0, and <= maxAcc', () => {
		const sim = new SnowSimulationState(400, 240, { rng: createSeededRng(42) });
		const initialTotal = sim.snowHeights.reduce((sum, h) => sum + h, 0);

		for (let i = 0; i < 600; i++) {
			sim.step(1 / 30);
		}

		let minBin = Infinity;
		let maxBin = -Infinity;
		let finalTotal = 0;

		for (let b = 0; b < sim.binCount; b++) {
			const h = sim.snowHeights[b];
			expect(Number.isFinite(h)).toBe(true);
			expect(h).toBeGreaterThanOrEqual(0);
			expect(h).toBeLessThanOrEqual(sim.maxAcc + 1e-5);
			minBin = Math.min(minBin, h);
			maxBin = Math.max(maxBin, h);
			finalTotal += h;
		}

		expect(finalTotal).toBeGreaterThan(initialTotal);
		expect(maxBin - minBin).toBeGreaterThan(1);
	});

	it('melts gradually without flakes and never goes below 0, while falling snow outpaces melting', () => {
		const meltingOnly = new SnowSimulationState(400, 240, {
			flakeCount: 0,
			rng: createSeededRng(7),
		});
		const initialSum = meltingOnly.snowHeights.reduce((sum, h) => sum + h, 0);
		expect(initialSum).toBeGreaterThan(0);

		for (let i = 0; i < 200; i++) {
			meltingOnly.step(0.05);
		}
		const midSum = meltingOnly.snowHeights.reduce((sum, h) => sum + h, 0);
		expect(midSum).toBeLessThan(initialSum);

		for (let i = 0; i < 2000; i++) {
			meltingOnly.step(0.05);
		}
		for (let b = 0; b < meltingOnly.binCount; b++) {
			expect(meltingOnly.snowHeights[b]).toBeGreaterThanOrEqual(0);
			expect(Number.isFinite(meltingOnly.snowHeights[b])).toBe(true);
		}

		const falling = new SnowSimulationState(400, 240, { rng: createSeededRng(7) });
		const fallingInitial = falling.snowHeights.reduce((sum, h) => sum + h, 0);
		for (let i = 0; i < 300; i++) {
			falling.step(0.05);
		}
		const fallingAfter = falling.snowHeights.reduce((sum, h) => sum + h, 0);
		expect(fallingAfter).toBeGreaterThan(fallingInitial);
	});

	it('handles zero dimensions and large dt safely without NaN or Infinity', () => {
		const zeroSim = new SnowSimulationState(0, 0, { rng: createSeededRng(1) });
		zeroSim.step(10);
		zeroSim.step(Number.NaN);
		zeroSim.step(Number.POSITIVE_INFINITY);
		for (let b = 0; b < zeroSim.binCount; b++) {
			expect(Number.isFinite(zeroSim.snowHeights[b])).toBe(true);
		}

		const sim = new SnowSimulationState(390, 240, { rng: createSeededRng(2) });
		sim.step(999);
		sim.step(-5);
		sim.step(Number.NaN);
		for (let b = 0; b < sim.binCount; b++) {
			expect(Number.isFinite(sim.snowHeights[b])).toBe(true);
			expect(sim.snowHeights[b]).toBeGreaterThanOrEqual(0);
			expect(sim.snowHeights[b]).toBeLessThanOrEqual(sim.maxAcc + 1e-5);
		}
		for (let i = 0; i < sim.flakeCount; i++) {
			expect(Number.isFinite(sim.flakeX[i])).toBe(true);
			expect(Number.isFinite(sim.flakeY[i])).toBe(true);
			expect(Number.isFinite(sim.flakeAlpha(i))).toBe(true);
		}
	});
});
