import { describe, expect, it } from 'vitest';

import { isSnowActive, isTwinkleLightsActive } from './holiday-season';

describe('HolidaySeason', () => {
	describe('isTwinkleLightsActive', () => {
		it('is active from Dec 1 through Jan 6 and inactive outside that window', () => {
			expect(isTwinkleLightsActive(new Date(2025, 10, 30))).toBe(false); // Nov 30
			expect(isTwinkleLightsActive(new Date(2025, 11, 1))).toBe(true); // Dec 1
			expect(isTwinkleLightsActive(new Date(2025, 11, 25))).toBe(true); // Dec 25
			expect(isTwinkleLightsActive(new Date(2025, 11, 31))).toBe(true); // Dec 31
			expect(isTwinkleLightsActive(new Date(2026, 0, 1))).toBe(true); // Jan 1
			expect(isTwinkleLightsActive(new Date(2026, 0, 6))).toBe(true); // Jan 6
			expect(isTwinkleLightsActive(new Date(2026, 0, 7))).toBe(false); // Jan 7
			expect(isTwinkleLightsActive(new Date(2026, 1, 15))).toBe(false); // Feb 15
		});
	});

	describe('isSnowActive', () => {
		it('is active throughout Dec, Jan, and Feb (including leap day) and inactive Mar–Nov', () => {
			expect(isSnowActive(new Date(2025, 10, 30))).toBe(false); // Nov 30
			expect(isSnowActive(new Date(2025, 11, 1))).toBe(true); // Dec 1
			expect(isSnowActive(new Date(2026, 0, 7))).toBe(true); // Jan 7
			expect(isSnowActive(new Date(2026, 1, 28))).toBe(true); // Feb 28
			expect(isSnowActive(new Date(2024, 1, 29))).toBe(true); // Feb 29 (leap year)
			expect(isSnowActive(new Date(2024, 2, 1))).toBe(false); // Mar 1
			expect(isSnowActive(new Date(2026, 6, 15))).toBe(false); // Jul 15
		});
	});
});
